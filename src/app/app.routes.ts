import { Route, Routes } from '@angular/router';
import { APPS, Lang, LANGS, OWNER, PATHS, UI } from './core/i18n';
import { Desktop } from './desktop/desktop';
import { OpenWindow } from './desktop/open-window/open-window';

/**
 * Crea el arbol de rutas de un idioma: el escritorio como padre
 * y una ruta hija por cada ventana.
 *
 * @param lang idioma de las rutas
 * @returns la ruta padre del idioma con sus hijas
 */
function localeRoutes(lang: Lang): Route {
  const titles = UI[lang].pageTitle;

  return {
    path: lang,
    component: Desktop,
    data: { lang },
    children: [
      { path: '', title: OWNER, component: OpenWindow, data: { page: 'home' } },
      ...APPS.map((app) => ({
        path: PATHS[lang][app],
        title: `${titles[app]} | ${OWNER}`,
        component: OpenWindow,
        data: { page: app },
      })),
    ],
  };
}

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'es' },
  ...LANGS.map(localeRoutes),
  { path: '**', redirectTo: 'es' },
];
