import { Logo } from './Icons.jsx'
import { SITE } from '../config.js'

const COLS = [
  {
    title: 'Products',
    links: [
      ['Jewellery RFID tags', '#products'],
      ['RFID label printers', '#products'],
      ['Handheld readers', '#products'],
      ['Counter and tray readers', '#products'],
    ],
  },
  {
    title: 'Software',
    links: [
      ['Mobile application', '#software'],
      [`${SITE.erpName} ERP integration`, '#software'],
      ['Jewellery use cases', '#solutions'],
      ['How a project runs', '#process'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About us', '#about'],
      ['Tag selection guide', '#tags'],
      ['Service and AMC', '#support'],
      ['Request a quote', '#contact'],
    ],
  },
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo reversed />
          <address>
            {SITE.addressLines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h3>{c.title}</h3>
            <ul>
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container footer-bottom">
        <span className="footer-tagline">RFID for jewellery · Hardware · Software</span>
        <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
      </div>
    </footer>
  )
}
