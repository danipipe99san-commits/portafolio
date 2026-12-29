# Portafolio web · Daniel Caicedo

Diseñador digital y multimedia · Bogotá, Colombia.

Sitio estático (HTML, CSS y JavaScript) con animaciones de scroll (GSAP + ScrollTrigger y Lenis) y visor 3D (model-viewer).

En línea: https://danipipe99san-commits.github.io/portafolio/

## Verlo en el computador

Abre **`index.html`** con doble clic: todo funciona, incluido el modelo 3D (usa la copia `modelos/canaima.glb.js`). También puedes usar **`Ver portafolio.bat`**, que abre un pequeño servidor local con Python.

## Estructura

```
index.html      ← portada
caso.html       ← página de cada proyecto (caso.html?p=<id>)
data.js         ← datos de todos los proyectos y del contacto
common.js       ← scroll suave, barra y revelados compartidos
main.js         ← portada: destacados, archivo, filtros y animaciones
caso.js         ← arma la página de cada proyecto
styles.css      ← estilos (negro y azul, tipografía Archivo)
img/            ← portadas
img/casos/<id>/ ← láminas de cada caso exportadas de Figma al doble de resolución
                  (01.jpg = 2400 px, 01-s.jpg = 1200 px para celular)
video/          ← videos de Academia y NoWaste con su imagen de portada
modelos/        ← modelos 3D (.glb) y su copia .glb.js para abrir sin servidor
```

## Agregar o editar un proyecto

1. Copia un bloque en `data.js` y cambia el `id`, textos y colores (`bg`, `ink`, `accent`).
2. Pon la portada en `img/` y las láminas en `img/casos/<id>/01.jpg`, `02.jpg`… En `slides` va el alto de cada lámina (a 1400 px de ancho), por ejemplo `slides: [900, 1200]`.
3. Opcional: `live` (enlace a una experiencia en vivo), `video` (`{ src, poster, title }`) y `model` (un `.glb` en `modelos/`; para que funcione sin servidor crea también su copia `.glb.js`) y `clips` (videos verticales sin sonido en cuadrícula: `{ title, note, items: [{ src, poster, title }] }`).
