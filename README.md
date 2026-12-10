# Redzone — Plataforma de Contenido Digital

Redzone es un sitio de contenido sobre cultura digital, gaming, tecnología, anime, deportes y estilo de vida. Está diseñado como **proyecto de portafolio** para demostrar habilidades de desarrollo front-end con HTML, CSS y JavaScript puro (sin frameworks ni dependencias).

**[Ver sitio en vivo](https://a88dv.github.io/redzone/)**

## Características

- **Landing page** con hero, categorías, tendencias y últimos artículos.
- **Blog** con 13 artículos, filtro por categoría (`blog.html?cat=gaming`) y **buscador** en tiempo real que ignora tildes.
- **Páginas de artículo dinámicas** (`post.html?id=...`) generadas desde un único archivo de datos, con barra de progreso de lectura, compartir, navegación anterior/siguiente y artículos relacionados.
- **Tema claro / oscuro** con persistencia en `localStorage` y respeto a `prefers-color-scheme`.
- **Páginas de contacto, privacidad y 404** personalizadas.
- **Responsive** mobile-first y **accesible**: HTML semántico, ARIA, enlace "saltar al contenido", foco visible y soporte de `prefers-reduced-motion`.
- **SEO básico**: metadatos Open Graph, `canonical`, `sitemap.xml` y `robots.txt`.
- **Sin dependencias externas** salvo Google Fonts; las ilustraciones son SVG y gradientes CSS.

## Stack técnico

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura semántica |
| CSS3 | Custom Properties, Grid, Flexbox, temas, animaciones |
| JavaScript ES6+ | Filtros, búsqueda, render de artículos, tema, formularios |
| Google Fonts | Inter + Plus Jakarta Sans |
| GitHub Pages | Hosting |

## Estructura del proyecto

```
├── index.html        # Landing page
├── blog.html         # Listado, filtros y buscador
├── post.html         # Plantilla de artículo (lee ?id=)
├── about.html        # Acerca del proyecto y stack
├── contacto.html     # Contacto (mailto)
├── privacidad.html   # Política de privacidad
├── 404.html          # Página de error
├── css/styles.css    # Estilos y temas
├── js/
│   ├── main.js       # Navbar, filtros, búsqueda, tema, formularios
│   ├── posts.js      # Datos de los artículos
│   └── post.js       # Render de post.html
├── sitemap.xml
├── robots.txt
└── README.md
```

## Desarrollo local

No requiere instalación. Usa un servidor estático para que funcionen las rutas:

```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx serve .
```

Para añadir un artículo: agrégalo en `js/posts.js`, crea su tarjeta en `blog.html` enlazada a `post.html?id=<id>` y súmalo al `sitemap.xml`.

## Autor

Proyecto desarrollado por [a88dv](https://github.com/a88dv) como parte de su portafolio de desarrollo web.

## Licencia

MIT
