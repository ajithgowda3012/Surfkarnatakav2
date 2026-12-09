# SurfKarnataka — Site Guide

A three-page marketing website for SurfKarnataka, a surf school in Gokarna, Karnataka.
Stack: React (CRA) + Tailwind CSS + framer-motion. No backend or database — all
bookings happen through WhatsApp.

## Editing content (one file)

Almost everything lives in **`frontend/src/site.config.js`**:

| What | Where |
|---|---|
| Business name, address, phone, Instagram, Google links, map embed | `BUSINESS` |
| WhatsApp number + prefilled booking messages | `BUSINESS.whatsappNumber`, `bookingMessage()` |
| Surfing experiences (name, description, price, duration, includes, requirements, times, level) | `EXPERIENCES` |
| Learning journey steps | `LEARNING_JOURNEY` |
| "Why SurfKarnataka" highlights | `HIGHLIGHTS` |
| Gallery photos and categories | `GALLERY`, `GALLERY_CATEGORIES` |
| Verified review excerpts and source link | `FEATURED_GOOGLE_REVIEWS`, `GOOGLE_REVIEWS_URL` |
| Instructor profiles (add real `{ name, bio, experience, photo }`) | `INSTRUCTORS` |

Fields left empty (`null` / `[]`) display an honest "to be confirmed" placeholder on
the Surf Lessons page. Fill them in `site.config.js` when the business confirms details.

## Replacing photos

Photos are URLs in `site.config.js` (`IMAGES`, `EXPERIENCES[].image`, `GALLERY`).
Swap a URL and it updates everywhere the photo is used. Keep images landscape/portrait
as indicated by the `ratio` field in `GALLERY` for a tidy grid.
The Lessons and Contact hero backgrounds and the Home learning-step photos are
self-hosted illustrative WebP assets in `frontend/public/assets/scenes/`. They do
not depict actual SurfKarnataka guests or facilities.

## Environment variables

- `REACT_APP_SITE_URL` — set to the verified production HTTPS origin, with no path. Leave it unset for test and preview builds so they are marked `noindex`.
- `REACT_APP_GA_MEASUREMENT_ID` (optional) — set to your GA4 Measurement ID
  (e.g. `G-XXXXXXX`) in `frontend/.env` to activate optional GA4 analytics.
  The site no longer loads the Emergent builder script or its PostHog recorder.

## Running

From `frontend/`, use the Node version in `.nvmrc` and the package
manager pinned in `package.json`:

```sh
npm ci --ignore-scripts
npm start
npm run build
```

The dev server uses port 3000. Deploy `frontend/build`; the backend service is unused.
The build creates direct HTML pages for Home, Lessons and Contact, plus a custom
`404.html` and `_redirects` for old paths. Configure equivalent permanent
redirects on hosts that do not honor that file. Do not use a catch-all 200 rewrite:
unknown URLs must return HTTP 404. Test those responses on the target host.

## SEO

- Edit route titles, descriptions, and no-JavaScript summaries in
  `frontend/src/seo-pages.json`. If lesson prices change, update the Lessons
  summary as well as the offers in `site.config.js`.
- Builds with `REACT_APP_SITE_URL` generate canonical URLs, social previews and
  `sitemap.xml`. Verify that the live pages and social image return HTTP 200.
- Structured business data lives in `frontend/public/index.html`. Keep the
  site’s contact details and map pin consistent with Google Business Profile.
- Check production robots rules and network access for Googlebot and
  OAI-SearchBot. This helps discovery, but does not guarantee indexing or AI citations.

## Google Search Console (after deploying with a custom domain)

1. Add the domain as a property in Google Search Console.
2. Verify ownership (DNS record or HTML tag method).
3. Build with the production origin and submit the generated
   `https://yourdomain.com/sitemap.xml` in Search Console.
4. Use "URL Inspection" to request indexing of the homepage and each page.
