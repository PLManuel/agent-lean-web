# Agent Lean Consulting

Sitio web de Agent Lean Consulting (ALC): procesos, automatización e inteligencia artificial para empresas. Lima, Perú.

**[agent-lean.com](https://agent-lean.com)**

![Agent Lean Consulting: que tu empresa avance sin que todo pase por ti](public/og-1200x630.png)

## Tecnología

- [Astro 7](https://astro.build): sitio estático, sin framework de JavaScript en el navegador
- [Tailwind CSS 4](https://tailwindcss.com): colores y fuentes de la marca en `src/styles/global.css`
- TypeScript
- [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) con archivos estáticos
- [Umami](https://umami.is): analítica sin cookies

## Desarrollo

Requiere Node 22.23.4 o superior y pnpm.

```sh
pnpm install
pnpm dev
```

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor local en `http://localhost:4321`; muestra también los borradores |
| `pnpm build` | Revisa los tipos y genera el sitio en `dist/` |
| `pnpm preview` | Sirve el resultado de `pnpm build` |

Para activar la analítica, copia `.env.example` a `.env` y completa `PUBLIC_UMAMI_ID`. Es opcional en local.

## Estructura

```text
public/            Favicons, imagen para compartir y cabeceras HTTP
src/
  assets/          Logo, íconos y logos de clientes (SVG)
  components/      Una sección de la página por componente
  content/news/    Noticias en Markdown
  layouts/         Estructura común y metadatos
  pages/           Portada y novedades
  styles/          Marca y utilidades de CSS
  config.ts        WhatsApp y menú
```

## Publicar una noticia

1. Crea un archivo `.md` en `src/content/news/`. Su nombre será la dirección: `mi-noticia.md` → `/novedades/mi-noticia/`.
2. Si tiene imagen (vertical, 4:5), guárdala en la misma carpeta.
3. Completa los datos y escribe el texto debajo:

```markdown
---
title: Título de la noticia
summary: Resumen de una o dos frases.
date: 2027-01-15
cover: ./mi-noticia.jpg
coverAlt: Descripción de la imagen
instagram: https://www.instagram.com/p/...
draft: true
---

Texto de la noticia.
```

`cover`, `coverAlt` e `instagram` son opcionales. Con `draft: true` solo se ve en local; cámbialo a `false` para publicarla.

## Despliegue

Cada push a `main` se publica automáticamente con Cloudflare Workers Builds. `PUBLIC_UMAMI_ID` está configurada allí como variable de build: un despliegue manual sin ella deja el sitio sin analítica.

El `name` de `wrangler.jsonc` debe coincidir con el nombre del Worker en Cloudflare. El dominio también se define en ese archivo.

## Derechos

© 2026 Agent Lean Consulting. Todos los derechos reservados. Los logos de clientes pertenecen a sus dueños.
