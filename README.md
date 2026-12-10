# SIWA Suministros – sitio web

Sitio web de **Siwa Suministros**: importación y distribución B2B de material eléctrico industrial para medición, control y gestión energética.

## Ramas

| Rama | Para qué |
|------|----------|
| `main` | Lo que está publicado. Hoy: página "en construcción". Solo se actualiza con aprobación. |
| `desarrollo` | Sitio nuevo en construcción. Todo el trabajo va aquí y pasa a `main` con un pull request. |

## Páginas

- `/` Inicio: banner, carrusel de productos, información, por qué Siwa, contacto.
- `/centros-de-transformacion`: beneficios, componentes y galería.

## Tecnología

Next.js 16 (App Router), React 19, JavaScript, CSS Modules. Fuente Raleway.

## Estructura

```
src/
  app/            páginas (layout.js, page.js, centros-de-transformacion/)
  components/
    layout/       Navbar, pie de página, banda con la marca
    sections/     una sección por bloque del Figma
    shared/       logo, formulario, iconos
  data/contenido.js   todos los textos, menú e imágenes
  lib/            validación del formulario
public/imagenes/  logos e imágenes exportadas del Figma
```

## Cómo correrlo (Windows, cmd)

```
cd %USERPROFILE%\Documents
git clone https://github.com/AcemaIngenieria2022/siwa_main.git
cd siwa_main
git checkout desarrollo
npm install
npm run dev
```

Abrir http://localhost:3000. Para traer cambios nuevos: `git pull`.

## Documentación

- [ARQUITECTURA.md](ARQUITECTURA.md): reglas de trabajo y estructura (compartidas con otros sitios).
- [CLAUDE.md](CLAUDE.md): notas del proyecto para Claude.

## Pendiente

1. Formulario de contacto: envío de correos (`/api/contact`).
2. Contenido real (textos marcados `PENDIENTE` en `contenido.js`).
3. Publicación en Hostinger.
