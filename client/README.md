# RaymondtDev

A Vue 3 and TypeScript portfolio built with Vite. The production output is a static website.

## Development

Run the following commands from the `client` directory with Node.js 22.18+ (22.x) or 24.12+. Run `npm ci` and `npm run dev` to start the development server.

Use `npm run build` to type-check, bundle and prerender the page. Run `npm run preview` to check the result locally. On Vercel, use the `client` root, `npm run build` command and `dist` output directory. Running `vite build` alone skips prerendering.

## Search and sharing

The build renders Vue into `dist/index.html` and adds JSON-LD from `src/entry-server.ts`. Visitors and crawlers can read the page before the browser runs JavaScript. Vue then attaches its event handlers to the same HTML. The `dist-ssr` directory is only used during the build.

If the public domain changes, update `profile.origin` in `src/content.ts`, the canonical and social links in `index.html`, `public/robots.txt`, `public/sitemap.xml` and the server's allowed origins. Keep the starting price in the search and sharing descriptions in sync with the first website package. Run `npm run test:seo` after the build to check the published files.

## Content

Edit `src/content.ts` to change project links, pricing, technologies and contact information. The homepage, biography, navigation and package presentation live in `src/App.vue`. The project gallery and contact form have separate Vue components under `src/components`. Images are in `public/`.

## Enquiries

The form sends email through the mail API on `https://www.raymondtdev.co.za`. Other deployments open drafts in the visitor's email app. WhatsApp opens a draft on every deployment. Visitors without JavaScript can still use the email, telephone and WhatsApp links.
