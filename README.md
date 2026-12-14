# Portfolio de Lucía Lemos

Web estática bilingüe (inglés en `/`, español en `/es/`) hecha con [Astro](https://astro.build).
Rápida (sin JavaScript salvo para reproducir vídeos), accesible (WCAG AA), con SEO, Open Graph y sitemap.

## Estructura

| Carpeta o archivo | Qué contiene |
| --- | --- |
| `src/data/cases/` | Un archivo por proyecto, con los textos en inglés (`en`) y en español (`es`). |
| `src/data/about.ts` | Bio, experiencia, formación, email y LinkedIn. |
| `src/i18n/ui.ts` | Textos fijos de la interfaz (menú, frase de la home, etiquetas) en los dos idiomas. |
| `src/assets/work/` | **Aquí van tus imágenes y vídeos reales.** Se optimizan solos al publicar. |
| `src/components/Visual.astro` | Mockups recreados que se muestran mientras no haya imagen real. |
| `public/` | Foto, favicon e imágenes para compartir en redes (`og-en.png`, `og-es.png`). |

## Añadir tus imágenes y vídeos

1. Guarda el archivo en `src/assets/work/`, mejor en una subcarpeta por proyecto:
   `src/assets/work/banking-contact/cover.png`
2. Abre el archivo del proyecto en `src/data/cases/` y añade la ruta (relativa a `src/assets/work/`).

**Portada del proyecto** (tarjeta de la home y cabecera del caso):

```ts
cover: 'contact-before-after',
coverMedia: { src: 'banking-contact/cover.png', alt: 'Contact section, before and after the redesign' },
```

**Imágenes o vídeos dentro de una sección** (sustituyen al mockup de esa sección):

```ts
{
  k: 'Decision 2',
  h: 'Messages that solve, not just collect',
  p: ['…'],
  media: [
    { src: 'banking-contact/messages.png', alt: 'Chat with document and voice note' },
    { src: 'banking-contact/booking.mp4', alt: 'Booking an appointment in 4 clicks', poster: 'banking-contact/booking.png' },
  ],
},
```

- **Imágenes:** PNG, JPG, WebP o AVIF. Exporta a 2× (por ejemplo 2080 px de ancho para imágenes a todo el ancho). Se generan versiones AVIF y WebP en varios tamaños y se cargan de forma diferida.
- **Vídeos:** MP4 (H.264) o WebM, sin sonido, de pocos segundos. Se reproducen en bucle como un GIF solo cuando están en pantalla, y no se reproducen solos si el visitante tiene activada la reducción de movimiento. `poster` es opcional.
- **Texto alternativo (`alt`):** describe lo que muestra la imagen. Importa para la accesibilidad y el SEO.
- **Imagen para compartir de un caso (opcional):** guarda un PNG de 1200×630 en `public/` y añade `ogImage: '/og-banking-contact.png'` al proyecto.

## Trabajar en local

```
npm install
npm run dev        # http://localhost:4321
npm run build      # genera la carpeta dist
```

## Publicar en Cloudflare Pages (gratis)

1. Sube esta carpeta a un repositorio de GitHub.
2. En Cloudflare → Workers & Pages → Create → Pages → Connect to Git, elige el repositorio.
3. Configuración de build:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Variable de entorno: `SITE_URL` = la dirección final, por ejemplo `https://lucialemos.pages.dev` o tu dominio.
4. Cada cambio que se suba a GitHub se publica solo en uno o dos minutos.

`SITE_URL` hace que los enlaces canónicos, hreflang y Open Graph sean absolutos y activa el sitemap (`/sitemap-index.xml`). Si conectas un dominio propio, actualiza esa variable.
