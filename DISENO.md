# Proyecto 1: Portafolio personal web. Diseño

*12 de diciembre de 2026. Primer proyecto de la [hoja de ruta](../../investigacion/05-hoja-de-ruta.md).*

---

## 1. Objetivo

Un sitio que, en **2 minutos**, le diga a un reclutador o cliente quién eres, qué sabes hacer y le muestre pruebas (proyectos). Además, el sitio **es un proyecto en sí mismo**: su código y su README deben demostrar buenas prácticas de Angular.

**Para quién:** reclutadores (locales y remotos de EE. UU.) y posibles clientes.

**Cómo sabremos que está bien:**
- Publicado en Netlify, en español e inglés.
- Lighthouse ≥ 90 en rendimiento, accesibilidad, buenas prácticas y SEO.
- Se ve bien en celular.
- Puedes explicar cada archivo del repo.

---

## 2. Decisiones tomadas

| Tema | Decisión |
|---|---|
| Idioma | **Bilingüe** español / inglés |
| Estilo | **Llamativo / creativo** |
| Tecnología | **Angular 21 + prerender (SSG)**: cada página sale como HTML estático |
| Secciones | Proyectos / casos de estudio · Sobre mí + habilidades · CV + contacto |
| Hosting | Netlify (gratis), subdominio `*.netlify.app` al inicio |

Tienes instalado: Node 24, npm 11, Angular CLI 21, Git 2.54 y Java 21. Todo lo necesario.

---

## 3. Mapa del sitio

```
/es                      Inicio (hero + resumen + proyectos destacados)
/es/proyectos            Lista de proyectos
/es/proyectos/:slug      Caso de estudio de un proyecto
/es/sobre-mi             Sobre mí + habilidades + CV
/es/contacto             Contacto
(igual en /en/...)       /en, /en/projects, /en/projects/:slug, /en/about, /en/contact
```

`/` redirige a `/es` o `/en` según el idioma del navegador.

### Contenido de cada caso de estudio
1. Qué es y qué problema resuelve
2. Tu rol y el stack
3. Decisiones técnicas importantes (y por qué)
4. Retos y cómo los resolviste
5. **Cómo usaste la IA y dónde la corregiste**
6. Resultado: capturas, enlaces a demo y repo, números si los hay

---

## 4. Arquitectura

```
src/app/
├── core/            servicios globales (idioma, SEO/meta tags)
├── layout/          header, footer, selector de idioma
├── features/
│   ├── home/
│   ├── projects/    lista + detalle de caso de estudio
│   ├── about/
│   └── contact/
├── shared/          componentes reutilizables (botón, tarjeta, tag de tecnología)
└── content/         textos y proyectos en archivos TypeScript tipados
    ├── es/
    └── en/
```

**Decisiones técnicas (y por qué):**

1. **Componentes standalone + signals.** Es el Angular moderno; los NgModules ya no se usan en proyectos nuevos.
2. **Prerender (SSG) con `@angular/ssr`.** Google y LinkedIn leen el HTML ya armado (mejor SEO y vista previa al compartir el enlace), carga más rápido y Netlify lo sirve gratis como sitio estático.
3. **Idioma en la ruta (`/es`, `/en`) y contenido en archivos TypeScript por idioma.** Es más simple que el i18n oficial de Angular (`@angular/localize`) para textos largos como los casos de estudio. Además, TypeScript te avisa si a un idioma le falta un campo, y cada idioma tiene su propia URL para Google.
4. **Contenido separado del código.** Agregar un proyecto = agregar un archivo de datos, sin tocar componentes.
5. **Animaciones con CSS + `IntersectionObserver`** (aparecer al hacer scroll) y **View Transitions** del router (transiciones entre páginas), sin librerías pesadas. Respetan `prefers-reduced-motion` para quien desactiva las animaciones.
6. **Contacto con Netlify Forms.** Formulario gratis sin backend, con protección contra spam incluida.
7. **Sin backend ni base de datos.** No hacen falta, y menos piezas significa menos fallas.

---

## 5. Estilo "llamativo / creativo": elige un concepto

Tres ideas para la portada (hero) y el tono general:

