# Starvius website

A pre-rendered website for the South Yorkshire business technology consultancy. Pages, forms, navigation and service information are available in the initial HTML. Small browser enhancements handle feedback and the example till.

## Run locally

Use Node.js 22.13 or newer.

```sh
npm ci
npm run dev
```

The preview opens at `http://localhost:3000`. It builds the site on startup. After editing a source file, run `npm run build` and reload the page.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run test:browser
```

The browser suite checks every page at six widths and runs axe at mobile and desktop sizes. Contact tests intercept Formspree requests. Set `CHROME_BIN` to use an existing Chromium executable.

## Source

- `src/data/` holds the service catalogue, case studies, contact details and published terms.
- `src/pages/` and `src/ui.mjs` render pages and shared navigation, type treatments and calls to action.
- `src/routes.mjs` defines canonical pages and legacy redirects.
- `public/` contains the supplied Starvius wordmark, original ribbon artwork, screenshots of the two public client homepages, local fonts, CSS and browser JavaScript. Font licences are in `public/fonts/`.

## Production handover

`npm run build` writes the complete static site to `dist/`. It has no production package dependencies. The output includes a sitemap, robots file, per-page social metadata, a 404 page and Apache-compatible rules for clean URLs and permanent redirects. The source repository contains no automatic deployment workflow.

The existing public site was served by Hostinger Horizons. Its editable project and private hosting configuration were absent from the original GitHub repository. For an approved release, stage the **contents of `dist/`**, including `.htaccess`, on a static-capable Hostinger web or cloud web root. A host with different routing needs equivalent redirect and 404 rules. The Node preview also serves the clean paths and legacy redirects for local verification.

The contact form retains the published Formspree action, form subject, email and telephone contacts. The free consultation starts as an enquiry. Check delivery to the intended inbox on staging before pointing the live domain at the new build. Keep a copy of the existing Horizons project and its hostname settings for rollback.

## Release review

The design decisions, browser screenshots, audit results and remaining hosting checks are in [the redesign review](docs/review.md).
