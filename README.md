# Merit

Bespoke website for **Merit**, an outsourced legal operations partner for UK
law firms and businesses.

The site is intentionally positioned as an operations and administration
partner, not a law firm. It must not imply that Merit provides legal advice,
legal representation, reserved legal activities or client money services.

## Stack

- Astro 5 with the Node standalone adapter
- TypeScript, strict config
- Self-hosted Manrope and Inter variable fonts
- CSS custom properties and scoped Astro styles
- Sitemap generation via `@astrojs/sitemap`
- Contact form persistence to JSONL, with optional SMTP delivery

## Run locally

```bash
npm install
npm run dev
```

The development server can be slow on first boot because Astro compiles pages
and optimised images. For visual QA, build and run the production preview:

```bash
npm run build
npm run preview -- --port 4321
```

Then open `http://localhost:4321`.

## Checks

```bash
npm run check     # astro check
npm run build     # production build
npm run verify    # check + build
npm run links     # internal link check; run after build
```

`npm run links` walks the built HTML in `dist/client` and verifies internal
routes and assets. It is a useful final guard before publishing.

## Routes

- `/` — homepage
- `/services` — service catalogue
- `/services/[slug]` — eight service detail pages generated from `src/data/site.ts`
- `/how-we-work` — operating model, engagement routes and boundaries
- `/about` — positioning and professional boundaries
- `/contact` — enquiry form
- `/privacy`, `/cookies`, `/terms` — legal pages
- `/404` — custom not-found page
- `/api/contact` — contact form endpoint (server-rendered, not prerendered)

## Content

- `src/data/site.ts` — site metadata, navigation and the eight service summaries.
- `src/data/serviceContent.ts` — detail-page content: scope, practice, focus,
  outcomes, boundary copy, image metadata and related services.
- `src/pages/` — page composition.
- `src/components/` — shared header, footer, hero, CTA, boundary, lifecycle and
  technology components.
- `src/styles/global.css` — design tokens, typography, forms and global utilities.

Service detail pages are statically generated. Add or rename a service in both
data files and rebuild; the sitemap and navigation update automatically.

## Contact form

The form posts JSON to `/api/contact` when JavaScript is available. Without
JavaScript it performs a normal form POST; successful submissions redirect to
`/contact/thanks`, while validation failures return to the form. Use the direct
email address if you cannot enable JavaScript. Astro's built-in origin check is
disabled so local previews work; the endpoint applies its own origin allowlist
using `PUBLIC_SITE_ORIGIN`, so keep that value correct in production.

Every valid enquiry is appended to `data/enquiries/YYYY-MM.jsonl`. The directory
is ignored by Git. The endpoint:

- validates and length-limits all fields;
- rejects mismatched origins where the browser supplies one;
- uses a honeypot field;
- rate-limits to five submissions per ten minutes per client address;
- hashes the client address before storing it;
- optionally sends an email when SMTP settings are present.

Copy `.env.example` to `.env` and fill in the SMTP values to enable email
delivery. Enquiries are still recorded if SMTP is not configured.

Important: `data/enquiries/` must be on persistent, writable storage in
production. On an ephemeral or read-only serverless filesystem, replace the JSONL
store with a database or send every enquiry by email. If neither storage nor
email succeeds, the endpoint returns an error rather than pretending the
enquiry was received.

The in-memory rate limiter resets when the process restarts. For multi-instance
deployments, move rate limiting to shared storage.

## Deployment

This project uses the Node standalone adapter.

```bash
npm run build
HOST=0.0.0.0 PORT=4321 node ./dist/server/entry.mjs
```

Serve the app behind HTTPS, set `PUBLIC_SITE_ORIGIN` to the canonical origin, and
make sure `data/` is writable and backed up as appropriate.

The canonical site URL is configured in `astro.config.mjs` and `src/data/site.ts`.
Update both if the domain changes.

## Design and content rules

- Keep the visual language editorial and restrained: warm neutral background,
  deep teal, brass accents, fine rules, generous space.
- Avoid law-firm clichés, stock gavels, scales of justice and generic “legal”
  imagery.
- Do not invent client names, case results, testimonials, addresses, company
  numbers or regulatory registrations.
- Keep the professional boundary visible on service and conversion pages.
- Do not send confidential or privileged material through the public form.
- Legal pages are a practical baseline and should be reviewed against the final
  operating entity, data flows and engagement terms before launch.

## Visual QA

`scripts/shot.mjs` captures full-page screenshots with the locally installed
Chrome:

```bash
node scripts/shot.mjs http://localhost:4321/ /tmp/merit-home.png
node scripts/shot.mjs http://localhost:4321/contact /tmp/merit-contact.png
```

`scripts/og.mjs` regenerates `public/og-image.png` at 1200×630.

<!-- deployment trigger -->
# Merck Legal Operations Website

<!-- deployment-trigger:  1796759012.525844 -->