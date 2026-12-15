# DataCare Smart Solutions website

One-page React site for DataCare Smart Solutions: RFID tags, printers, scanners and readers, the mobile application and its integration with the DataCare Softech ERP.

## Run it

```bash
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # production build in dist/, prerendered to static HTML
npm run preview   # serve the production build
```

Upload the contents of `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, cPanel, S3).

## Things to fill in

All company details live in one file: [src/config.js](src/config.js).

- `phone` and `whatsapp`: once set, the Call and WhatsApp buttons switch on everywhere (mobile bar, contact section).
- `hours`: working hours shown in the contact section.
- `formEndpoint`: a form service URL (Formspree, Web3Forms, your own API) that accepts a JSON POST. While empty, the enquiry form opens the visitor's email app with the enquiry filled in.

The site is written for the jewellery trade only for now; other industries will be added later. Page text, products, jewellery use cases, process steps, the "why DataCare" points, the tag selection guide and the support cards are in [src/data.js](src/data.js); stage headlines are in [src/journey/Journey.jsx](src/journey/Journey.jsx).

## How the page is built

The site is one continuous scroll journey, in the manner of organimo.com: a fixed photographic backdrop behind the page changes as you scroll, and each stage's copy fades in, holds, and fades out.

- **Scene** ([src/journey/Scene.jsx](src/journey/Scene.jsx)): one photograph per stage, listed in `LAYERS`, crossfaded and slowly travelling as the journey position `j` moves. Each layer carries a wash (`dark`, `deep` or `light`) that sets the mood and the text colour of its stage. Only layers near the current stage hold a decoded image.
- **Journey engine** ([src/journey/useJourney.js](src/journey/useJourney.js)): on every scroll it writes `--p` (0 to 1 through the stage) and `--vis` (how visible the overlay is) on each `.stage`, sets `data-stage` and `data-theme` on `<html>`, and eases `j` for the scene. Pinned stages (`stage-pin`) keep their copy sticky for 165vh; flow stages (products, use cases, tag guide, process, about, enquiry) scroll normally.
- **Stages** ([src/journey/Journey.jsx](src/journey/Journey.jsx)), in order: intro, the tag, the count (a meter that fills with scroll), the bill (an invoice that fills itself), the software (the handheld app), why showrooms switch (stats and a badge ticker), products, use cases as a bubble accordion ([src/journey/Bubbles.jsx](src/journey/Bubbles.jsx)), tag guide, process, about with support, enquiry form, footer. Headings use `Mark`: letters between underscores (`p_i_ece`) take the light italic accent.
- **Header** ([src/components/Header.jsx](src/components/Header.jsx)): links left, logo centre, quote button right; colours follow `html[data-theme]`; hides on scroll down.
- **Preloader** ([src/components/Preloader.jsx](src/components/Preloader.jsx)): a drawing-sheet overlay with a percent counter; the logo mark flies to the navbar and the sheet lifts. The intro's entrance waits for it. Skipped with reduced motion and with JavaScript off.
- On phones the count, bill and software stages are not pinned; their visuals play once when scrolled into view. Everything respects `prefers-reduced-motion`.
- Photos live in `public/assets/`; swap them in `LAYERS`, `PRODUCTS`, `INDUSTRIES` and `TAG_GUIDE`.

## SEO

- Title, description, Open Graph and Twitter tags, canonical URL: [index.html](index.html)
- Structured data (LocalBusiness, WebSite): [src/App.jsx](src/App.jsx)
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, favicon and social image: [public/](public/)
- The build prerenders the page to static HTML, so search engines and link previews get the full content without JavaScript.

## Layout check

`node scripts/check-layout.mjs <output-folder>` (with `npm run preview` running) loads the site in headless Chrome at phone, tablet and desktop widths, reports any horizontal overflow or console errors, and saves full-page screenshots. Needs Google Chrome installed.
