import { useEffect, useRef, useState } from 'react'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/* Runs cb once the preloader has lifted (at once when there is none).
   Returns a function that cancels the wait. */
export function whenReady(cb) {
  if (typeof window === 'undefined') return () => {}
  if (!document.documentElement.classList.contains('is-loading')) {
    cb()
    return () => {}
  }
  window.addEventListener('dc:ready', cb, { once: true })
  return () => window.removeEventListener('dc:ready', cb)
}

/* Writes the pointer position as --rx/--ry (degrees) on the element, eased each frame. */
export function useTilt({ max = 10, ease = 0.1 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    if (window.matchMedia('(hover: none)').matches) return

    let target = { x: 0, y: 0 }
    let current = { x: 0, y: 0 }
    let raf = 0

    const tick = () => {
      current.x += (target.x - current.x) * ease
      current.y += (target.y - current.y) * ease
      el.style.setProperty('--rx', `${current.x.toFixed(2)}deg`)
      el.style.setProperty('--ry', `${current.y.toFixed(2)}deg`)
      if (Math.abs(target.x - current.x) > 0.01 || Math.abs(target.y - current.y) > 0.01) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onMove = (e) => {
      const b = el.getBoundingClientRect()
      const px = (e.clientX - b.left) / b.width - 0.5
      const py = (e.clientY - b.top) / b.height - 0.5
      target = { x: -py * max * 2, y: px * max * 2 }
      kick()
    }
    const onLeave = () => {
      target = { x: 0, y: 0 }
      kick()
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [max, ease])

  return ref
}

/* Sets --scroll (0 to 1 across the page) on <html> and returns nothing. */
export function useScrollProgress() {
  useEffect(() => {
    const root = document.documentElement
    let raf = 0
    const update = () => {
      raf = 0
      const max = root.scrollHeight - root.clientHeight
      root.style.setProperty('--scroll', max > 0 ? (window.scrollY / max).toFixed(4) : '0')
      root.style.setProperty('--scroll-y', `${window.scrollY}`)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
}

/* Counts from 0 to `target` once `start` becomes true. */
export function useCountUp(target, start, { duration = 1600, delay = 0 } = {}) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!start) return
    if (prefersReducedMotion()) {
      setN(target)
      return
    }
    let raf
    let t0
    const tick = (t) => {
      if (t0 === undefined) t0 = t
      const p = Math.min(1, (t - t0) / duration)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    let id
    const off = whenReady(() => {
      id = setTimeout(() => (raf = requestAnimationFrame(tick)), delay)
    })
    return () => {
      off()
      clearTimeout(id)
      cancelAnimationFrame(raf)
    }
  }, [target, start, duration, delay])
  return n
}
