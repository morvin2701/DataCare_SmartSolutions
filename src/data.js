import { SITE } from './config.js'

/* The site currently speaks to the jewellery trade. Other industries will be
   added later as separate solution pages. */

export const NAV = [
  { id: 'products', label: 'Products' },
  { id: 'software', label: 'Software' },
  { id: 'solutions', label: 'Use cases' },
  { id: 'tags', label: 'Tag guide' },
  { id: 'support', label: 'Support' },
  { id: 'about', label: 'About' },
]

/* The ribbon that runs along the bottom of the page: label, then value. */
export const RIBBON = [
  ['Tags', 'Loop and butterfly labels printed with design, weight and purity'],
  ['Counting', 'A full tray in seconds, the whole showroom in minutes'],
  ['Software', `Counting application synced live with ${SITE.erpName} ERP`],
  ['Billing', 'Place the piece on the counter and the bill fills itself'],
  ['Support', 'Installed, trained and maintained from Ahmedabad'],
]

/* Everything a visitor can add to their enquiry. */
export const QUOTE_ITEMS = [
  { id: 'reader', label: 'RFID reader gun' },
  { id: 'hardtag', label: 'Reusable hard tags' },
  { id: 'softtag', label: 'Soft tags' },
  { id: 'printer', label: 'Tag printer' },
  { id: 'app', label: 'Mobile application' },
]

/* The four products DataCare Smart Solutions supplies for jewellery. */
export const PRODUCTS = [
  {
    id: 'reader',
    art: 'handheld',
    img: '/assets/reader-gun.jpg',
    tag: 'Reader gun',
    title: 'RFID reader gun',
    text: 'A handheld UHF reader gun that sweeps a full tray in seconds and finds a single piece anywhere on the floor.',
    facts: ['Counts a whole tray without touching a piece', 'Runs our jewellery counting app'],
  },
  {
    id: 'hardtag',
    art: 'tag',
    img: '/assets/tags.jpg',
    tag: 'Hard tag',
    title: 'Reusable hard tag',
    text: 'A rugged, reusable UHF tag for bulk packets, karigar job-work and vault bags. Tied on, read at long range, and reassigned on return.',
    facts: ['Reused across thousands of reads', 'Long read range for packets and bags'],
  },
  {
    id: 'softtag',
    art: 'tag',
    img: '/assets/softtag.jpg',
    tag: 'Soft tag',
    title: 'Soft tag',
    text: 'Small printed loop and butterfly labels for rings, chains, bangles and earrings, carrying design, weight and purity.',
    facts: ['Loop, butterfly and box formats', 'Printed with item details, removed at billing'],
  },
  {
    id: 'printer',
    art: 'printer',
    img: '/assets/printer.jpg',
    tag: 'Printer',
    title: 'Tag printer',
    text: 'A desktop printer that prints and encodes each jewellery tag in one pass at the tagging desk.',
    facts: ['Prints and encodes in one pass', 'Fine text and barcodes on small labels'],
  },
]

export const INDUSTRIES = [
  {
    icon: 'clipboard',
    img: '/assets/showroom.jpg',
    where: 'Showroom floor',
    title: 'Showroom stock count',
    text: 'Count the whole floor in minutes, daily, without closing the shop or handling a piece.',
  },
  {
    icon: 'ring',
    img: '/assets/store-display.jpg',
    where: 'Every tray, twice a day',
    title: 'Opening and closing tally',
    text: 'Sweep every tray at open and close so a missing piece is caught the same day.',
  },
  {
    icon: 'search',
    img: '/assets/rings-white.jpg',
    where: 'Back office',
    title: 'Missing-piece analysis',
    text: 'See which pieces are missing, from which tray, since when, and who checked last.',
  },
  {
    icon: 'target',
    img: '/assets/checkout.jpg',
    where: 'Billing counter',
    title: 'Faster billing',
    text: 'Place the piece on the counter and the bill fills itself from the tag.',
  },
  {
    icon: 'boxes',
    img: '/assets/giftbox.jpg',
    where: 'Vault and karigar',
    title: 'Vault and job-work',
    text: 'Track packets sent to karigars and bulk stock in the vault by weight and count.',
  },
  {
    icon: 'users',
    img: '/assets/bangles.jpg',
    where: 'Head office',
    title: 'Multi-branch audit',
    text: 'Several staff scan at once and results merge into one audit across branches.',
  },
]

