import { Component, effect, inject, input } from '@angular/core';
import { PageKey } from '../../core/i18n';
import { LanguageService } from '../../core/language.service';
import { WindowManager } from '../../core/window-manager.service';

/**
 * Componente de ruta sin vista: cuando el router lo activa,
 * avisa al gestor de ventanas que pagina se esta visitando.
 */
@Component({
  selector: 'app-open-window',
  template: '',
})
export class OpenWindow {
  /** Pagina de la ruta (data.page). */
  readonly page = input.required<PageKey>();

  constructor() {
    const manager = inject(WindowManager);
    const language = inject(LanguageService);

    effect(() => {
      language.page.set(this.page());
      manager.showPage(this.page());
    });
  }
}
