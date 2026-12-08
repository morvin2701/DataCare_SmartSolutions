import { useEffect } from 'react'
import { prefersReducedMotion } from './hooks.js'

/* Site-wide motion, mounted once:
   1. Sections open from an inset, rounded panel to full width as they scroll in.
   2. Buttons lean toward the cursor, fill from the point it came in, and burst
      into sparks when clicked.
   Headings and cards animate through CSS (see .w, .reveal). */
export function useMotionLayer() {
  useEffect(() => {
    if (prefersReducedMotion()) return
    const cleanups = [sectionCurtains(), buttonFx()]
    return () => cleanups.forEach((fn) => fn())
  }, [])
}

function sectionCurtains() {
  const sections = [...document.querySelectorAll('main > section:not(.hero)')]
  let raf = 0
  const update = () => {
    raf = 0
    const vh = window.innerHeight
    sections.forEach((s) => {
      const top = s.getBoundingClientRect().top
      // 0 while the section is below the fold, 1 once its top has risen 55% of the way up.
      const p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.55)))
      s.style.setProperty('--cp', p.toFixed(3))
    })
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
    sections.forEach((s) => s.style.removeProperty('--cp'))
  }
}

function buttonFx() {
  const fine = window.matchMedia('(hover: hover)').matches
  const btnOf = (e) => e.target.closest?.('.btn')
  const point = (btn, e) => {
    const b = btn.getBoundingClientRect()
    return { x: e.clientX - b.left, y: e.clientY - b.top, w: b.width, h: b.height }
  }
  const onOver = (e) => {
    const btn = btnOf(e)
    if (!btn || btn.contains(e.relatedTarget)) return
    const p = point(btn, e)
    btn.style.setProperty('--mx', `${p.x}px`)
    btn.style.setProperty('--my', `${p.y}px`)
    btn.classList.add('is-hot')
  }
  const onMove = (e) => {
    const btn = btnOf(e)
    if (!btn) return
    const p = point(btn, e)
    btn.style.setProperty('--lx', `${((p.x / p.w - 0.5) * 6).toFixed(1)}px`)
    btn.style.setProperty('--ly', `${((p.y / p.h - 0.5) * 4).toFixed(1)}px`)
  }
  const onOut = (e) => {
    const btn = btnOf(e)
    if (!btn || btn.contains(e.relatedTarget)) return
    const p = point(btn, e)
    btn.style.setProperty('--mx', `${p.x}px`)
    btn.style.setProperty('--my', `${p.y}px`)
    btn.style.setProperty('--lx', '0px')
    btn.style.setProperty('--ly', '0px')
    btn.classList.remove('is-hot')
  }
  const onClick = (e) => {
    const btn = btnOf(e)
    if (!btn) return
    const p = point(btn, e)
    for (let i = 0; i < 8; i++) {
      const s = document.createElement('i')
      const a = (i / 8) * Math.PI * 2 + Math.random() * 0.6
      const d = 26 + Math.random() * 26
      s.className = 'spark'
      s.style.setProperty('--sx', `${p.x}px`)
      s.style.setProperty('--sy', `${p.y}px`)
      s.style.setProperty('--dx', `${(Math.cos(a) * d).toFixed(1)}px`)
      s.style.setProperty('--dy', `${(Math.sin(a) * d).toFixed(1)}px`)
      btn.appendChild(s)
      setTimeout(() => s.remove(), 750)
    }
  }
  if (fine) {
    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointermove', onMove)
    document.addEventListener('pointerout', onOut)
  }
  document.addEventListener('click', onClick)
  return () => {
    document.removeEventListener('pointerover', onOver)
    document.removeEventListener('pointermove', onMove)
    document.removeEventListener('pointerout', onOut)
    document.removeEventListener('click', onClick)
  }
}
