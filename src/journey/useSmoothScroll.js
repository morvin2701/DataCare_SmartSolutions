import { useEffect } from 'react'
import Lenis from 'lenis'
import { prefersReducedMotion } from '../hooks.js'

/* Inertial scrolling: the wheel moves a target and the page eases towards
   it, so every scroll-driven change on the page glides. Touch stays native.
   Anchor links glide too. Off with reduced motion. */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 })
    window.__lenis = lenis
    document.documentElement.classList.add('has-lenis')
    let raf = 0
    const frame = (t) => {
      lenis.raf(t)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]')
      if (!a || e.metaKey || e.ctrlKey || e.button !== 0) return
      const id = a.getAttribute('href').slice(1)
      const el = id ? document.getElementById(id) : document.body
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(id ? el : 0, { duration: 1.4, easing: (x) => 1 - Math.pow(1 - x, 3) })
      if (id) history.replaceState(null, '', `#${id}`)
    }
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(raf)
      lenis.destroy()
      delete window.__lenis
      document.documentElement.classList.remove('has-lenis')
    }
  }, [])
}