export const STEPS = [
  {
    icon: 'search',
    title: 'Showroom survey',
    text: 'We visit, tag a few of your own pieces and test reads on your trays and counters.',
    out: 'Read-test results on your stock',
  },
  {
    icon: 'clipboard',
    title: 'Tag and hardware selection',
    text: 'We choose the label type for each category of jewellery and shortlist printers and readers.',
    out: 'Tag plan and itemised quotation',
  },
  {
    icon: 'wrench',
    title: 'Installation and integration',
    text: `We set up the tagging desk, counter readers and the mobile application, connected to ${SITE.erpName}.`,
    out: 'Working system, live with your ERP',
  },
  {
    icon: 'users',
    title: 'Training and support',
    text: 'Your staff are trained on tagging, counting and billing. Annual maintenance is available.',
    out: 'Trained staff and an AMC option',
  },
]

export const COMPARE = [
  {
    without: 'Counting 5,000 pieces takes a full day and stops sales',
    with: 'A full tray is counted in seconds and the showroom in minutes',
    gain: 'Minutes, not a day',
  },
  {
    without: 'A missing ring is noticed days later, with no trail',
    with: 'The opening and closing tally flags a missing piece the same day',
    gain: 'Same-day alert',
  },
  {
    without: 'Staff handle every piece to check it',
    with: 'Pieces stay in the tray while the reader does the work',
    gain: 'No handling',
  },
]

export const PILLARS = [
  {
    icon: 'printer',
    title: 'Hardware',
    text: 'RFID reader guns, tag printers and the accessories that keep a jewellery counter running.',
  },
  {
    icon: 'ring',
    title: 'Jewellery tags',
    text: 'Soft printed labels and reusable hard tags for rings, chains, bangles, sets and bulk packets.',
  },
  {
    icon: 'laptop',
    title: 'Software and integration',
    text: `A counting and billing application for your staff, connected to the ${SITE.erpName} jewellery ERP.`,
  },
]

export const STATS_BAND = [
  { n: 4, suffix: '', label: 'hardware categories, one supplier' },
  { n: 6, suffix: '', label: 'jewellery use cases, one system' },
  { n: 1, suffix: '', label: 'enquiry, with your products already listed' },
  { n: 48, suffix: ' h', label: 'typical reply with a quotation' },
]

export const WHY = [
  {
    icon: 'target',
    title: 'Tested on your own pieces first',
    text: 'At the survey we tag a few of your rings, chains and bangles and sweep your own trays, so you see the count before you buy.',
  },
  {
    icon: 'boxes',
    title: 'One supplier, one project',
    text: 'Tags, printers, readers, the mobile application and ERP integration come from one place, so nothing falls between vendors.',
  },
  {
    icon: 'clipboard',
    title: 'Our own counting application',
    text: 'Built for jewellery: tray counts, missing analysis, find-a-piece and group audit. We change it when your process changes.',
  },
  {
    icon: 'code',
    title: `Native ${SITE.erpName} integration`,
    text: 'Pieces are tagged at purchase entry, counted against stock and billed from the tag. No CSV exports, no retyping.',
  },
  {
    icon: 'pin',
    title: 'Local, in Ahmedabad',
    text: 'Showroom visits, installation and on-site training across Gujarat, with support from a team you can reach the same day.',
  },
  {
    icon: 'shield',
    title: 'Supported after go-live',
    text: 'Annual maintenance contracts, label rolls, spares and refresher training keep the system running for years.',
  },
]

