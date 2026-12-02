# Monirul Hasan Mithu — Modern portfolio

[![Check](https://github.com/monirul-hasan06/portfolio_web/actions/workflows/check.yml/badge.svg)](https://github.com/monirul-hasan06/portfolio_web/actions/workflows/check.yml)

A dependency-free static portfolio that can be deployed directly to Vercel, Netlify, GitHub Pages, or any normal web host.

## Included

- Responsive desktop, tablet, and mobile design
- Light and dark themes with saved preference
- 16 project cards with filter, search, and detail dialogs
- Downloadable PDF CV
- Optimized WebP images and social-sharing preview
- Accessible navigation, keyboard focus, reduced-motion support, and skip link
- Contact form through FormSubmit
- Dedicated, categorized Social Links section with professional, social, messaging, WhatsApp, and two email options
- PWA manifest and lightweight offline navigation cache
- SEO metadata, sitemap, robots file, custom 404 page, and Vercel security headers
- Optional visit notifications via Vercel serverless + Resend (see below)

## Run locally

```bash
npm run dev
```

Or any static server (for example `python -m http.server 8080`) from the project folder.

## Checks

```bash
npm run check          # syntax, project data, local HTML links
npm run check:live     # HTTP check for deployed project URLs
npm run check:remote   # optional HTTP check for external links in index.html
npm run check:all      # all of the above
```

Share a project detail dialog: `/?project=blink-chat` (replace with any project `id` from `app.js`).

Share a journey photo lightbox: `/?photo=rangpur` (`museum`, `campus`).

## Maintenance before deploy

1. Update project cards in `assets/js/app.js` (live URLs, copy, featured flags).
2. Replace the CV PDF if needed (`assets/docs/Monirul-Hasan-Mithu-CV.pdf`).
3. Run `npm run check`, `npm run check:live`, and `npm run check:remote`.
4. Bump the service worker cache name in `sw.js` so returning visitors get fresh HTML/CSS.
5. Update `lastmod` in `sitemap.xml`.

## Motion (summary)

Animations use CSS transforms/opacity, `prefers-reduced-motion` fallbacks, and shared tokens in `styles.css` (`--ease-out`, `--dur-ui`, `--stagger-step`, etc.). After changing CSS or JS motion, bump the service worker cache in `sw.js`.

## Visit notifications (Resend)

Set these in the Vercel project **Environment Variables** (never commit secrets):

| Variable | Example |
|----------|---------|
| `RESEND_API_KEY` | From [Resend](https://resend.com) dashboard |
| `RESEND_FROM` | Verified sender, e.g. `Portfolio <notify@yourdomain.com>` |
| `NOTIFY_EMAIL` | `monirul.hasan513@gmail.com` (required with `onboarding@resend.dev` until a domain is verified on Resend; then you can use `dev.get.in.touch@gmail.com`) |
| `SITE_HOST` | Optional custom domain hostname |

Events emailed: `page_view`, `project_open`, `gallery_open`, `outbound_click` (WhatsApp, GitHub, LinkedIn, live project links, etc.), `cv_download`, `contact_submit` (name/email on submit). UTM params (`utm_source`, `utm_medium`, …) are stored for the session and included in every event.

**Facebook bio link (recommended):**

`https://monirul-hasan-mithu.pages.dev/?utm_source=facebook&utm_medium=bio`

Local static preview (`npm run dev`) does not run `/api/visit` unless you use Vercel dev or Cloudflare Pages with functions.

**Quick test (Gmail):**

1. Copy `.env.example` → `.env.local` and set `RESEND_API_KEY` (same key as other Resend projects is fine).
2. Run `npm run test:notify` — sends `Portfolio · visit_test` and pings live `/api/visit`.
3. In Vercel, add the same three variables for **Production** and redeploy so live visits send mail (not just the local script).

**Cloudflare Pages** (`https://monirul-hasan-mithu.pages.dev/`): visit API lives in `functions/api/visit.js`. In the Pages project → **Settings** → **Environment variables** (Production), set `RESEND_API_KEY`, `RESEND_FROM`, and `NOTIFY_EMAIL`, then redeploy. `pingIngress` uses same-origin `/api/visit` on both Vercel and Pages.

## Deploy to Vercel

1. Upload this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Choose **Other** as the framework preset if Vercel does not detect a static site automatically.
4. Leave build command and output directory empty.
5. Deploy.

The included `vercel.json` adds clean URLs, cache rules, and basic security headers.

The service worker caches the core shell and uses the cached homepage for offline document navigation. Individual assets are only cached after a successful request; missing images and other asset requests are not replaced with HTML.

## Update personal information

- Main content, contact details, and social links: `index.html`
- Project cards and details: `assets/js/app.js`, in the `projects` array
- Styling: `assets/css/styles.css`
- CV: replace `assets/docs/Monirul-Hasan-Mithu-CV.pdf` with an updated file using the same name
- Profile and gallery images: `assets/images/`
- Favicon source: `assets/images/favicon.svg`. Regenerate PNGs after edits: install `@resvg/resvg-js` once, then `npm run favicons`.

## Contact form activation

The form sends through FormSubmit to `dev.get.in.touch@gmail.com`. The first test submission may send an activation email. Open that email and confirm the form before public launch.

## Project-data note

Descriptions are intentionally conservative and based on public repository information. Projects without a confirmed public deployment link show a Source button instead of a Live button. Edit the matching project object in `assets/js/app.js` when a new live URL is ready.
