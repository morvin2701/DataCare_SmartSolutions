import { useCallback, useRef } from 'react'
import { useJourney, clamp, smooth } from './useJourney.js'

/* The fixed backdrop behind the page: one photograph per stage, crossfaded
   and slowly travelling as j moves. Only the layers near j hold a decoded
   image; the others wait with data-src. */

export const LAYERS = [
  { id: 'top', src: '/assets/store-display.jpg', wash: 'dark', pos: '50% 45%' },
  { id: 'tag', src: '/assets/softtag.jpg', wash: 'dark', pos: '60% 50%' },
  { id: 'count', src: '/assets/hero-rings.jpg', wash: 'light', pos: '50% 50%' },
  { id: 'bill', src: '/assets/checkout.jpg', wash: 'light', pos: '50% 50%' },
  { id: 'software', src: '/assets/reader-gun.jpg', wash: 'deep', pos: '50% 40%' },
  { id: 'why', src: '/assets/bangles.jpg', wash: 'dark', pos: '50% 50%' },
  { id: 'products', src: '/assets/printer.jpg', wash: 'deep', pos: '50% 50%' },
  { id: 'solutions', src: '/assets/necklace.jpg', wash: 'dark', pos: '50% 45%' },
  { id: 'tags', src: '/assets/rings-white.jpg', wash: 'light', pos: '50% 50%' },
  { id: 'process', src: '/assets/showroom.jpg', wash: 'light', pos: '50% 50%' },
  { id: 'about', src: '/assets/giftbox.jpg', wash: 'dark', pos: '50% 50%' },
  { id: 'enquiry', src: null, wash: 'deep' },
]

const DUST = Array.from({ length: 26 }, (_, i) => {
  const r = (n) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1
  return { x: r(1) * 100, y: r(2) * 100, s: 2 + r(3) * 4, d: 14 + r(4) * 18, o: 0.25 + r(5) * 0.5 }
})

export function Scene() {
  const ref = useRef(null)

  const onFrame = useCallback((j) => {
    const root = ref.current
    if (!root) return
    const layers = root.querySelectorAll('.sc-layer')
    layers.forEach((el, i) => {
      const c = i + 0.5
      const dist = Math.abs(j - c)
      const o = 1 - smooth(0.25, 0.75, dist)
      const img = el.firstElementChild
      if (img && img.dataset.src && dist < 1.6) {
        img.src = img.dataset.src
        delete img.dataset.src
      }
      el.style.opacity = o.toFixed(3)
      el.style.visibility = o > 0.005 ? 'visible' : 'hidden'
      if (o > 0.005 && img) {
        const t = clamp((j - i) / 1, -0.6, 1.6)
        img.style.transform = `translateY(${(-t * 5).toFixed(2)}%) scale(${(1.22 - t * 0.1).toFixed(3)})`
      }
    })
    root.style.setProperty('--dust', (1 - smooth(1.2, 2, j)).toFixed(3))
  }, [])

  useJourney(onFrame)

  return (
    <div className="scene" ref={ref} aria-hidden="true">
      {LAYERS.map((l, i) => (
        <div key={l.id} className={`sc-layer wash-${l.wash}`} style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? 'visible' : 'hidden' }}>
          {l.src &&
            (i < 2 ? (
              <img src={l.src} alt="" decoding="async" fetchPriority={i === 0 ? 'high' : 'auto'} style={{ objectPosition: l.pos }} />
            ) : (
              <img data-src={l.src} alt="" decoding="async" style={{ objectPosition: l.pos }} />
            ))}
        </div>
      ))}
      <div className="sc-dust">
        {DUST.map((d, i) => (
          <i key={i} style={{ left: `${d.x}%`, top: `${d.y}%`, '--s': `${d.s}px`, '--d': `${d.d}s`, '--o': d.o }} />
        ))}
      </div>
      <div className="sc-vignette" />
    </div>
  )
}
