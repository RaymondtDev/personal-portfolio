# RaymondtDev

A Vue 3 and TypeScript portfolio built with Vite. The production output is a static website.

## Development

Run the following commands from the `client` directory with Node.js 22.18+ (22.x) or 24.12+. Run `npm ci` and `npm run dev` to start the development server.

Run `npm run build` to type-check and bundle the site. Run `npm run preview` to check the production build locally. For Vercel, choose Vite, use `npm run build` and set the output directory to `dist`.

## Content

Edit `src/content.ts` to change project links, pricing, technologies and contact information. The homepage, biography, navigation and package presentation live in `src/App.vue`. The project gallery and contact form have separate Vue components under `src/components`. Images are in `public/`.

## Enquiries

The original mail API currently permits browser submissions from `https://personal-portfolio-omega-dun-98.vercel.app`. The form uses that API when served from this origin. On other origins it prepares a draft for the visitor to send through email or WhatsApp. No message is sent just by opening a draft. To use direct email delivery on another deployment, enable the new origin in the API’s CORS settings and update the origin check in `src/components/Contact.vue`.
