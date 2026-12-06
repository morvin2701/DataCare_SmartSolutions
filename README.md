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

## Animation

- The hero is a CSS 3D scene ([src/components/Hero.jsx](src/components/Hero.jsx)): it tilts with the pointer and parallaxes with scroll via CSS variables set in `useHeroMotion`; no animation library is used.
- Sections fade and lift into view with `Reveal` ([src/components/Reveal.jsx](src/components/Reveal.jsx)); counters, the range bars and the process line animate when scrolled into view.
- Product cards tilt in 3D on hover (`useTilt` in [src/hooks.js](src/hooks.js)); a scroll progress bar sits at the top of the page.
- Everything respects `prefers-reduced-motion`. Product illustrations are drawn in code (`ProductArt` in [src/components/Icons.jsx](src/components/Icons.jsx)); replace them with photos when you have them.

## SEO

- Title, description, Open Graph and Twitter tags, canonical URL: [index.html](index.html)
- Structured data (LocalBusiness, WebSite): [src/App.jsx](src/App.jsx)
- The FAQ section is kept in the code but not shown. To bring it back, render `<Faq />` after `<About />` in [src/App.jsx](src/App.jsx) and add `{ id: 'faq', label: 'FAQ' }` to `NAV` in [src/data.js](src/data.js).
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, favicon and social image: [public/](public/)
- The build prerenders the page to static HTML, so search engines and link previews get the full content without JavaScript.

## Layout check

`node scripts/check-layout.mjs <output-folder>` (with `npm run preview` running) loads the site in headless Chrome at phone, tablet and desktop widths, reports any horizontal overflow or console errors, and saves full-page screenshots. Needs Google Chrome installed.
