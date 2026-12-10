# Redzone — Plataforma de Contenido Digital

Redzone es un sitio web de contenido sobre cultura digital, gaming, tecnología, anime y estilo de vida. Diseñado como proyecto de portafolio para demostrar habilidades de desarrollo front-end.

## Vista previa

**[Ver sitio en vivo](https://a88dv.github.io/Maldito-s-Proyect-Web/)**

## Características

- **Landing page** con hero section, features y preview de artículos
- **Blog** con filtrado por categorías (Gaming, Tech, Anime, Deportes, Fitness, Lifestyle)
- **Página About** con stack técnico y presentación del proyecto
- **Diseño dark theme** con paleta roja como acento
- **Totalmente responsive** — mobile-first
- **Animaciones** sutiles con Intersection Observer
- **Accesible** — ARIA labels, semántica HTML5, buen contraste
- **Sin dependencias** — HTML, CSS y JavaScript vanilla

## Stack técnico

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura semántica |
| CSS3 | Grid, Flexbox, Custom Properties, animaciones |
| JavaScript ES6+ | Interactividad, filtros, scroll effects |
| Google Fonts | Inter + Plus Jakarta Sans |
| GitHub Pages | Hosting |

## Estructura del proyecto

```
├── index.html          # Landing page
├── blog.html           # Blog con filtros por categoría
├── about.html          # Acerca del proyecto y stack técnico
├── css/
│   └── styles.css      # Estilos globales
├── js/
│   └── main.js         # JavaScript (navbar, filtros, animaciones)
├── img/                # Assets de imágenes
└── README.md
```

## Desarrollo local

No requiere instalación. Abre `index.html` en tu navegador o usa un servidor local:

```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx serve .

# Con VS Code
# Instala la extensión "Live Server" y haz clic en "Go Live"
```

## Autor

Proyecto desarrollado como parte del portafolio de desarrollo web.

## Licencia

MIT
