import { useEffect, useState } from 'react'
import { Icon, Logo } from './Icons.jsx'
import { NAV } from '../data.js'
import { SITE, hasPhone, hasWhatsapp, whatsappLink } from '../config.js'
import { useQuote } from '../quote.jsx'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { items } = useQuote()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the menu item for the section in view.
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean)
    if (!sections.length || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <a href={`mailto:${SITE.email}`}>
            <Icon name="mail" size={14} /> {SITE.email}
          </a>
          <span>
            <Icon name="pin" size={14} /> Bopal, Ahmedabad
          </span>
          <span className="topbar-right">
            <a href="#process">Service and AMC</a>
            <a href="#contact">Get in touch</a>
          </span>
        </div>
      </div>

      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#top" className="header-logo" aria-label="DataCare Smart Solutions, home" onClick={close}>
            <Logo />
          </a>

          <nav className="nav-desktop" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href="#contact" className="btn btn-primary">
              Request a quote
              {items.length > 0 && <span className="badge">{items.length}</span>}
            </a>
            <button
              type="button"
              className="menu-btn"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? 'x' : 'menu'} size={22} />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="container" aria-label="Mobile">
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} onClick={close} style={{ '--i': i }}>
              {n.label}
              <Icon name="arrow" size={18} />
            </a>
          ))}
          <div className="mobile-menu-foot" style={{ '--i': NAV.length }}>
            <a href="#contact" className="btn btn-primary btn-block" onClick={close}>
              Request a quote
            </a>
            <a href={`mailto:${SITE.email}`} className="mobile-menu-mail">
              <Icon name="mail" size={16} /> {SITE.email}
            </a>
          </div>
        </nav>
      </div>

      <div className="mobile-bar">
        {hasPhone ? (
          <a href={`tel:${SITE.phone}`} className="btn btn-outline">
            <Icon name="phone" size={18} /> Call
          </a>
        ) : (
          <a href={`mailto:${SITE.email}`} className="btn btn-outline">
            <Icon name="mail" size={18} /> Email
          </a>
        )}
        {hasWhatsapp ? (
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <Icon name="chat" size={18} /> WhatsApp
          </a>
        ) : (
          <a href="#products" className="btn btn-outline">
            <Icon name="search" size={18} /> Products
          </a>
        )}
        <a href="#contact" className="btn btn-primary">
          Get a quote{items.length > 0 && <span className="badge">{items.length}</span>}
        </a>
      </div>
    </>
  )
}
