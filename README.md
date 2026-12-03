# Portafolio web · Daniel Caicedo

Diseñador digital y multimedia · Bogotá, Colombia.

Sitio estático (HTML, CSS y JavaScript) con animaciones de scroll (GSAP + ScrollTrigger y Lenis) y visor 3D (model-viewer).

En línea: https://danipipe99san-commits.github.io/portafolio/

## Verlo en el computador

Doble clic en **`Ver portafolio.bat`**. Abre un pequeño servidor local (necesita Python) para que el modelo 3D cargue. Deja la ventana negra abierta mientras lo ves.

## Estructura

```
index.html      ← portada
caso.html       ← página de cada proyecto (caso.html?p=<id>)
data.js         ← datos de todos los proyectos y del contacto
common.js       ← scroll suave, barra y revelados compartidos
main.js         ← portada: destacados, archivo, filtros y animaciones
caso.js         ← arma la página de cada proyecto
styles.css      ← estilos (sistema "lienzo")
img/            ← portadas
img/casos/<id>/ ← láminas completas de cada caso (01.jpg, 02.jpg…)
modelos/        ← modelos 3D (.glb)
```

## Agregar o editar un proyecto

1. Copia un bloque en `data.js` y cambia el `id`, textos y colores (`bg`, `ink`, `accent`).
2. Pon la portada en `img/` y las láminas en `img/casos/<id>/01.jpg`, `02.jpg`… Indica cuántas son en `slides`.
3. Opcional: `live` (enlace a una experiencia en vivo) y `model` (un `.glb` en `modelos/`).
