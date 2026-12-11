# Cloudflare deployment

This repository deploys a Next.js static export as Workers Static Assets, alongside the existing `worker.mjs`. The Worker continues to serve `/api/*`, runtime site configuration, signed resource downloads and the invitation protected TESS shop. Its D1, R2 and rate limiter bindings remain in `wrangler.jsonc`.

## Deploy

Use Node 22 or later and an authenticated Wrangler session for the intended Cloudflare account.

```powershell
npm ci
npm run build:cloudflare
npm run check
npm test
npx wrangler deploy --dry-run
npm run deploy:cloudflare
```

The build exports prerendered HTML and metadata for every route into `out/`. The packaging step copies only those public files to `.cloudflare-public/`. Do not set the repository root as the asset directory or upload `.env` / `.dev.vars`.

For Cloudflare Git builds, use repository root, build command `npm run build:cloudflare`, and deploy command `npx wrangler deploy`. Keep the existing Worker name and bindings in `wrangler.jsonc`.

## Runtime configuration

Keep Resend, Stripe and webhook credentials as Worker secrets. `CHECKOUT_ENABLED` and the published offer settings control whether the private TESS shop can create a payment. Local `.dev.vars` is ignored by Git. Cloudflare secrets are never copied into the Next.js bundle.

The exported pages include small inline Next.js hydration scripts. The packaged Content Security Policy permits inline scripts for those pages; review that policy if changing the rendering mode. Pages still contain complete content without JavaScript.

## Verify after deployment

Check the home page, a product page, `/resources`, `/book-demo`, `robots.txt`, `sitemap.xml`, a PDF, and a Next.js `/_next/static/` asset on the production hostname. Confirm the runtime config endpoint responds, while `/shop` remains invitation protected. Test enquiry delivery and Stripe checkout only with intended test credentials; the automated tests mock providers and do not send email or charge cards.

References: [Cloudflare Next.js guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/), [Next.js static export](https://nextjs.org/docs/app/guides/static-exports/), [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/).
