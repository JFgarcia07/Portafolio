import { NgComponentOutlet } from '@angular/common';
import { Component, DestroyRef, Type, afterNextRender, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { APPS, AppKey, Lang, pathFor } from '../core/i18n';
import { LanguageService } from '../core/language.service';
import { WindowManager } from '../core/window-manager.service';
import { About } from '../features/about/about';
import { ComingSoon } from '../features/coming-soon/coming-soon';
import { Projects } from '../features/projects/projects';
import { AppWindow } from '../window/window';

/**
 * Contenido que va dentro de la ventana de cada app.
 */
const CONTENT: Record<AppKey, Type<unknown>> = {
  about: About,
  projects: Projects,
  terminal: ComingSoon,
  contact: ComingSoon,
};

/**
 * Escritorio: iconos, ventanas abiertas y barra de tareas.
 * Es el componente padre de todas las rutas de un idioma.
 */
@Component({
  selector: 'app-desktop',
  imports: [NgComponentOutlet, RouterLink, RouterOutlet, AppWindow],
  templateUrl: './desktop.html',
  styleUrl: './desktop.scss',
})
export class Desktop {
  /** Idioma de la ruta (data.lang). */
  readonly lang = input.required<Lang>();

  protected readonly language = inject(LanguageService);
  protected readonly manager = inject(WindowManager);

  /** Iconos del escritorio con su URL en el idioma actual. */
  protected readonly icons = computed(() =>
    APPS.map((app) => ({
      app,
      label: this.language.ui().iconLabel[app],
      url: pathFor(this.language.lang(), app),
    })),
  );

  /** URL del inicio en el idioma actual. */
  protected readonly homeUrl = computed(() => pathFor(this.language.lang(), 'home'));

  /** Hora que muestra la barra de tareas. Vacia en el prerender. */
  protected readonly clock = signal('');

  constructor() {
    effect(() => this.language.setLang(this.lang()));

    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const tick = () =>
        this.clock.set(new Date().toLocaleTimeString(this.language.lang(), { hour: '2-digit', minute: '2-digit' }));
      tick();
      const id = setInterval(tick, 30_000);
      destroyRef.onDestroy(() => clearInterval(id));
    });
  }

  /**
   * Componente que va dentro de la ventana de una app.
   *
   * @param app app de la ventana
   * @returns la clase del componente de contenido
   */
  protected contentFor(app: AppKey): Type<unknown> {
    return CONTENT[app];
  }

  /**
   * Accion del boton de una ventana en la barra de tareas:
   * minimiza la ventana activa o activa cualquier otra.
   *
   * @param app app del boton
   */
  protected toggle(app: AppKey): void {
    if (this.manager.active() === app) {
      this.manager.minimize(app);
    } else {
      this.manager.activate(app);
    }
  }
}
