import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/language.service';

/**
 * Contenido temporal de las apps que aun no estan hechas.
 */
@Component({
  selector: 'app-coming-soon',
  template: `<p class="soon">{{ language.ui().comingSoon }}</p>`,
  styles: `
    .soon {
      margin: 0;
      padding: 2rem;
      color: var(--window-text-muted);
    }
  `,
})
export class ComingSoon {
  protected readonly language = inject(LanguageService);
}