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

The site is one continuous scroll-driven 3D experience: a WebGL showroom sits fixed behind the page, a camera rig moves through it as you scroll, and every section's copy stays real HTML on top of it.

- **Scene** ([src/scene/](src/scene/)): `SceneCanvas.jsx` mounts a React Three Fiber canvas (lazy-loaded so the hero paints first, DPR capped at 2 on desktop and 1.5 on phones, paused while the tab is hidden). `Showroom.jsx` builds the room from primitives: the counter and velvet tray with a 6 × 4 grid of gold pieces (one slot empty), the tagging desk with printer and label roll, the billing counter with reader pad and screen, the handheld reader, the phone, the vault shelf, a plinth for the four products, six use-case markers, the tag rail, the four process stations and the glass case. Each object is its own component so a `.glb` from `public/models/` can replace it later. `Rig.jsx` holds one camera keyframe per section and interpolates them by scroll, pulling back on narrow screens. `Atmosphere.jsx` blends the background and fog between navy and pale for light sections and dims the room at the end.
- **Journey engine** ([src/journey/useJourney.js](src/journey/useJourney.js)): on every scroll it writes `--p` (sticky progress), `--a` (animation progress) and `--vis` on each `.stage`, measures where each `.sr` item sits in its section (`--f`) so cards, rows, bubbles and form fields reveal exactly as they reach the viewport and un-reveal on the way up, and feeds the shared store ([src/scene/store.js](src/scene/store.js)) that the scene reads inside `useFrame`. Nothing runs on a timer: counters, tabs, bars and the 3D chapters all follow the scroll and reverse.
- **Stages** ([src/journey/Journey.jsx](src/journey/Journey.jsx)), in order: intro, the tag (a tag swings in on a thread, then tags pop onto every piece), the count (the reader sweeps the tray with a beam, tags turn green, the card counts to 48), the bill (one ring arcs to the pad, the invoice fills and totals count up), the software (the app tabs follow the scroll; the empty slot pulses red on Missing, a beam points to a piece on Find), why (top-down view, stats count up), products (the four products rise onto the plinth as the cards reveal; hovering a card spotlights its product and tilts the card), use cases as bubbles that light as the camera glides past ([src/journey/Bubbles.jsx](src/journey/Bubbles.jsx)), tag guide (each tag slides forward on the rail as its row fades in and its range bar draws), process (a gold line joins four stations), about (a glass case closes over the tray), enquiry (the camera pulls back and the form fields fade up in order). Headings use `Mark`: words between underscores (`_one supplier._`) are gold.
- **Readability**: products, use cases, tag guide, process, about and enquiry sit on frosted panels (`.frost`); pinned copy has its own frosted pane.
- **Global motion**: Lenis inertial scroll ([src/journey/useSmoothScroll.js](src/journey/useSmoothScroll.js)), a thin gold progress bar and a chapter counter (`Hud` in Journey.jsx), the header hides on scroll down and returns on up ([src/components/Header.jsx](src/components/Header.jsx)), buttons lean toward the cursor and slide their arrow on hover.
- **Loader** ([src/components/Preloader.jsx](src/components/Preloader.jsx)): a short navy fade that waits only for the scene's first frame, 1.5 s at most.
- **Fallbacks**: without WebGL or with `prefers-reduced-motion`, `html.no-3d` is set: plain dark/light section backgrounds, everything visible, normal scrolling. On phones the count, bill and software stages are not pinned, fewer dust particles are drawn and the camera keeps the subject in the upper half.
- Product, use-case and tag-guide photos live in `public/assets/`; swap them in `PRODUCTS`, `INDUSTRIES` and `TAG_GUIDE` in `src/data.js`.

## SEO

- Title, description, Open Graph and Twitter tags, canonical URL: [index.html](index.html)
- Structured data (LocalBusiness, WebSite): [src/App.jsx](src/App.jsx)
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, favicon and social image: [public/](public/)
- The build prerenders the page to static HTML, so search engines and link previews get the full content without JavaScript.

## Layout check

`node scripts/check-layout.mjs <output-folder>` (with `npm run preview` running) loads the site in headless Chrome at phone, tablet and desktop widths, reports any horizontal overflow or console errors, and saves full-page screenshots. Needs Google Chrome installed.
