# Manual de IA

Sitio web en español construido con **Astro** y **Tailwind CSS** que reúne una serie de clases prácticas para usar inteligencia artificial con eficacia e incluye un **Creador de prompts** conectado a Gemini desde el servidor.

## Estructura del proyecto

```text
.env.example                        Plantilla de variables de entorno (sin secretos)
astro.config.mjs                    Configuración híbrida (estático + API) y Tailwind
public/
  favicon.svg                       Icono principal
src/
  assets/images/                    Imagen editorial de portada
  content.config.ts                 Esquema tipado de la colección `clases`
  content/clases/                   Clases en Markdown
  lib/
    gemini.ts                       Cliente de servidor para @google/genai
  styles/global.css                 Tokens de diseño, Tailwind v4 y tipografía editorial
  layouts/BaseLayout.astro          Layout base con SEO, canonical y navegación semántica
  components/
    ClassCard.astro                 Fila editorial para portada e índice
    PromptBlock.astro               Bloque de prompt copiable con JS ligero
    Checklist.astro                 Lista de verificación con progreso local opcional
  pages/
    index.astro                     Portada (`/`)
    clases/index.astro              Índice agrupado por módulo y filtrable por nivel (`/clases`)
    clases/[slug].astro             Vista de cada clase con navegación anterior/siguiente
    creador-prompts.astro           Creador interactivo de prompts (`/creador-prompts`)
    api/generar-prompt.ts           Endpoint POST de servidor (`prerender = false`)
```

## Cómo añadir o editar clases

Crea un archivo `.md` en `src/content/clases/` con el siguiente frontmatter:

```yaml
---
title: "Título de la clase"
order: 7
duration: "20 min"
summary: "Resumen breve para el índice y la meta descripción."
objective: "Qué sabrá hacer quien complete la clase."
level: "Inicial" # Inicial | Intermedio | Avanzado
module: "Módulo 3 · Criterio y escala"
draft: false
promptExample: |
  Escribe aquí el prompt listo para copiar.
checklist:
  - "Primer punto de verificación"
  - "Segundo punto de verificación"
---
```

Las clases marcadas con `draft: true` quedan excluidas automáticamente del build.

## Comandos locales

```sh
npm install      # Instala dependencias
npm run dev      # Servidor local en http://localhost:3000
npm run build    # Genera el sitio en ./dist/
npm run preview  # Previsualiza el build
```

---

## Variables de entorno y dónde poner las API keys

| Variable | Obligatoria | Dónde se usa | Para qué sirve |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | Sí (para `/creador-prompts`) | **Solo servidor** (`src/lib/gemini.ts`) | Llama a `gemini-helium` desde `/api/generar-prompt`. |
| `SITE_URL` | Recomendada en producción | Build (`astro.config.mjs`) | Genera `<link rel="canonical">` y `og:url` con tu dominio real. |
| `BASE_PATH` | Opcional | Build (`astro.config.mjs`) | Subruta para despliegues tipo GitHub Pages (ej. `/mi-repo`). |

### Desarrollo local

1. Copia `.env.example` a `.env` en la raíz del proyecto (`.env` está ignorado por Git).
2. Rellena tus valores reales:

```env
GEMINI_API_KEY=tu_clave_de_google_ai_studio
SITE_URL=http://localhost:3000
BASE_PATH=
```

3. Reinicia `npm run dev` para cargar las variables.

### Reglas de seguridad importantes

- **Nunca** subas el archivo `.env` ni claves reales al repositorio de GitHub.
- **Nunca** renombres la clave a `PUBLIC_GEMINI_API_KEY` (eso la expondría en el navegador).
- Para usar `/api/generar-prompt`, la plataforma debe soportar ejecución en servidor (Vercel, Cloudflare o Node.js). **GitHub Pages es solo estático y no puede guardar ni ejecutar claves de servidor.**

---

## Resumen rápido por plataforma

| Plataforma | Páginas del curso (`/`, `/clases`) | Creador de prompts (`/api/generar-prompt`) | Adaptador recomendado |
| --- | --- | --- | --- |
| **Vercel** | Sí (estáticas en CDN) | Sí (Serverless Function) | `@astrojs/vercel` |
| **Cloudflare** | Sí (estáticas en CDN) | Sí (Worker / Pages Function) | `@astrojs/cloudflare` |
| **GitHub Pages** | Sí (100% estático) | **No** (sin backend ni secretos) | Ninguno (`output: 'static'`) |
| **Servidor Node / VPS** | Sí | Sí | `@astrojs/node` (actual) |

> **Nota:** en este repositorio está configurado `@astrojs/node` (`mode: 'standalone'`) porque es el que ejecuta la vista previa local. Para publicar en Vercel o Cloudflare solo debes cambiar el adaptador en `astro.config.mjs` como se explica abajo.

