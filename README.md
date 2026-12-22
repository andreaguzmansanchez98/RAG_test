# Página web personal

Página de presentación profesional de Andrea Guzmán Sánchez, construida a partir de su CV con HTML, CSS y JavaScript. No tiene dependencias ni paso de compilación.

## Funciones

- Contenido en inglés, español y francés
- Red de nodos animada en la portada, que reacciona al cursor
- Texto que se escribe solo, contadores y animaciones al desplazarse
- Preguntas frecuentes desplegables
- Logos de empresas y universidades
- Diseño adaptable a móvil y respeto a la preferencia de movimiento reducido

## Cómo verla

Abre `index.html` en el navegador. Para elegir el idioma desde la dirección, añade `?lang=es` o `?lang=fr`; sin parámetro se usa el último idioma elegido, o inglés.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura de la página y textos en inglés |
| `styles.css` | Diseño y animaciones en CSS |
| `script.js` | Textos en español, cambio de idioma y menú |
| `fr.js` | Textos en francés |
| `effects.js` | Red de nodos, texto animado, contadores y aparición al desplazarse |
| `assets/` | Foto y logos |

## Cómo actualizar el contenido

- **Textos:** cada elemento traducible tiene un atributo `data-i18n`. Cambia el inglés en `index.html` y la misma clave en `script.js` (español) y `fr.js` (francés).
- **Habilidades:** el atributo `data-level` de cada habilidad define su barra (3, 4 o 5).
- **Cifras de la portada:** están escritas a mano en `index.html`; actualízalas si agregas empleos, habilidades, certificados o idiomas.
- **Preguntas frecuentes:** cada una es un bloque `<details>` con sus claves `faq.qN` y `faq.aN`.

## Flujo de trabajo

1. Partir de `dev`: `git switch dev && git pull`
2. Crear una rama: `git switch -c feature/nombre-del-cambio`
3. Subirla y abrir un pull request hacia `dev`

## Créditos

Los logos pertenecen a sus respectivas organizaciones y se usan solo para identificar dónde trabajó o estudió la autora.
