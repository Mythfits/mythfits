# Architecture | Mythfits website

A Vue 3 and Vite site. The build prerenders every route to its own HTML file, and Vercel serves the files with one function for the contact form. There is no CMS, client-side router or state library.

## Routes

`src/routes.js` is the route table. Each entry names a path, a page component and the key of that page's copy in `site.pages`.

| Path | Page component | Built file |
|---|---|---|
| `/` | `HomePage.vue` | `dist/index.html` |
| `/capabilities` | `CapabilitiesPage.vue` | `dist/capabilities/index.html` |
| `/work` | `WorkPage.vue` | `dist/work/index.html` |
| `/about` | `AboutPage.vue` | `dist/about/index.html` |
| `/contact` | `ContactPage.vue` | `dist/contact/index.html` |
| anything else | `NotFoundPage.vue` | `dist/404.html` |

Links between pages are ordinary `<a href>` page loads. The browser handles focus, scroll position, the title and `#anchor` links, and every page works without JavaScript. We chose this over `vue-router` because the current router release brings a large dependency tree that five static pages don't need. If client-side transitions are wanted later, a router can replace `matchRoute` without changing the pages.

To add a page: add its copy and metadata to `site.pages`, create the component in `src/pages/`, add a line to `routes`, and add a navigation entry if it needs one. The prerender step and sitemap pick it up.

## Rendering

1. `vite build` builds the client bundle and `dist/index.html`, the template.
2. `vite build --ssr src/entry-server.js` builds a server bundle.
3. `scripts/prerender.js` renders each route with the server bundle and writes its HTML file. It fills the template's route head with the page's title, description, canonical URL, social tags and structured data, writes `dist/404.html` with `noindex`, and writes `dist/sitemap.xml` from the route table.

In the browser, `src/main.js` matches `location.pathname` to a route and hydrates the prerendered markup. The markup records its route in `data-route`. If that doesn't match, as on the development server, the app renders the page from scratch.

## Source layout

| Path | Purpose |
|---|---|
| `src/content/site.js` | All public copy, navigation, page metadata and form labels |
| `src/routes.js` | Route table and matching |
| `src/pages/` | One component per route, composing shared components |
| `src/components/` | Shared components: header, footer, brand link, heroes, call to action band, action links, product screenshots, process steps, inquiry form |
| `src/styles/tokens.css` | Design tokens, documented in [brand](BRAND.md) |
| `src/styles/main.css`, `sections.css`, `previews.css`, `form.css` | Base, section, product screenshot and form styles. Styles are global and plain CSS |
| `mythfits-assets/` | Source images, copied to `public/` by `npm run assets` |
| `scripts/` | Asset copy, prerender and image optimization |
| `server/` | Local development plugins and the shared form validation |
| `api/inquiries.js` | Vercel function that emails inquiries through Resend |

## Contact form

`InquiryForm.vue` posts JSON to `/api/inquiries` with a name, email, optional organization, optional type of help, and a message. `server/validate-inquiry.js` holds the field limits, the list of help types and the validation, and runs on both the client and the server.

- **Locally**, the Vite plugin in `server/inquiries-api.js` handles the request, rate-limits it and appends valid inquiries to the ignored `data/inquiries.json`. It sends no email.
- **In production**, the Vercel function `api/inquiries.js` validates again and sends the email through Resend, with the visitor's address as reply-to. It reads `RESEND_API_KEY`, `IDEAS_FROM` and `IDEAS_TO`. The last two names predate the inquiry form and are kept so the existing Vercel configuration works unchanged.

Both paths reject bodies over 20,000 bytes and quietly accept and drop submissions that fill the hidden honeypot field. Form contents are never logged. The V1 endpoint `/api/ideas` no longer exists.

## Hosting

Vercel builds with `npm run build` and serves `dist/`. Merging to `main` deploys to production at mythfits.io. `vercel.json` sets `trailingSlash: false`, so `/capabilities/` redirects to `/capabilities`, and adds a `noindex` header on the preview domain. Vercel serves `dist/404.html` for unknown addresses.

`npm run preview` serves the build locally. The plugin in `server/static-routes.js` makes it answer like production for routes without a trailing slash and for unknown addresses.

## Design reference

The V2 design handoff is the layout and copy baseline. [Design](DESIGN.md) explains how to fetch and open it locally.
