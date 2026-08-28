# Landing de portafolio personal — PFO1

Landing de portafolio personal desarrollada con HTML y CSS para la materia
Desarrollo de Sistemas Web · Front End (2do cuatrimestre 2026). Presenta mi
perfil como estudiante de la Tecnicatura en Desarrollo de Software y como
analista de datos y automatización de procesos, con mis habilidades, una
forma de contacto y una sección personal.

**Autor:** Agustín Cisneros Poggio
**GitHub:** https://github.com/aguscp
**URL publicada (Vercel):** [COMPLETAR luego de publicar el proyecto en Vercel]

## Decisiones que tomé

- **Paleta y concepto:** fondo oscuro minimalista con dos colores de acento
  —ámbar y verde azulado— que representan mis dos perfiles: automatización
  de datos y desarrollo de software. Los uso de forma consistente en toda la
  landing (tags de habilidades, botones, bordes al hacer hover) para que la
  paleta cuente algo, no sólo decore.
- **Tipografías (Google Fonts):** `Space Grotesk` para títulos, `Inter` para
  texto de cuerpo y `JetBrains Mono` para etiquetas/eyebrows, buscando una
  estética cercana al mundo dev/datos sin perder legibilidad.
- **Elemento de firma:** un motivo de "pipeline" (nodos y líneas animadas
  tipo flujo de datos) que aparece en el hero, en el avatar y como divisor
  entre secciones, en referencia directa a mi trabajo con automatización de
  procesos.
- **Estructura semántica:** `header`, `nav`, `main` con `section` por bloque
  de contenido y `footer`, además de metaetiquetas de descripción y autor.
- **Maquetación:** combino CSS Grid (para la disposición de tarjetas de
  habilidades, la sección personal y el layout de "sobre mí"/contacto, que
  necesitan acomodarse en dos ejes) con Flexbox (para alineaciones en una
  sola dirección, como el header, las etiquetas de tecnologías y los items
  de las listas personales).
- **Responsive:** unidades relativas (`rem`, `vw`, `clamp()`, `minmax()`) y
  un menú hamburguesa propio en mobile.
- **Interactividad:** transición de hover en botones y tarjetas, animación
  de "flujo" en el hero y en los divisores de sección, y un formulario de
  contacto que valida y confirma el envío sin backend (no había un requisito
  de servidor, así que el formulario queda listo para conectarse a un
  servicio externo en el futuro si hiciera falta).
- **Accesibilidad:** `alt` descriptivo en la imagen del avatar, `label`
  asociado a cada campo del formulario, `aria-label`/`aria-hidden` en
  elementos decorativos y de navegación, y foco visible por teclado.
- **Imagen del avatar:** es un SVG generado por mí (con ayuda de IA, ver
  declaración abajo) en vez de una foto real o una imagen generada de mi
  cara, para mantener consistencia visual con la paleta del sitio.
- **Sección personal:** un mini listado de mis 3 películas y 3 videojuegos
  favoritos, cada uno con un link funcional a su ficha en IMDb o Metacritic.

## Declaración de uso de IA

> Esta sección es un requisito transversal de la consigna. La completo con
> honestidad: usé IA generativa para gran parte del código y la redacción de
> este proyecto, y detallo abajo cómo.

- **Herramienta usada:** Claude (Anthropic), a través de la interfaz de
  chat.
- **Para qué la usé:** a partir de los datos que le di sobre mi perfil,
  habilidades, gustos personales y preferencia de estilo, la usé para
  definir la identidad visual (paleta, tipografías, layout), generar el
  código completo (`index.html`, `styles.css`, `script.js`, el SVG del
  avatar) y redactar/mejorar los textos de presentación en base a lo que yo
  le conté sobre mi trabajo y estudios. También la usé para buscar y
  verificar los links reales a IMDb y Metacritic de mis películas y
  videojuegos favoritos.
- **Plan utilizado:** [COMPLETAR: gratuito o pago — si es pago, indicar cuál
  (ej. Claude Pro)].
- **Experiencia previa con la herramienta:** [COMPLETAR: contá brevemente si
  ya la habías usado antes, para qué, y qué tan familiarizado/a estás con
  ella].
- **Qué revisé y adapté con criterio propio:** leí y entendí cada bloque de
  HTML/CSS antes de aceptarlo, ajusté los textos de la presentación y de
  "sobre mí" para que reflejen mi situación real (mi puesto, mis
  herramientas de trabajo, mis estudios), elegí yo mis películas y
  videojuegos favoritos, y detecté y pedí corregir un bug real que encontré
  al probar el menú mobile (el padding del menú desplegable estaba mal
  calculado y el texto se salía de la pantalla). [COMPLETAR: sumá cualquier
  otro cambio que hagas vos antes de entregar, por ejemplo si reemplazás el
  avatar por una foto propia o modificás algún texto].

## Cómo lo desarrollé (para el historial de commits)

Sugerencia de commits atómicos si todavía no empezaste a versionar:
1. Estructura base HTML semántica.
2. Estilos y sistema de diseño (variables, tipografía, layout).
3. Interactividad (menú mobile, formulario) con `script.js`.
4. Avatar SVG y ajustes de accesibilidad.
5. Corrección de bugs encontrados al probar responsive.
6. README y declaración de uso de IA.

## Estructura del proyecto

```
├── index.html
├── styles.css
├── script.js
├── assets/
│   └── avatar.svg
└── README.md
```
