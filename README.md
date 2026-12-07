# First Class Pressure Washing & Services LLC — Website Guide

All editable business facts, placeholders, verification flags, services, towns, gallery pairs, reviews, FAQs, and blog drafts live in a single file: **`/content/site.json`**.

---

## 1. Complete Placeholder Checklist (`/content/site.json`)

Update every placeholder below before launch. Conditional items collapse automatically until their `"verified"` or `"confirmed"` flag is set to `true`.

### Business & Contact (`business`)
- `siteUrl`: Your production domain (also update `public/sitemap.xml` and `public/robots.txt`)
- `logoSvgPath`: Path to your SVG logo (e.g. `/images/logo.svg`). Until added, the header displays the `FIRST CLASS` wordmark with the yellow Clean Line slash.
- `phoneDisplay` & `phoneHref`: Formatted phone number and `tel:+1...` link
- `smsOffered`, `smsDisplay`, `smsHref`: Toggle SMS support and update `sms:+1...` link
- `leadEmail` & `webhookUrl`: Email address for lead notifications and optional form POST webhook URL (e.g. Formspree, Make, Zapier, or CRM webhook)
- `city`, `state`, `cityRegion`: Primary city/state and surrounding service area wording
- `streetAddress` & `hasPublicAddress`: Keep `hasPublicAddress: false` for a service-area business
- `hours`: Business hours
- `responseTime`, `replyMethod`, `schedulingWindow`: Quote response timeframe and typical scheduling window
- `noHomeNeededConfirmed`, `noSurpriseFeesConfirmed`, `freeEstimatesConfirmed`: Set to `true` only if confirmed
- `acceptedZips`: Array of 5-digit ZIP codes served (e.g. `["12345", "12346"]`). Out-of-area ZIPs still submit without blocking and show a check-coverage note on `/thank-you/`.
- `mapImagePath` / `mapEmbedUrl`: Static 16:9 coverage map image path (recommended) or optional click-to-load embed URL

### Verification & Trust Flags (`verification`)
- `googleRating`: `{ verified, rating, count, date }`
- `insured`: `{ verified, label, coverageDetail, proofPdfUrl }`
- `licensed`: `{ verified, requiredInState, licenseNumber }`
- `yearsInBusiness`: `{ verified, years }`
- `satisfactionGuarantee`: `{ verified, wording }`
- `methodsConfirmed` & `methodsNote`: Confirm cleaning methods and any detergent claims
- `galleryPermissionConfirmed`: Set `true` once customer photo permissions are confirmed
- `fenceAfternoonConfirmed`: Set `true` only if fence cleaning routinely finishes in an afternoon

### Owner & Equipment (`owner`)
- `verified`: Set `true` once owner profile is ready (when `false`, Home collapses to a short About teaser)
- `firstName`, `yearStarted`, `hometown`, `detail`, `story`, `equipmentNote`
- `ownerPhoto`: 4:5 portrait image path
- `truckPhoto`: 16:9 truck/rig image path

### Social Links (`social`)
- `facebook`: Your Facebook Page URL (primary social link)
- `instagram`, `googleBusinessProfile`, `youtube`, `nextdoor`, `tiktok`: Add URLs to enable icons automatically
- `googleReviewUrl`: Direct Google review link (used on Home, Reviews, and Footer)

---

## 2. Owner Photo Shot List

Never use stock photos of other people or other companies' work. Shoot your own jobs:
- **Hero pair**: 4:3 before/after of your best driveway, deck, or house wash (optimize to `<= 150KB`, WebP/AVIF with JPEG fallback).
- **Gallery pairs**: 12–18 pairs at 4:3 (`<= 80KB` each), grouped by surface (`driveway`, `house`, `deck`, `fence`, `roof`, `commercial`).
- **Owner/crew photo**: 4:5 portrait in natural light.
- **Truck/equipment photo**: 16:9 landscape shot.
- **Shooting rules**:
  1. Same spot, same angle, same distance, and same light for Before and After.
  2. Landscape orientation (`4:3`) for all before/after pairs.
  3. Shoot dry-to-dry when possible so concrete looks clean, not just wet.
  4. Include a recognizable house/curb detail, but remove or blur house numbers, license plates, and faces without written consent.
  5. Save descriptive filenames (e.g. `driveway-before-after-town.webp`) inside `public/images/jobs/`.

---

## 3. Content-Editing Guide (`/content/site.json`)

- **Add or edit a service**: Add or edit an object inside `"services": []`. Each item generates `/services/<slug>/`, adds a chip to quote forms, updates the price table, and updates the method table.
- **Add or edit a town / service area**: Add or edit an object inside `"areas": []`. Write 120–200 words of unique local copy in `localCopy` (do not copy-paste across towns with only the town name swapped) and add its URL to `public/sitemap.xml`.
- **Add a verified review**: Append an object to `"reviews": []` with `{ id, reviewer, platform, date, rating, text, sourceUrl, serviceCategory, areaSlug }`. Use first name + last initial only (e.g. `"Jason M."`) and always include the real `sourceUrl`.
- **Add a gallery before/after pair**: Add an object to `"gallery.items": []` with `{ id, surface, category, town, note, beforeImage, afterImage }`. Use town or neighborhood only—never a street address.

---

## 4. Google Business Profile (GBP) Checklist

1. **Primary category**: `Pressure washing service`
2. **Service areas**: Add every town listed in `/content/site.json` (`areas`), matching exact spelling (NAP consistency). Do not display a home street address if customers do not visit your location.
3. **Services & prices**: Add all 6 services (`Driveway cleaning`, `House washing`, `Deck and patio cleaning`, `Fence cleaning`, `Roof soft washing`, `Commercial pressure washing`) with starting prices matching your Price Guide.
4. **Website link**: Point your GBP appointment/quote link directly to `/quote/` (e.g. `https://yourdomain.com/quote/`).
5. **Weekly photos**: Upload 2–4 real before/after photos each week with town names in the caption.
6. **Review-request process**: After finishing each job and walking the customer around, text them your `googleReviewUrl` the same day. Aim for **5+ new reviews per month**.

---

## 5. Analytics & Conversion Tracking Notes

All tracking pushes to `window.dataLayer` (GA4/GTM ready) **only on interaction**—never on page load (except `quote_submit` when landing on `/thank-you/` with form params):
- **Primary conversions to mark in GA4**: `quote_submit`, `call_click`
- **Other tracked events**: `text_click`, `quote_start`, `gallery_open`, `slider_interact`, `social_click` (with `network`), `review_click`, `scroll_depth` (`50` / `90`).
- Event parameters included: `page_path`, `cta_location`, `device`, and `service` when known.
