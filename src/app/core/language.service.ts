import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Lang, PageKey, UI, pathFor } from './i18n';

/**
 * Guarda el idioma y la pagina actuales y expone los textos
 * de la interfaz en ese idioma.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);

  /** Idioma actual. */
  readonly lang = signal<Lang>('es');

  /** Pagina actual, para poder cambiar de idioma sin perder la ubicacion. */
  readonly page = signal<PageKey>('home');

  /** Textos de la interfaz en el idioma actual. */
  readonly ui = computed(() => UI[this.lang()]);

  /** Idioma contrario al actual. */
  readonly otherLang = computed<Lang>(() => (this.lang() === 'es' ? 'en' : 'es'));

  /** URL de la pagina actual en el otro idioma. */
  readonly otherLangUrl = computed(() => pathFor(this.otherLang(), this.page()));

  /**
   * Cambia el idioma actual y actualiza el atributo lang del documento.
   *
   * @param lang idioma nuevo
   */
  setLang(lang: Lang): void {
    this.lang.set(lang);
    this.document.documentElement.lang = lang;
  }
}