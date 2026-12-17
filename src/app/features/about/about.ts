import { Component, inject } from '@angular/core';
import { OWNER } from '../../core/i18n';
import { LanguageService } from '../../core/language.service';

/**
 * Contenido de la ventana sobre-mi.txt.
 */
@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly language = inject(LanguageService);
  protected readonly owner = OWNER;

  /** Tecnologias que se muestran como etiquetas. */
  protected readonly stack = ['Angular', 'Spring Boot', 'Java', 'Supabase'];
}