# Vinayak Dental Care

Static dental clinic website for Bhiwani, Haryana. Serve **dist/** as the domain root, with directory index support and HTTPS. The included pages are already generated. Node.js 22+ is enough for maintenance. No application dependencies or database are required.

## Local development

- Run `node build.mjs` after editing page templates in `build.mjs` or clinic and treatment information in `content.mjs`.
- Styles, interactions, images and self-hosted fonts live directly under `dist/`. Do not clear this directory before generating pages.
- Run `node --check dist/app.js && node test.mjs` to check script syntax, sitemap coverage, unique titles and descriptions, links, images and structured data.
- Serve from the repository root with `python3 -m http.server 3000 --directory dist` and navigate to http://localhost:3000/.

## Before launch

1. Confirm the clinic's Google Business Profile. The map uses the clinic website's existing Google Maps query. Replace the search links in `content.mjs` and map embed in `build.mjs` with the specific listing when confirmed.
2. To refresh both portraits, use ImageMagick 6 and run `node portraits.mjs /path/to/rahul.png /path/to/himani.png` followed by `node build.mjs`. Use 4:5 originals at least 768 px wide and keep the originals outside the repository. Only the optimised WebP sizes go in `dist/assets/`. The campaign images and gallery are AI illustrations. Replace gallery images and captions together before describing them as clinic photos. Keep patient consent records outside the website and repository.
3. Check the care guides with the clinical team and confirm that the published phone number accepts WhatsApp requests. The form opens WhatsApp with a draft for the visitor to send. No appointment is recorded here. Bookings require staff confirmation.
4. The review excerpts were transcribed from https://vinayakdentalcare.com/reviews/. No star rating or review schema is asserted.
5. The canonical origin is https://vinayakdentalcare.com. Preserve existing paths, redirect the previous /blog-2/ to /blog/ in production, and enable HTTPS redirects at the host. After domain verification, submit /sitemap.xml to Search Console. Set `clinic.searchConsole` to a Google verification value if using HTML tag verification. Set `clinic.ga4` only after analytics consent, privacy and healthcare data handling have been reviewed. Both integrations are inactive by default. Keep secrets out of public files. Rebuild after edits.

DM Sans and Source Serif 4 are bundled under the SIL Open Font License. License texts are in `dist/assets/`.

## Clinic gallery

Run `node prepare-gallery.mjs examination.jpg dentists.jpg certificates.jpg consultation.jpg treatment.jpg reception.jpg` with paths to the six approved originals in that order. This uses ImageMagick and strips embedded metadata. Keep originals outside the repository. Run `node build.mjs && node test.mjs` afterwards.

Only the Gallery page references the lazy WebP thumbnails. Its viewer requests one larger image when a visitor selects a photo. The illustrations are a separate collection below the clinic photos.