export const TAG_GUIDE = [
  {
    kind: 'loop',
    img: '/assets/rings-white.jpg',
    family: 'Soft',
    band: 'UHF',
    name: 'Loop label',
    best: ['Rings', 'Earrings', 'Pendants', 'Small pieces'],
    range: '1 to 2 m',
    note: 'A thin printed loop through the piece. Printed with design, weight and purity.',
  },
  {
    kind: 'butterfly',
    img: '/assets/necklace.jpg',
    family: 'Soft',
    band: 'UHF',
    name: 'Butterfly label',
    best: ['Chains', 'Necklaces', 'Bangles', 'Bracelets'],
    range: '1 to 2 m',
    note: 'Folds around the piece and holds its print face. The everyday jewellery label.',
  },
  {
    kind: 'flat',
    img: '/assets/giftbox.jpg',
    family: 'Soft',
    band: 'UHF',
    name: 'Box and tray tag',
    best: ['Sets', 'Gift boxes', 'Display trays'],
    range: '2 to 3 m',
    note: 'A flat label on the box or tray, counted along with the pieces inside.',
  },
  {
    kind: 'metal',
    img: '/assets/bangles.jpg',
    family: 'Hard',
    band: 'UHF',
    name: 'On-metal mini tag',
    best: ['Heavy bangles', 'Watches', 'Silver articles'],
    range: 'Up to 1 m',
    note: 'Reads reliably when the tag sits flat against a metal surface.',
  },
  {
    kind: 'hard',
    img: '/assets/tags.jpg',
    family: 'Hard',
    band: 'UHF',
    name: 'Hard tag',
    best: ['Bulk packets', 'Karigar job-work', 'Vault bags'],
    range: 'Up to 5 m',
    note: 'Rugged and reusable. Tied to the packet and reassigned on return.',
  },
  {
    kind: 'nfc',
    img: '/assets/hero-rings.jpg',
    family: 'Soft',
    band: 'HF',
    name: 'HF and NFC tag',
    best: ['Certificates', 'Tap-to-verify labels'],
    range: 'A few cm',
    note: '13.56 MHz, read by any phone. Lets a customer verify a piece by tapping.',
  },
]

export const SUPPORT = [
  {
    icon: 'shield',
    title: 'Annual maintenance contracts',
    text: 'Scheduled checks of readers, antennas and printers, priority response and discounted spares.',
  },
  {
    icon: 'wrench',
    title: 'Repairs and spares',
    text: 'Printheads, platen rollers, batteries, antennas and cables, repaired or replaced from stock.',
  },
  {
    icon: 'roll',
    title: 'Label rolls and ribbons',
    text: 'Loop and butterfly label rolls and resin ribbons, supplied on a schedule so tagging never stops.',
  },
  {
    icon: 'users',
    title: 'Staff training',
    text: 'On-site training for tagging, counting and billing, with refresher sessions for new staff.',
  },
  {
    icon: 'headset',
    title: 'Remote support',
    text: 'Application and integration issues resolved remotely, with a visit when hardware needs attention.',
  },
  {
    icon: 'file',
    title: 'Datasheets and manuals',
    text: 'Manufacturer datasheets, drivers and user manuals for every product we supply, sent on request.',
  },
]

export const FAQS = [
  {
    q: 'Will the tag spoil the look of the jewellery?',
    a: 'No. Jewellery labels are small loop or butterfly tags, the same size as the price tags most showrooms already use, and they come off at billing. The RFID inlay sits inside the label; there is nothing extra on the piece.',
  },
  {
    q: 'Can we print our own labels with weight, purity and design number?',
    a: `Yes. The RFID printer prints the label and encodes the tag in one pass at your tagging desk. Item details come from ${SITE.erpName}, so the label and the stock record always match.`,
  },
  {
    q: 'Can it count a full tray with pieces close together?',
    a: 'Yes. UHF readers read many tags at once without line of sight, so a tray of rings or a showcase of chains is counted in one sweep. Heavy metal pieces and dense trays are checked at the survey so the right tag is chosen.',
  },
  {
    q: 'What happens when a piece is missing?',
    a: 'The opening and closing tally compares every tray to stock. A missing piece is flagged the same day with its tray, the last time it was seen and who counted, so you know where to look instead of reviewing hours of CCTV.',
  },
  {
    q: 'Does it work with our billing and stock software?',
    a: `Our application and readers are built to work with ${SITE.erpName}, our own jewellery ERP, so tagging, counting and billing are recorded without retyping. If you run other software, tell us at the survey and we will advise on what is possible.`,
  },
  {
    q: 'Do you install the system and train our staff?',
    a: 'Yes. We set up the tagging desk, counter readers and the application, and train your staff on site. Annual maintenance contracts are available after installation.',
  },
  {
    q: 'Can several branches be counted together?',
    a: 'Yes. Several staff can scan at once and the results merge into one audit, with branch-wise found, missing and extra pieces in one view.',
  },
]
