import { useEffect } from 'react'
import { prefersReducedMotion } from '../hooks.js'
import { journey, emit } from '../scene/store.js'

/* Drives the whole page from one number, j: the stage index plus how far
   through that stage the viewport midline sits. Each .stage gets
     --p   its sticky progress (0 to 1 while pinned)
     --a   its animation progress: --p when pinned, otherwise how much of the
           section has passed a line at 85% of the viewport height
     --vis how visible its copy should be
   Elements marked .sr inside flowing stages get --f, their own position in
   the section as a fraction, so they can reveal exactly as they reach that
   line, in scroll order, and un-reveal on the way back up.
   <html> gets --j, --scroll, data-stage, data-theme and data-chapter. */

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export function useJourney() {
  useEffect(() => {
    const html = document.documentElement
    const stages = [...document.querySelectorAll('.stage')]
    if (!stages.length) return
    const still = prefersReducedMotion()
    journey.still = still
    journey.phone = window.matchMedia('(max-width: 767px)').matches
    journey.stages = stages.map((s) => ({ id: s.id, p: 0, a: 0, vis: 0 }))
    let tops = []
    let heights = []
    let pinned = []
    let vh = window.innerHeight
    let max = 1
    let target = 0
    let j = -1
    let raf = 0
    let last = 0

    const measure = () => {
      vh = window.innerHeight
      journey.vh = vh
      journey.phone = window.matchMedia('(max-width: 767px)').matches
      const y = window.scrollY
      max = Math.max(1, html.scrollHeight - vh)
      tops = stages.map((s) => s.getBoundingClientRect().top + y)
      heights = stages.map((s) => s.offsetHeight)
      pinned = stages.map((s) => {
        const ui = s.querySelector('.stage-ui')
        return !!ui && getComputedStyle(ui).position === 'sticky'
      })
      // Scroll-revealed items in flowing stages: where each sits in its section.
      stages.forEach((s, i) => {
        if (pinned[i]) return
        const h = Math.max(1, heights[i])
        const items = [...s.querySelectorAll('.sr')]
        let prevTop = -1e9
        let k = 0
        items
          .map((el) => ({ el, top: el.getBoundingClientRect().top + y - tops[i] }))
          .sort((a, b) => a.top - b.top)
          .forEach(({ el, top }) => {
            k = Math.abs(top - prevTop) < 12 ? k + 1 : 0
            prevTop = top
            const f = clamp((top + k * 70) / h, 0, 0.98)
            el.style.setProperty('--f', f.toFixed(4))
            el.style.setProperty('--len', Math.min(0.3, 220 / h).toFixed(4))
          })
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
        const a = pinned[i] ? p : clamp((y + vh * 0.85 - tops[i]) / Math.max(1, h))
        let vis = pinned[i] ? smooth(0.3, 0.85, enter) * (1 - smooth(0.82, 1, p)) : smooth(0.05, 0.45, enter)
        if (still) vis = 1
        s.style.setProperty('--vis', vis.toFixed(3))
        s.style.setProperty('--p', p.toFixed(3))
        s.style.setProperty('--a', (still ? 1 : a).toFixed(3))
        const st = journey.stages[i]
        st.p = p
        st.a = still ? 1 : a
        st.vis = vis
        const inNow = s.classList.contains('is-in')
        if (!inNow && vis > 0.3) s.classList.add('is-in')
        else if (inNow && pinned[i] && vis < 0.06) s.classList.remove('is-in')
        if (top <= vh * 0.5) cur = i
      })
      target = cur + clamp((y + vh * 0.5 - tops[cur]) / Math.max(1, heights[cur]))
      journey.page = clamp(y / max)
      html.style.setProperty('--scroll', journey.page.toFixed(4))
      const s = stages[cur]
      if (html.dataset.stage !== s.id) {
        html.dataset.stage = s.id
        html.dataset.theme = s.dataset.theme || 'dark'
      }
    }

    const frame = (now) => {
      raf = 0
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      const d = target - j
      if (still || Math.abs(d) < 0.0008) j = target
      else j += d * (1 - Math.exp(-dt * 9))
      journey.j = j
      const ch = clamp(Math.floor(j), 0, stages.length - 1)
      journey.cp = clamp(j - ch)
      html.style.setProperty('--j', j.toFixed(4))
      if (ch !== journey.chapter) {
        journey.chapter = ch
        html.dataset.chapter = String(ch)
        emit()
      }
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
  }, [])
}

/* Reads a stage's --a as the journey writes it, for components that need the
   number in JavaScript (a counter, a bar, a tab). */
export function watchProgress(stage, cb, prop = '--a') {
  if (!stage) return () => {}
  const push = () => cb(parseFloat(stage.style.getPropertyValue(prop)) || 0)
  const mo = new MutationObserver(push)
  mo.observe(stage, { attributes: true, attributeFilter: ['style'] })
  push()
  return () => mo.disconnect()
}