---

## Opción 1: Desplegar en Vercel (con Creador de prompts)

1. Instala el adaptador oficial:

```sh
npm install @astrojs/vercel
```

2. Cambia el adaptador en `astro.config.mjs`:

```js
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'static',
  adapter: vercel(),
  site: process.env.SITE_URL || 'https://tu-dominio.vercel.app',
  base: process.env.BASE_PATH || undefined,
  // ...mantén markdown.shikiConfig y vite
});
```

3. Sube el proyecto a GitHub e impórtalo en [Vercel](https://vercel.com/new).
4. Configuración del proyecto en Vercel:
   - **Framework Preset**: `Astro`
   - **Build Command**: `npm run build`
   - **Output Directory**: dejar por defecto (lo gestiona `@astrojs/vercel`).
5. **Dónde poner la API key**: ve a **Project → Settings → Environment Variables** y añade:
   - `GEMINI_API_KEY` = tu clave real (marca *Production*, *Preview* y *Development* según necesites).
   - `SITE_URL` = `https://tu-dominio.vercel.app` (o tu dominio propio).
6. Pulsa **Deploy** (o haz un redeploy si añadiste las variables después del primer build).

---

## Opción 2: Desplegar en Cloudflare (Pages / Workers, con Creador de prompts)

1. Instala el adaptador oficial:

```sh
npm install @astrojs/cloudflare
```

2. Cambia el adaptador en `astro.config.mjs`:

```js
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'static',
  adapter: cloudflare(),
  site: process.env.SITE_URL || 'https://tu-proyecto.pages.dev',
  base: process.env.BASE_PATH || undefined,
  // ...mantén markdown.shikiConfig y vite
});
```

3. En `wrangler.jsonc` / `wrangler.toml` (o en el panel de Cloudflare), habilita el flag de compatibilidad **`nodejs_compat`** para que `@google/genai` y `process.env` funcionen en runtime.
4. Sube el repositorio a GitHub y conéctalo en el panel de **Cloudflare → Workers & Pages → Create**:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. **Dónde poner la API key**: en **Settings → Variables and Secrets** añade:
   - `GEMINI_API_KEY` como **Secret** (cifrado, solo runtime de servidor).
   - `SITE_URL` como variable de entorno con tu URL final (`https://tu-dominio.com`).
6. Lanza un nuevo despliegue desde la rama principal.

---

## Opción 3: Desplegar en GitHub Pages (solo estático)

GitHub Pages **no ejecuta rutas `/api/*` ni protege claves privadas**. Puedes publicar todo el curso (`/`, `/clases`, `/clases/[slug]`) de dos formas:

- **Solo curso estático**: elimina (o no incluyas en la rama de Pages) `src/pages/api/generar-prompt.ts` y quita el adaptador `adapter: node(...)` en `astro.config.mjs` dejando `output: 'static'`.
- **Curso en GitHub Pages + API aparte**: despliega solo la API en Vercel/Cloudflare y apunta el `fetch` de `src/pages/creador-prompts.astro` a esa URL externa (configurando CORS en el backend).

### Workflow de GitHub Actions para GitHub Pages

Crea `.github/workflows/deploy.yml`:

```yaml
name: Desplegar en GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
        env:
          SITE_URL: https://TU_USUARIO.github.io
          BASE_PATH: /TU_REPOSITORIO
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

Si usas un **dominio propio** o un repositorio `TU_USUARIO.github.io`, deja `BASE_PATH` vacío. Activa **Settings → Pages → Source: GitHub Actions** en tu repositorio.

> **Aviso:** en GitHub Pages **no añadas `GEMINI_API_KEY`** a los *repository secrets* para inyectarla en el build estático, porque el código cliente quedaría expuesto públicamente.

---

## Opción 4: Servidor Node.js propio / VPS (usando el adaptador actual)

Si prefieres ejecutar la aplicación tal como está con `@astrojs/node`:

```sh
npm ci
SITE_URL=https://tu-dominio.com npm run build
HOST=0.0.0.0 PORT=3000 GEMINI_API_KEY=tu_clave node ./dist/server/entry.mjs
```

---

## Checklist rápido antes de publicar

- [ ] `SITE_URL` apunta al dominio final con `https://`.
- [ ] `GEMINI_API_KEY` está configurada como **secreto de servidor** (Vercel/Cloudflare/Node), nunca en el cliente ni en Git.
- [ ] El comando `npm run build` termina sin errores.
- [ ] Comprobaste `/`, `/clases`, una clase individual y `/creador-prompts` tras desplegar.
- [ ] Revisaste los límites de cuota y facturación de tu clave en Google AI Studio para evitar errores `429`.
