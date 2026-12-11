import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icons.jsx'
import { prefersReducedMotion } from '../hooks.js'

/* Cards sit on the inside of a cylinder, as if you stood inside it. The centre
   card faces you; cards towards the edges come closer and tilt inwards. The
   ring drifts on its own, pauses under the cursor, and can be dragged. */

const RING = { step: 34, radius: 560, width: 300 } // degrees, px, px
const COMPACT = { step: 40, radius: 380, width: 236 }
const SECONDS_PER_CARD = 4.2
const VISIBLE = 96 // degrees either side before a card is hidden

function placement(i, pos, n, ring) {
  // Angle of card i for the current position, wrapped so the ring loops.
  const span = n * ring.step
  let a = (i - pos) * ring.step
  a = ((((a + span / 2) % span) + span) % span) - span / 2
  const hidden = Math.abs(a) > VISIBLE
  return {
    transform: `rotateY(${a.toFixed(2)}deg) translateZ(${-ring.radius}px)`,
    opacity: hidden ? 0 : 1,
    pointerEvents: hidden ? 'none' : undefined,
    zIndex: Math.round(100 - Math.abs(a)),
  }
}

export function CardArc({ items, ribbon }) {
  const stageRef = useRef(null)
  const ribbonRef = useRef(null)
  const [ring, setRing] = useState(RING)
  const [pos, setPos] = useState(0)
  const state = useRef({ pos: 0, vel: 0, hover: false, drag: null, raf: 0, last: 0 })

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const pick = () => setRing(mq.matches ? COMPACT : RING)
    pick()
    mq.addEventListener('change', pick)
    return () => mq.removeEventListener('change', pick)
  }, [])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const s = state.current
    const still = prefersReducedMotion()

    const frame = (now) => {
      s.raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - s.last) / 1000 || 0)
      s.last = now
      if (s.drag) return
      if (Math.abs(s.vel) > 0.01) {
        s.pos += s.vel * dt
        s.vel *= Math.pow(0.08, dt) // momentum dies in about a second
      } else if (!s.hover && !still) {
        s.pos += dt / SECONDS_PER_CARD
      } else return
      setPos(s.pos)
    }
    s.last = performance.now()
    s.raf = requestAnimationFrame(frame)

    const onDown = (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      s.drag = { x: e.clientX, start: s.pos, moved: false, t: performance.now(), lastX: e.clientX, vel: 0 }
      s.vel = 0
      stage.setPointerCapture?.(e.pointerId)
    }
    const onMove = (e) => {
      const d = s.drag
      if (!d) return
      const dx = e.clientX - d.x
      if (Math.abs(dx) > 6) d.moved = true
      const now = performance.now()
      const dtm = Math.max(1, now - d.t)
      d.vel = (-(e.clientX - d.lastX) / ring.width) / (dtm / 1000)
      d.t = now
      d.lastX = e.clientX
      s.pos = d.start - dx / ring.width
      setPos(s.pos)
    }
    const onUp = (e) => {
      const d = s.drag
      if (!d) return
      s.drag = null
      s.vel = Math.max(-3, Math.min(3, d.vel))
      stage.releasePointerCapture?.(e.pointerId)
      if (d.moved) stage.classList.add('is-dragged')
      setTimeout(() => stage.classList.remove('is-dragged'), 0)
    }
    const onEnter = () => (s.hover = true)
    const onLeave = () => (s.hover = false)
    stage.addEventListener('pointerdown', onDown)
    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerup', onUp)
    stage.addEventListener('pointercancel', onUp)
    stage.addEventListener('pointerenter', onEnter)
    stage.addEventListener('pointerleave', onLeave)
    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(s.raf)
      else {
        s.last = performance.now()
        s.raf = requestAnimationFrame(frame)
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(s.raf)
      stage.removeEventListener('pointerdown', onDown)
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerup', onUp)
      stage.removeEventListener('pointercancel', onUp)
      stage.removeEventListener('pointerenter', onEnter)
      stage.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [ring.width])

  // The curved ribbon under the arc drifts slowly.
  useEffect(() => {
    const tp = ribbonRef.current
    if (!tp || prefersReducedMotion()) return
    let raf = 0
    let last = performance.now()
    let off = 0
    let copy = 0
    const measure = () => (copy = tp.getComputedTextLength() / 2)
    measure()
    document.fonts?.ready.then(measure)
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      off -= 22 * dt
      if (copy > 0 && off < -copy) off += copy
      tp.setAttribute('startOffset', off.toFixed(1))
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const n = items.length
  return (
    <div className="arc" style={{ '--card-w': `${ring.width}px` }}>
      <div className="arc-stage" ref={stageRef} role="list" aria-label="Jewellery use cases">
        {items.map((x, i) => {
          const st = placement(i, pos, n, ring)
          return (
            <article
              key={x.title}
              className="arc-card"
              role="listitem"
              style={{ transform: st.transform, opacity: st.opacity, pointerEvents: st.pointerEvents, zIndex: st.zIndex }}
              aria-hidden={st.opacity === 0 || undefined}
            >
              {x.img && (
                <span className="arc-photo" aria-hidden="true">
                  <img src={x.img} alt="" loading="lazy" draggable="false" />
                </span>
              )}
              <span className="arc-index">{String(i + 1).padStart(2, '0')}</span>
              <span className="arc-icon">
                <Icon name={x.icon} size={30} strokeWidth={1.4} />
              </span>
              <span className="arc-where">{x.where}</span>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <a href="#contact" className="arc-link" draggable="false">
                Book a survey <Icon name="arrow" size={14} />
              </a>
            </article>
          )
        })}
      </div>
      <p className="arc-hint" aria-hidden="true">
        <Icon name="chevron" size={14} /> Drag to explore
      </p>
      <svg className="arc-ribbon" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path id="arc-ribbon-path" d="M-200,8 Q720,150 1640,8" fill="none" />
        <text dominantBaseline="middle">
          <textPath href="#arc-ribbon-path" ref={ribbonRef} startOffset="0">
            {[ribbon, ribbon].map((t, i) => (
              <tspan key={i}>
                {t.split(' · ').map((part, j) => (
                  <tspan key={j}>
                    <tspan className={j % 2 ? 'arc-rb-alt' : ''}>{part}</tspan>
                    <tspan className="arc-rb-dot">{'\u00a0\u00a0\u2726\u00a0\u00a0'}</tspan>
                  </tspan>
                ))}
              </tspan>
            ))}
          </textPath>
        </text>
      </svg>
    </div>
  )
}
