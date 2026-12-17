/**
 * Idiomas disponibles en el sitio.
 */
export type Lang = 'es' | 'en';

/**
 * Lista de idiomas, en el orden en que se muestran.
 */
export const LANGS: readonly Lang[] = ['es', 'en'];

/**
 * Nombre del dueno del portafolio. Se usa en titulos y textos.
 */
export const OWNER = 'Juan Fernando García N';

/**
 * Paginas del sitio. home es el escritorio sin una ventana propia.
 */
export type PageKey = 'home' | 'about' | 'projects' | 'terminal' | 'contact';

/**
 * Paginas que se abren como ventana (todas menos home).
 */
export type AppKey = Exclude<PageKey, 'home'>;

/**
 * Apps del escritorio, en el orden de sus iconos.
 */
export const APPS: readonly AppKey[] = ['about', 'projects', 'terminal', 'contact'];

/**
 * Segmento de URL de cada pagina en cada idioma.
 * Ejemplo: la pagina projects es /es/proyectos y /en/projects.
 */
export const PATHS: Record<Lang, Record<PageKey, string>> = {
  es: { home: '', about: 'sobre-mi', projects: 'proyectos', terminal: 'terminal', contact: 'contacto' },
  en: { home: '', about: 'about', projects: 'projects', terminal: 'terminal', contact: 'contact' },
};

/**
 * Textos fijos de la interfaz.
 */
export interface UiStrings {
  /** Titulo de la barra de cada ventana. */
  appTitle: Record<AppKey, string>;
  /** Texto debajo de cada icono del escritorio. */
  iconLabel: Record<AppKey, string>;
  /** Titulo de la pestana del navegador en cada pagina. */
  pageTitle: Record<PageKey, string>;
  switchLang: string;
  comingSoon: string;
  close: string;
  minimize: string;
  desktop: string;
  taskbar: string;
  home: string;
  aboutHello: string;
  aboutBio: string;
}

/**
 * Textos de la interfaz en cada idioma.
 * TypeScript marca error si a un idioma le falta algun texto.
 */
export const UI: Record<Lang, UiStrings> = {
  es: {
    appTitle: { about: 'sobre-mi.txt', projects: 'Proyectos', terminal: 'Terminal', contact: 'Contacto' },
    iconLabel: { about: 'Sobre mí', projects: 'Proyectos', terminal: 'Terminal', contact: 'Contacto' },
    pageTitle: { home: 'Inicio', about: 'Sobre mí', projects: 'Proyectos', terminal: 'Terminal', contact: 'Contacto' },
    switchLang: 'Cambiar a inglés',
    comingSoon: 'Esta app está en construcción.',
    close: 'Cerrar',
    minimize: 'Minimizar',
    desktop: 'Escritorio',
    taskbar: 'Barra de tareas',
    home: 'Ir al inicio',
    aboutHello: 'Hola, soy',
    aboutBio:
      'Estudiante de Ingeniería en Sistemas y docente en Quetzaltenango. Me gusta construir herramientas que resuelven problemas que veo de cerca.',
  },
  en: {
    appTitle: { about: 'about-me.txt', projects: 'Projects', terminal: 'Terminal', contact: 'Contact' },
    iconLabel: { about: 'About me', projects: 'Projects', terminal: 'Terminal', contact: 'Contact' },
    pageTitle: { home: 'Home', about: 'About me', projects: 'Projects', terminal: 'Terminal', contact: 'Contact' },
    switchLang: 'Switch to Spanish',
    comingSoon: 'This app is under construction.',
    close: 'Close',
    minimize: 'Minimize',
    desktop: 'Desktop',
    taskbar: 'Taskbar',
    home: 'Go to home',
    aboutHello: "Hi, I'm",
    aboutBio:
      'Systems Engineering student and teacher in Quetzaltenango, Guatemala. I like building tools that solve problems I see up close.',
  },
};

/**
 * Arma la URL completa de una pagina en un idioma.
 *
 * @param lang idioma de destino
 * @param page pagina de destino
 * @returns la ruta absoluta, por ejemplo /es/proyectos
 */
export function pathFor(lang: Lang, page: PageKey): string {
  const segment = PATHS[lang][page];
  return segment ? `/${lang}/${segment}` : `/${lang}`;
}