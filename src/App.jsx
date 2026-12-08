import { Preloader } from './components/Preloader.jsx'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { About, Process, Products, Software, Solutions } from './components/Sections.jsx'
import { StatsBand, Support, TagGuide, Why } from './components/More.jsx'
import { Ribbon } from './components/Ribbon.jsx'
import { Contact } from './components/Contact.jsx'
import { Footer } from './components/Footer.jsx'
import { Toast } from './components/Toast.jsx'
import { QuoteProvider } from './quote.jsx'
import { useScrollProgress } from './hooks.js'
import { useMotionLayer } from './motion.js'
import { SITE } from './config.js'

/* Structured data for Google: the business and its site. */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE.url}/#business`,
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      image: `${SITE.url}/og-image.svg`,
      logo: `${SITE.url}/favicon.svg`,
      description:
        'Supplier of RFID tags, label printers and readers for jewellery showrooms and manufacturers, with a counting application and integration into the DataCare Softech jewellery ERP. Ahmedabad, Gujarat.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.address.street,
        addressLocality: SITE.address.city,
        addressRegion: SITE.address.region,
        postalCode: SITE.address.postalCode,
        addressCountry: SITE.address.country,
      },
      areaServed: ['Ahmedabad', 'Gujarat', 'India'],
      knowsAbout: ['RFID for jewellery', 'Jewellery inventory counting', 'UHF RFID'],
      ...(SITE.phone ? { telephone: SITE.phone } : {}),
      makesOffer: [
        'Jewellery RFID tags and labels',
        'RFID label printers',
        'RFID handheld readers',
        'RFID counter and tray readers',
        'Jewellery RFID counting application',
        'Jewellery ERP RFID integration',
        'RFID annual maintenance contracts',
      ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Product', name } })),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { '@id': `${SITE.url}/#business` },
      inLanguage: 'en-IN',
    },
  ],
}

export default function App() {
  useScrollProgress()
  useMotionLayer()
  return (
    <QuoteProvider>
      <Preloader />
      <a href="#products" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Ribbon />
        <Products />
        <StatsBand />
        <Software />
        <Solutions />
        <Why />
        <TagGuide />
        <Process />
        <Support />
        <About />
        <Contact />
      </main>
      <Footer />
      <Toast />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </QuoteProvider>
  )
}
