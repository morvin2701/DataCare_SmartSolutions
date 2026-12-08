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

The site is written for the jewellery trade only for now; other industries will be added later. Page text, products, jewellery use cases, process steps, the "why DataCare" points, the tag selection guide, the support/AMC cards and FAQ answers are in [src/data.js](src/data.js).

## Animation and layout

- **Preloader** ([src/components/Preloader.jsx](src/components/Preloader.jsx)): a drawing-sheet overlay with a percent counter, a line drawing of the counter and the breathing logo mark. It stays at least 2.4 s and at most 5 s, then the mark flies to the navbar logo and the sheet lifts. `index.html` adds `html.is-loading` before first paint; the hero's entrance and the reader sweep wait for the `dc:ready` event (`whenReady` in [src/hooks.js](src/hooks.js)). Skipped with reduced motion and with JavaScript off.
- **Floating navbar** ([src/components/Header.jsx](src/components/Header.jsx)): a glass pill with a sliding active marker, a pointer spotlight, a scroll progress line along the bottom edge, and hide-on-scroll-down.
- **Wave ribbon** ([src/components/Ribbon.jsx](src/components/Ribbon.jsx)): five short lines about the system run along a sine wave; fixed to the bottom on desktop, in flow under the hero on smaller screens. Text comes from `RIBBON` in [src/data.js](src/data.js).
- **Hero** ([src/components/Hero.jsx](src/components/Hero.jsx)): a CSS 3D scene that builds itself on load (counter, trays, pieces, reader), tilts with the pointer, and on scroll zooms slightly while the copy, panel and live card move at different speeds.
- **Use-case arc** ([src/components/CardArc.jsx](src/components/CardArc.jsx)): the six use cases sit on a curved ring that drifts on its own, pauses under the cursor and can be dragged or flicked. A curved text ribbon runs underneath.
- **Motion layer** ([src/motion.js](src/motion.js) and `Words` in [src/components/Reveal.jsx](src/components/Reveal.jsx)): headings reveal word by word with a blue-to-gold tail, every section opens from a rounded inset as it enters, cards tip into view, and buttons fill from the pointer, lean towards it and throw gold sparks on click.
- **Mobile rule**: below 768px every card grid (products, flow, process steps, why, support, pillars) becomes a horizontal swipe row with snap points.
- Everything respects `prefers-reduced-motion`. Product illustrations are drawn in code (`ProductArt` in [src/components/Icons.jsx](src/components/Icons.jsx)); replace them with photos when you have them.

## SEO

- Title, description, Open Graph and Twitter tags, canonical URL: [index.html](index.html)
- Structured data (LocalBusiness, WebSite): [src/App.jsx](src/App.jsx)
- The FAQ section is kept in the code but not shown. To bring it back, render `<Faq />` after `<About />` in [src/App.jsx](src/App.jsx) and add `{ id: 'faq', label: 'FAQ' }` to `NAV` in [src/data.js](src/data.js).
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, favicon and social image: [public/](public/)
- The build prerenders the page to static HTML, so search engines and link previews get the full content without JavaScript.

## Layout check

`node scripts/check-layout.mjs <output-folder>` (with `npm run preview` running) loads the site in headless Chrome at phone, tablet and desktop widths, reports any horizontal overflow or console errors, and saves full-page screenshots. Needs Google Chrome installed.
