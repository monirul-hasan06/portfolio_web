# Update summary

## Design

- Replaced the underwater single-file layout with an original modern portfolio design.
- Added responsive desktop, tablet, and phone layouts.
- Added a system-aware light/dark theme switch with saved preference.
- Reworked typography, spacing, buttons, cards, navigation, footer, forms, and gallery.
- Optimized the three existing photographs and reused them in a quieter personal section.

## Content

- Expanded the introduction and About section using verified portfolio and public GitHub information.
- Added skill groups for frontend, backend/data, workflow, and programming foundations.
- Added 16 curated projects, including Blink Chat, Metalix, Elevated Library, BUBT Blood Bank, Public Wall, CloudGallery, MSN Bangla Learn, PDF Shop, and Salami Hunters.
- Added project filtering, text search, detail dialogs, live links where publicly confirmed, and source links for every project.
- Added a downloadable one-page PDF CV.

## Social links update

- Added a Social Links navigation item beside Contact on desktop and mobile.
- Added categorized cards for GitHub, LinkedIn, Instagram, Facebook, X, Snapchat, Telegram, WhatsApp, and both Gmail addresses.
- Added responsive layouts, brand-aware card accents, accessible labels, direct `mailto:` actions, and a correctly formatted Bangladesh WhatsApp link.
- Updated hero and footer navigation so visitors can reach the complete social directory quickly.
- Preserved the live manual edits for the CPSC/BUSMS gallery caption, shorter FormSubmit note, and “Thank you.” footer text.
- Corrected the gallery image alternative text to match its visible CPSC/BUSMS caption.
- Bumped the service worker cache so returning visitors receive the updated HTML and CSS after deployment.

## Features and quality

- Added active navigation, responsive mobile menu, scroll reveal, back-to-top button, and copy-email action.
- Added accessible focus states, skip navigation, semantic structure, reduced-motion support, descriptive image text, and keyboard-friendly dialogs.
- Added SEO and social metadata, Open Graph image, favicon, sitemap, robots file, PWA manifest, offline cache, custom 404 page, and Vercel security headers.
- Removed the old invisible visitor-tracking script.
- Kept the project dependency-free so it can deploy as a static site without a build command.

## Notes

- Public Facebook content could not be reliably read without login. The approved Facebook link is included, but no unverified profile details were copied.
- Practice repositories, forks, duplicates, and projects without enough public information were not promoted as featured completed work. The GitHub repository page remains linked for the full archive.

## December 2026 — maintenance pass

### Tooling

- Added `validate-live-urls.mjs`, GitHub Actions `check.yml`, and npm scripts: `check:live`, `check:remote`, `check:all`, `dev`.
- Demoted Public Wall, CloudGallery, and MSN Bangla Learn to **Source** after live URL checks returned 404.

### Motion and UX

- Dialog open/close transitions, project grid enter animations, scroll stagger, hero sequence, ambient glows, and social card entrances.
- CSS motion tokens (`--ease-out`, `--dur-*`, `--stagger-*`), mobile ambient trim, 404 enter animation, `?project=` deep links for sharing a project dialog.
- Service worker cache **v8**.

### Content alignment

- Featured filter limited to **live** headline work (removed featured from offline Public Wall and CloudGallery cards).
- Hero stats: **5** live deployments, **11** source-first builds; About/learning copy refresh.