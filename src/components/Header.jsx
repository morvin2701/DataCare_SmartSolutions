import { useEffect, useRef, useState } from 'react'
import { Icon, Logo } from './Icons.jsx'
import { NAV } from '../data.js'
import { SITE, hasPhone, hasWhatsapp, whatsappLink } from '../config.js'
import { useQuote } from '../quote.jsx'

export function Header() {
  const [compact, setCompact] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [pill, setPill] = useState(null)
  const navRef = useRef(null)
  const linksRef = useRef(null)
  const { items } = useQuote()

  // Compact once scrolled; hide while scrolling down, return on the way up.
  useEffect(() => {
    let last = window.scrollY
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      setCompact(y > 40)
      setHidden(y > last && y > 220)
      last = y
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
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
    const top = document.getElementById('top')
    let topIo
    if (top) {
      topIo = new IntersectionObserver(([e]) => e.isIntersecting && setActive(''), { rootMargin: '-30% 0px -60% 0px' })
      topIo.observe(top)
    }
    return () => {
      io.disconnect()
      topIo?.disconnect()
    }
  }, [])

  // The solid pill slides under the active link.
  useEffect(() => {
    const links = linksRef.current
    if (!links) return
    const place = () => {
      const a = links.querySelector('a.is-active')
      if (!a) return setPill(null)
      setPill({ x: a.offsetLeft, w: a.offsetWidth })
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [active])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  // A soft spotlight follows the cursor inside the bar.
  const onMove = (e) => {
    const el = navRef.current
    if (!el) return
    const b = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - b.left}px`)
    el.style.setProperty('--y', `${e.clientY - b.top}px`)
  }

  return (
    <>
      <header
        className={`nav ${compact ? 'is-compact' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}
        ref={navRef}
        onPointerMove={onMove}
      >
        <div className="nav-inner">
          <a href="#top" className="nav-logo" aria-label="DataCare Smart Solutions, home" onClick={close}>
            <Logo />
          </a>

          <nav className="nav-links" aria-label="Main" ref={linksRef}>
            <span
              className={`nav-pill ${pill ? 'is-on' : ''}`}
              style={pill ? { transform: `translateX(${pill.x}px)`, width: pill.w } : undefined}
              aria-hidden="true"
            />
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="btn btn-primary nav-cta">
              Get a quote
              {items.length > 0 && <span className="badge">{items.length}</span>}
              <span className="nav-cta-arrow">
                <Icon name="arrow" size={14} strokeWidth={2.4} />
              </span>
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
        <span className="nav-progress" aria-hidden="true" />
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
