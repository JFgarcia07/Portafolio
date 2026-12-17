import { CdkDrag, CdkDragEnd, CdkDragHandle } from '@angular/cdk/drag-drop';
import { Component, ElementRef, afterNextRender, effect, inject, input } from '@angular/core';
import { AppKey } from '../core/i18n';
import { LanguageService } from '../core/language.service';
import { Point, WindowManager } from '../core/window-manager.service';

/**
 * Ventana del escritorio: barra de titulo con botones, contenido proyectado
 * y arrastre desde la barra de titulo.
 */
@Component({
  selector: 'app-window',
  imports: [CdkDrag, CdkDragHandle],
  templateUrl: './window.html',
  styleUrl: './window.scss',
})
export class AppWindow {
  /** App que muestra esta ventana. */
  readonly app = input.required<AppKey>();

  /** Texto de la barra de titulo. */
  readonly title = input.required<string>();

  /** Posicion actual en el escritorio. */
  readonly position = input.required<Point>();

  /** Si es la ventana activa (al frente). */
  readonly active = input(false);

  /** Si es la ventana de la pagina actual (la que se ve en celular). */
  readonly current = input(false);

  /** Orden de apilado: mayor queda mas al frente. */
  readonly layer = input(0);

  protected readonly manager = inject(WindowManager);
  protected readonly language = inject(LanguageService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    effect(() => {
      if (this.manager.focusTarget() === this.app()) {
        this.host.nativeElement.querySelector<HTMLElement>('section')?.focus();
        this.manager.focusTarget.set(null);
      }
    });

    afterNextRender(() => this.keepInside());
  }

  /**
   * Si la ventana se sale del escritorio (pantallas pequenas),
   * la mueve para que quede completa a la vista.
   */
  private keepInside(): void {
    const box = this.host.nativeElement.querySelector<HTMLElement>('section');
    const area = box?.offsetParent as HTMLElement | null;
    if (!box || !area || window.matchMedia('(max-width: 767px)').matches) {
      return;
    }
    const { x, y } = this.position();
    const maxX = Math.max(0, area.clientWidth - box.offsetWidth - 16);
    const maxY = Math.max(0, area.clientHeight - box.offsetHeight - 16);
    const inside = { x: Math.min(x, maxX), y: Math.min(y, maxY) };
    if (inside.x !== x || inside.y !== y) {
      this.manager.move(this.app(), inside);
    }
  }

  /**
   * Trae la ventana al frente al tocarla, si no lo estaba ya.
   */
  protected bringToFront(): void {
    if (!this.active()) {
      this.manager.activate(this.app());
    }
  }

  /**
   * Guarda la posicion final despues de arrastrar.
   *
   * @param event evento de fin de arrastre del CDK
   */
  protected dragEnded(event: CdkDragEnd): void {
    this.manager.move(this.app(), event.source.getFreeDragPosition());
  }
}