**A. Textiles de Guatemala** 🇬🇹
Patrones geométricos inspirados en los tejidos mayas, animados suavemente, con colores intensos (rojo, turquesa, amarillo, morado) sobre fondo oscuro. Muy personal y memorable; nadie más tendrá un portafolio así. Hay que hacerlo con respeto: inspiración geométrica, no copia de diseños de comunidades concretas.

**B. Terminal interactiva**
La portada simula una consola que "escribe" tu presentación; el visitante puede teclear comandos (`projects`, `about`, `cv`). Muy "dev", divertido, y demuestra lógica de frontend. Hay que ofrecer también navegación normal para reclutadores no técnicos.

**C. Tipografía gigante + scroll animado**
Títulos enormes, degradados en movimiento y secciones que se arman al hacer scroll. Moderno y elegante; menos personal que A o B.

También se pueden mezclar (por ejemplo, A con un toque de B en la página de proyectos).

### ✅ Elegido definitivo: escritorio de sistema operativo (15 dic 2026)

Se compararon 6 propuestas en un lienzo (terminal, bento, revista, escritorio, plano técnico y mapa de metro): https://claude.ai/artifact/JrsYhMAmtHv6up83KHptUF. Se eligió el **escritorio**.

**Concepto:** el portafolio es un pequeño sistema operativo ("jfOS", nombre provisional). Tiene fondo de color, íconos en el escritorio, ventanas y barra de tareas. **La terminal no se pierde: pasa a ser una de las apps del escritorio** (todo lo descrito abajo sigue valiendo dentro de su ventana).

**Apps (ventanas):**

| App | Ruta ES / EN | Contenido |
|---|---|---|
| `sobre-mi.txt` | `/es/sobre-mi` · `/en/about` | Presentación, stack, foto |
| Proyectos | `/es/proyectos` · `/en/projects` | Lista tipo explorador de archivos; cada proyecto abre su caso de estudio |
| Caso de estudio | `/es/proyectos/:slug` | Ventana grande con el caso completo |
| Terminal | `/es/terminal` · `/en/terminal` | La terminal interactiva |
| CV.pdf | — | Descarga directa del PDF |
| Contacto | `/es/contacto` · `/en/contact` | Formulario (Netlify Forms) y enlaces |

**Comportamiento:**
- **Cada ventana tiene su URL.** Abrir "Proyectos" cambia la dirección a `/es/proyectos`; entrar directo a esa URL abre el escritorio con esa ventana abierta. Así el prerender y Google siguen viendo cada sección como una página con contenido real.
- En `/es` (inicio) se abren por defecto `sobre-mi.txt` y `Proyectos`, como en la propuesta.
- **Ventanas arrastrables** con `@angular/cdk/drag-drop`, enfocar al hacer clic (pasa al frente), cerrar y minimizar. La barra de tareas muestra las ventanas abiertas, el idioma y la hora.
- **Un servicio "gestor de ventanas"** con signals: ventanas abiertas, orden (z-index), ventana activa y minimizadas. Es la pieza técnica central para explicar en entrevistas, junto con el servicio de comandos de la terminal.
- **Celular:** no hay espacio para ventanas flotantes. Los íconos se muestran como cuadrícula de apps y cada ventana se abre a pantalla completa, con botón para volver.
- **Accesibilidad:** cada ventana es un `section` con `role="dialog"` (no modal) y `aria-labelledby` apuntando a su título. Los íconos y botones de la barra son `<a>` o `<button>` reales. `Esc` cierra la ventana activa, se puede navegar con Tab y al abrir una ventana el foco pasa a ella.
- **`prefers-reduced-motion`:** sin animación de abrir y cerrar ventanas.
- **Fondo:** color sólido configurable (verde azulado `#2f5d62` por defecto).

### (Anterior) Terminal interactiva, ahora una app dentro del escritorio (14 dic 2026)

**Cómo funciona la portada:**
- Al cargar, la terminal "escribe" una presentación corta (nombre, rol, una línea sobre ti) y sugiere escribir `help`.
- El visitante escribe comandos. La salida aparece debajo, como en una consola real, con historial (flechas ↑/↓) y autocompletado con Tab.
- **Debajo de la terminal hay botones con los comandos principales.** En celular nadie quiere teclear, y un reclutador no técnico debe poder navegar sin escribir.
- El menú normal (Proyectos, Sobre mí, Contacto) sigue existiendo. La terminal es la portada, no la única forma de navegar.

**Comandos:**

