import { Component, computed, inject } from '@angular/core';
import { Lang } from '../../core/i18n';
import { LanguageService } from '../../core/language.service';

/**
 * Proyecto de la lista, con su estado en cada idioma.
 */
interface ProjectItem {
  folder: string;
  status: Record<Lang, string>;
}

/**
 * Proyectos del portafolio. Mas adelante cada uno tendra su caso de estudio.
 */
const PROJECTS: ProjectItem[] = [
  { folder: 'economia-del-aula/', status: { es: 'en desarrollo', en: 'in progress' } },
  { folder: 'recurrente-java-sdk/', status: { es: 'open source', en: 'open source' } },
  { folder: 'portafolio/', status: { es: 'Angular 21', en: 'Angular 21' } },
  { folder: 'micro-app/', status: { es: 'próximamente', en: 'coming soon' } },
];

/**
 * Contenido de la ventana Proyectos, con estilo de explorador de archivos.
 */
@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  private readonly language = inject(LanguageService);

  /** Proyectos con el estado ya traducido. */
  protected readonly items = computed(() =>
    PROJECTS.map((p) => ({ folder: p.folder, status: p.status[this.language.lang()] })),
  );
}
