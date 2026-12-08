import { useEffect, useRef, useState } from 'react'
import { LogoMark } from './Icons.jsx'

/* A drawing sheet shown while the page loads: corner marks, sheet labels, a
   line drawing of the showroom counter and a percent counter. When fonts and
   the page are in, the logo mark flies to the navbar and the sheet lifts.
   index.html adds html.is-loading before first paint (not with reduced
   motion); without that class this renders hidden and leaves at once. */

const MIN = 2400 // ms the sheet stays even on a fast connection
const MAX = 5000 // ms after which it leaves whatever is still loading

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const DRAW = [
  // counter top, then its two visible sides
  ['M60,150 L260,70 L460,150 L260,230 Z', 0],
  ['M60,150 L60,190 L260,270 L260,230', 0.25],
  ['M460,150 L460,190 L260,270', 0.25],
  // three trays on the counter top
  ['M110,150 L180,122 L250,150 L180,178 Z', 0.5],
  ['M190,118 L260,90 L330,118 L260,146 Z', 0.6],
  ['M190,182 L260,154 L330,182 L260,210 Z', 0.7],
  // the handheld reader above the right tray, with its field
  ['M392,46 h56 a8,8 0 0 1 8,8 v22 a8,8 0 0 1 -8,8 h-56 a8,8 0 0 1 -8,-8 v-22 a8,8 0 0 1 8,-8 Z', 0.95],
  ['M374,66 a46,46 0 0 0 -46,46', 1.1],
  ['M384,66 a30,30 0 0 0 -30,30', 1.18],
  // dimension line under the counter
  ['M60,292 L460,292 M60,284 v16 M460,284 v16', 1.3],
]

const PIECES = [
  [160, 146], [185, 140], [200, 156], [175, 162],
  [240, 114], [265, 108], [280, 124], [255, 130],
  [240, 178], [265, 172], [280, 188], [255, 194],
]

export function Preloader() {
  const [gone, setGone] = useState(false)
  const ref = useRef(null)
  const numRef = useRef(null)
  const logoRef = useRef(null)
  const markRef = useRef(null)

  useEffect(() => {
    const html = document.documentElement
    const el = ref.current
    if (!el || !html.classList.contains('is-loading')) {
      setGone(true)
      return
    }
    let raf = 0
    let ready = false
    let finished = false
    const start = performance.now()
    const loaded = new Promise((r) => {
      if (document.readyState === 'complete') r()
      else window.addEventListener('load', r, { once: true })
    })
    Promise.all([loaded, document.fonts ? document.fonts.ready : null]).then(() => (ready = true))

    const leave = async () => {
      if (finished) return
      finished = true
      el.classList.add('is-leaving')
      await wait(360)
      const target = document.querySelector('.nav-logo .logo-mark')
      const logo = logoRef.current
      const mark = markRef.current
      if (target && logo && mark) {
        logo.style.animation = 'none'
        void logo.offsetWidth
        const a = mark.getBoundingClientRect()
        const b = target.getBoundingClientRect()
        const dx = b.left + b.width / 2 - (a.left + a.width / 2)
        const dy = b.top + b.height / 2 - (a.top + a.height / 2)
        const anim = mark.animate(
          [
            { transform: 'translate(0, 0) scale(1)' },
            { transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${(b.width / a.width).toFixed(3)})` },
          ],
          { duration: 820, easing: 'cubic-bezier(0.7, 0, 0.2, 1)', fill: 'forwards' },
        )
        await anim.finished.catch(() => {})
      }
      html.classList.remove('is-loading')
      window.dispatchEvent(new Event('dc:ready'))
      el.classList.add('is-up')
      await wait(900)
      setGone(true)
    }

    const tick = (now) => {
      const t = now - start
      let p = Math.min(1, t / MIN)
      p = 1 - Math.pow(1 - p, 2.4)
      let pct = p * 100
      if (!ready && t < MAX) pct = Math.min(pct, 94)
      if (numRef.current) numRef.current.textContent = String(Math.round(pct))
      el.style.setProperty('--p', (pct / 100).toFixed(3))
      if (pct >= 100) leave()
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  if (gone) return null
  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <i className="ld-corner ld-tl" />
      <i className="ld-corner ld-tr" />
      <i className="ld-corner ld-bl" />
      <i className="ld-corner ld-br" />
      <p className="ld-label ld-top-left">
        <b>Sheet 01</b> Showroom counter
      </p>
      <p className="ld-label ld-top-right">RFID for jewellery</p>
      <p className="ld-label ld-bottom-left">Ahmedabad · India</p>
      <p className="ld-pct">
        <span ref={numRef}>0</span>
        <em>%</em>
      </p>

      <div className="ld-center">
        <div className="ld-logo" ref={logoRef}>
          <svg className="ld-rays" viewBox="0 0 120 120">
            {Array.from({ length: 8 }, (_, i) => (
              <line key={i} x1="60" y1="8" x2="60" y2="20" transform={`rotate(${i * 45} 60 60)`} style={{ '--i': i }} />
            ))}
          </svg>
          <span className="ld-mark" ref={markRef}>
            <LogoMark className="ld-mark-svg" />
          </span>
        </div>

        <svg className="ld-draw" viewBox="0 0 520 310">
          {DRAW.map(([d, delay], i) => (
            <path key={i} d={d} pathLength="1" style={{ '--d': `${delay}s` }} />
          ))}
          {PIECES.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" style={{ '--d': `${0.9 + i * 0.05}s` }} />
          ))}
          <text x="260" y="306" textAnchor="middle">
            W 2400
          </text>
        </svg>

        <p className="ld-name">
          Data<span>Care</span> <small>Smart Solutions</small>
        </p>
        <div className="ld-bar">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} style={{ '--i': i }} />
          ))}
        </div>
        <p className="ld-tag">Count every piece</p>
      </div>
    </div>
  )
}