| Comando | Alias en español | Qué hace |
|---|---|---|
| `help` | `ayuda` | Lista los comandos |
| `about` | `sobre-mi` | Presentación corta + enlace a la página completa |
| `projects` | `proyectos` | Lista de proyectos con enlaces a cada caso de estudio |
| `project <nombre>` | `proyecto <nombre>` | Resumen de un proyecto |
| `skills` | `habilidades` | Stack agrupado (lenguajes, frameworks, herramientas) |
| `cv` | — | Descarga el CV en el idioma actual |
| `contact` | `contacto` | Correo, GitHub, LinkedIn y enlace al formulario |
| `lang es` / `lang en` | `idioma` | Cambia de idioma (navega a `/es` o `/en`) |
| `clear` | `limpiar` | Limpia la pantalla |
| *(extra, por diversión)* | | Algunos comandos escondidos (`sudo`, `coffee`, `exit`...) con respuestas graciosas |

**Detalles técnicos:**
- Un **servicio de comandos**: registro de comandos (nombre, alias, descripción, función que devuelve la salida) y un parser simple. Agregar un comando = registrar un objeto, sin tocar el componente. Es la parte más interesante para explicar en una entrevista y la que más se presta a **pruebas unitarias**.
- La salida es una lista de bloques tipados (texto, enlace, lista, error) que el componente dibuja. Nunca se inserta HTML crudo, así que no hay riesgo de XSS.
- Estado con **signals** (historial, línea actual, salida).
- **Accesibilidad:** la salida en una región `aria-live="polite"` para lectores de pantalla, todo usable con teclado y foco visible.
- **`prefers-reduced-motion`:** sin animación de "escribir"; el texto aparece completo.
- **SEO:** el prerender genera la presentación inicial como texto real, no solo animación, para que Google la lea.
- **Estilo:** fondo oscuro, fuente monoespaciada (por ejemplo, JetBrains Mono o Fira Code), un color de acento (verde terminal, ámbar o cian, por decidir), cursor parpadeante y un leve efecto de brillo. Las páginas internas mantienen la estética de consola pero son más legibles (tipografía normal para textos largos).

---

## 6. Contenido que necesito de ti

- [ ] Biografía corta (3–4 líneas) y una versión de una línea
- [ ] Foto (opcional) o avatar
- [ ] CV en PDF, en español y en inglés (si no lo tienes, lo armamos)
- [ ] Enlaces: GitHub (`JFgarcia07`), LinkedIn y correo de contacto (el que quieras hacer público)
- [ ] Habilidades: lenguajes, frameworks, herramientas
- [ ] **Proyectos para mostrar al inicio:** el portafolio mismo, y luego el SDK. ¿Tienes proyectos de la universidad (Angular/Spring) que estén bien y que entiendas por completo? Pueden ir mientras tanto.

---

## 7. Pasos

Tú escribes el código; yo explico cada paso, reviso lo que hagas y respondo dudas.

| # | Paso | Tiempo aprox. |
|---|---|---|
| 1 | Crear el proyecto (`ng new` con SSR), repo en GitHub y **deploy vacío a Netlify** (publicar desde el día 1) | 2–3 h |
| 2 | Tokens de diseño (colores, tipografías, espacios), layout, header/footer, rutas `/es` y `/en`, selector de idioma | 4–6 h |
| 3 | Portada con el concepto elegido | 6–8 h |
| 4 | Modelo de datos de proyectos, lista y página de caso de estudio | 5–7 h |
| 5 | Sobre mí + habilidades + CV | 3–4 h |
| 6 | Contacto con Netlify Forms | 2 h |
| 7 | SEO (meta tags, imagen para compartir, sitemap), accesibilidad, Lighthouse, README | 4–5 h |

**Total: ~26–35 h**, unas 2 semanas a ~20 h/semana de vacaciones.

### ⚠️ Antes del paso 1: dónde guardar el código

**No pongas el proyecto dentro de OneDrive.** `node_modules` tiene miles de archivos: OneDrive intenta sincronizarlos todos, se pone lento y a veces bloquea archivos mientras Angular compila. Mejor una carpeta fuera, por ejemplo `C:\Users\jgarc\dev\portafolio`, con **GitHub como respaldo**. Estos documentos de planificación sí pueden quedarse en OneDrive.
