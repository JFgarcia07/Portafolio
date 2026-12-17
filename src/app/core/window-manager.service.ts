import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AppKey, PageKey, pathFor } from './i18n';
import { LanguageService } from './language.service';

/**
 * Posicion de una ventana en el escritorio, en pixeles.
 */
export interface Point {
  x: number;
  y: number;
}

/**
 * Estado de una ventana abierta.
 */
export interface WindowState {
  app: AppKey;
  minimized: boolean;
  position: Point;
}

/**
 * Posicion inicial de cada ventana la primera vez que se abre.
 */
const START_POSITION: Record<AppKey, Point> = {
  about: { x: 160, y: 40 },
  projects: { x: 620, y: 280 },
  terminal: { x: 260, y: 110 },
  contact: { x: 380, y: 170 },
};

/**
 * Gestor de ventanas del escritorio.
 * Guarda que ventanas estan abiertas, su orden (la ultima queda al frente)
 * y su posicion. La URL siempre corresponde a la ventana activa.
 */
@Injectable({ providedIn: 'root' })
export class WindowManager {
  private readonly router = inject(Router);
  private readonly language = inject(LanguageService);

  /** Ventanas abiertas, de atras hacia adelante. */
  private readonly state = signal<WindowState[]>([]);

  /** Indica si ya se proceso la primera pagina visitada. */
  private started = false;

  /** Ventanas abiertas, solo lectura. */
  readonly windows = this.state.asReadonly();

  /** App de la ventana activa: la visible que esta mas al frente. */
  readonly active = computed<AppKey | null>(
    () => this.state().filter((w) => !w.minimized).at(-1)?.app ?? null,
  );

  /** App cuya ventana debe recibir el foco del teclado. */
  readonly focusTarget = signal<AppKey | null>(null);

  /**
   * Muestra lo que corresponde a una pagina. Lo llama cada ruta.
   * En la primera visita a home abre las ventanas de bienvenida.
   *
   * @param page pagina visitada
   */
  showPage(page: PageKey): void {
    const firstVisit = !this.started;
    this.started = true;

    if (page === 'home') {
      if (firstVisit) {
        this.open('about', false);
        this.open('projects', false);
      }
      return;
    }
    this.open(page, !firstVisit);
  }

  /**
   * Trae una ventana al frente navegando a su URL.
   *
   * @param app ventana a activar
   */
  activate(app: AppKey): void {
    this.navigate(app);
  }

  /**
   * Cierra una ventana y activa la siguiente que quede al frente.
   *
   * @param app ventana a cerrar
   */
  close(app: AppKey): void {
    this.state.update((list) => list.filter((w) => w.app !== app));
    this.navigate(this.active());
  }

  /**
   * Minimiza una ventana: sigue en la barra de tareas pero no se ve.
   *
   * @param app ventana a minimizar
   */
  minimize(app: AppKey): void {
    this.state.update((list) => list.map((w) => (w.app === app ? { ...w, minimized: true } : w)));
    this.navigate(this.active());
  }

  /**
   * Guarda la nueva posicion de una ventana despues de arrastrarla.
   *
   * @param app ventana movida
   * @param position nueva posicion
   */
  move(app: AppKey, position: Point): void {
    this.state.update((list) => list.map((w) => (w.app === app ? { ...w, position } : w)));
  }

  /**
   * Abre una ventana o, si ya estaba abierta, la trae al frente.
   *
   * @param app ventana a abrir
   * @param moveFocus si el foco del teclado debe pasar a la ventana
   */
  private open(app: AppKey, moveFocus: boolean): void {
    this.state.update((list) => {
      const current = list.find((w) => w.app === app);
      const others = list.filter((w) => w.app !== app);
      const opened: WindowState = current
        ? { ...current, minimized: false }
        : { app, minimized: false, position: START_POSITION[app] };
      return [...others, opened];
    });
    if (moveFocus) {
      this.focusTarget.set(app);
    }
  }

  /**
   * Navega a la URL de una ventana, o al escritorio si no hay ninguna.
   *
   * @param app ventana de destino, o null para el escritorio
   */
  private navigate(app: AppKey | null): void {
    this.router.navigateByUrl(pathFor(this.language.lang(), app ?? 'home'));
  }
}