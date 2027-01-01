# Art-e-jibon website (React + Vite + TypeScript + Tailwind)
Run: `npm install && npm run dev` (dev) or `npm run build && npm run preview` (production preview at :4173).

## Things to fill in
- `src/config/site.ts`: `whatsappNumber` (digits with country code, e.g. 91XXXXXXXXXX) and optional `formEndpoint`.
- `src/data/gallery.ts`: add your artwork (images go in `public/images/<category>/`).
- `index.html`: add verified address, phone, hours and URL to the LocalBusiness JSON-LD.
- Domain: set `SITE_URL` and `VITE_SITE_URL` to your real domain when building for deployment; this generates the sitemap and page canonical URLs.
- Logo: replace `public/images/brand/art-e-jibon-logo.png` with a higher-resolution file if needed.
- Hosting must serve index.html for all routes (SPA fallback).
