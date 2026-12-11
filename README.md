# TruSelv website

The public website is a Next.js App Router application using React, Tailwind CSS, shadcn/ui components and Motion. Next.js exports complete HTML for every public route, so page content and metadata are available to crawlers without running JavaScript. Cloudflare Workers Static Assets serves the export; the existing Worker continues to handle APIs, protected downloads and private TESS orders.

## Local development

Requires Node 22 or later.

```powershell
npm ci
npm start
```

Open `http://localhost:3000`. The Next development server does not provide the Cloudflare APIs. To preview the complete Worker locally:

```powershell
npm run dev:cloudflare
```

## Build, check and deploy

```powershell
npm run build:cloudflare
npm run check
npm test
npx wrangler deploy --dry-run
npm run deploy:cloudflare
```

`npm run build:cloudflare` creates `out/` and packages only its public files into `.cloudflare-public/`. Both directories are ignored by Git. The existing `wrangler.jsonc` keeps its Worker entry point, D1, R2 and rate limiter bindings. See [CLOUDFLARE_SETUP.md](CLOUDFLARE_SETUP.md) for hosting details.

## Editing the site

| Location | Purpose |
| --- | --- |
| `app/` | Next.js routes, layout, metadata and design tokens |
| `components/` | Navigation, page layouts, forms, calculators, shop, resources and shadcn/ui components |
| `content/pages.json` | Structured copy for informational pages |
| `assets/`, `downloads/`, `documents/` | Public images, fonts, videos and PDFs copied into the export |
| `api.mjs`, `worker.mjs` | Existing server APIs and Cloudflare routing |
| `scripts/prepare_next_public.mjs` | Copies approved static assets into Next's `public/` before building |
| `scripts/package_cloudflare.mjs` | Packages the static export with redirects and security headers |

The former Python generated HTML and CSS files remain in the repository as source history for the migration and legacy tests. They are not included in the Cloudflare deployment package. `scripts/extract_next_content.mjs` can re-extract the old copy into `content/pages.json`, but it overwrites that file; edit the JSON directly for routine copy changes.

The public enquiry forms call `/api/inquiries`. If direct delivery is unavailable, they prepare an email for the visitor to review and send. The TESS order route is protected by a signed invitation in `worker.mjs` and payment requires complete server configuration. No secret is bundled into the static export.
