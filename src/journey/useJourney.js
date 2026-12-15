import { useEffect } from 'react'
import { prefersReducedMotion } from '../hooks.js'

/* Drives the whole page from one number, j: the stage index plus how far
   through that stage the viewport midline sits. Each .stage gets --p (its own
   0 to 1 progress) and --vis (how visible its overlay should be). The scene
   behind the page receives j through onFrame, eased so fast scrolls still
   feel like a camera move. */

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export function useJourney(onFrame) {
  useEffect(() => {
    const html = document.documentElement
    const stages = [...document.querySelectorAll('.stage')]
    if (!stages.length) return
    const still = prefersReducedMotion()
    let tops = []
    let heights = []
    let pinned = []
    let vh = window.innerHeight
    let target = 0
    let j = -1
    let raf = 0

    const measure = () => {
      vh = window.innerHeight
      const y = window.scrollY
      tops = stages.map((s) => s.getBoundingClientRect().top + y)
      heights = stages.map((s) => s.offsetHeight)
      pinned = stages.map((s) => {
        const ui = s.querySelector('.stage-ui')
        return !!ui && getComputedStyle(ui).position === 'sticky'
      })
    }

    const read = () => {
      const y = window.scrollY
      let cur = 0
      stages.forEach((s, i) => {
        const top = tops[i] - y
        const h = heights[i]
        const enter = clamp((vh - top) / vh)
        const p = clamp((y - tops[i]) / Math.max(1, h - vh))
        let vis = pinned[i]
          ? smooth(0.3, 0.85, enter) * (1 - smooth(0.82, 1, p))
          : smooth(0.05, 0.45, enter)
        if (still) vis = 1
        s.style.setProperty('--vis', vis.toFixed(3))
        s.style.setProperty('--p', p.toFixed(3))
        const inNow = s.classList.contains('is-in')
        if (!inNow && vis > 0.3) s.classList.add('is-in')
        else if (inNow && pinned[i] && vis < 0.06) s.classList.remove('is-in')
        if (top <= vh * 0.5) cur = i
      })
      target = cur + clamp((y + vh * 0.5 - tops[cur]) / Math.max(1, heights[cur]))
      const s = stages[cur]
      if (html.dataset.stage !== s.id) {
        html.dataset.stage = s.id
        html.dataset.theme = s.dataset.theme || 'dark'
      }
    }

    const frame = () => {
      raf = 0
      const d = target - j
      if (still || Math.abs(d) < 0.0008) j = target
      else j += d * 0.14
      html.style.setProperty('--j', j.toFixed(4))
      onFrame?.(j)
      if (j !== target) raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      read()
      if (!raf) raf = requestAnimationFrame(frame)
    }
    const onResize = () => {
      measure()
      kick()
    }

    measure()
    kick()
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', onResize)
    const ro = new ResizeObserver(onResize)
    ro.observe(document.body)
    return () => {
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', onResize)
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [onFrame])
}

/* Reads a stage's --p as the journey writes it, for components that need the
   number in JavaScript (a counter, a bar). */
export function watchProgress(stage, cb) {
  if (!stage) return () => {}
  const push = () => cb(parseFloat(stage.style.getPropertyValue('--p')) || 0)
  const mo = new MutationObserver(push)
  mo.observe(stage, { attributes: true, attributeFilter: ['style'] })
  push()
  return () => mo.disconnect()
}
