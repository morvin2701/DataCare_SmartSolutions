import { useEffect, useState } from 'react'
import { Icon, Logo } from './Icons.jsx'
import { NAV } from '../data.js'
import { SITE } from '../config.js'
import { useQuote } from '../quote.jsx'

/* A quiet bar over the journey: links left, logo centre, quote right. It
   takes its colours from html[data-theme], which the journey sets per stage,
   and slides away while the visitor scrolls down. */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { items } = useQuote()

  useEffect(() => {
    let last = window.scrollY
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > last && y > 300)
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

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean)
    if (!sections.length || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    if (open) window.__lenis?.stop()
    else window.__lenis?.start()
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  const left = NAV.slice(0, 3)

  return (
    <>
      <header className={`hdr ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
        <div className="container hdr-inner">
          <nav className="hdr-links" aria-label="Main">
            {left.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#top" className="nav-logo" aria-label={`${SITE.name}, home`} onClick={close}>
            <Logo />
          </a>
          <div className="hdr-actions">
            <a href="#contact" className="btn btn-primary btn-small hdr-cta">
              Get a quote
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
        <nav className="container" aria-label="All sections">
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
    </>
  )
}
