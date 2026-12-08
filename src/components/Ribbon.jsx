import { useEffect, useRef } from 'react'
import { RIBBON } from '../data.js'
import { prefersReducedMotion } from '../hooks.js'

const H = 44
const AMP = 4.5
const WAVELENGTH = 520
const SPEED = 58 // px per second
const DRIFT = 0.9 // wave phase, radians per second

/* A sine wave across the given width, as an SVG path. */
function wavePath(width, phase) {
  const pts = []
  for (let x = -40; x <= width + 40; x += 12) {
    const y = H / 2 + AMP * Math.sin((x / WAVELENGTH) * Math.PI * 2 + phase)
    pts.push(`${x},${y.toFixed(2)}`)
  }
  return 'M' + pts.join(' L')
}

/* A ticker that runs along a gently waving line, fixed to the bottom on
   desktop and in flow under the hero on smaller screens. */
export function Ribbon() {
  const svgRef = useRef(null)
  const pathRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const svg = svgRef.current
    const path = pathRef.current
    const text = textRef.current
    if (!svg || !path || !text) return

    let width = svg.clientWidth || 1440
    let copy = 0 // length of one copy of the items along the path
    let offset = 0
    let phase = 0
    let pace = 1
    let target = 1
    let raf = 0
    let last = 0
    let visible = true

    const measure = () => {
      width = svg.clientWidth || width
      path.setAttribute('d', wavePath(width, phase))
      copy = text.getComputedTextLength() / 2
    }
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      pace += (target - pace) * 0.08
      offset -= SPEED * dt * pace
      if (copy > 0 && offset < -copy) offset += copy
      phase += DRIFT * dt * pace
      path.setAttribute('d', wavePath(width, phase))
      text.setAttribute('startOffset', offset.toFixed(1))
    }
    const start = () => {
      if (!raf && visible && !document.hidden) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    measure()
    document.fonts?.ready.then(measure)
    if (prefersReducedMotion()) return

    const ro = new ResizeObserver(measure)
    ro.observe(svg)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      visible ? start() : stop()
    })
    io.observe(svg)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    const wrap = svg.parentElement
    const onEnter = () => (target = 0)
    const onLeave = () => (target = 1)
    wrap.addEventListener('mouseenter', onEnter)
    wrap.addEventListener('mouseleave', onLeave)
    start()
    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      wrap.removeEventListener('mouseenter', onEnter)
      wrap.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  const copies = [RIBBON, RIBBON]
  return (
    <div className="ribbon">
      <ul className="sr-only">
        {RIBBON.map(([label, value]) => (
          <li key={label}>
            {label}: {value}
          </li>
        ))}
      </ul>
      <svg ref={svgRef} width="100%" height={H} aria-hidden="true" focusable="false">
        <path id="ribbon-wave" ref={pathRef} d={wavePath(1440, 0)} fill="none" />
        <text dominantBaseline="middle">
          <textPath href="#ribbon-wave" ref={textRef} startOffset="0">
            {copies.map((items, c) =>
              items.map(([label, value]) => (
                <tspan key={c + label}>
                  <tspan className="rb-label">{label.toUpperCase()}</tspan>
                  <tspan className="rb-value">{'\u00a0\u00a0' + value + '\u00a0\u00a0\u00a0\u00a0'}</tspan>
                  <tspan className="rb-dot">{'\u25c6\u00a0\u00a0\u00a0\u00a0'}</tspan>
                </tspan>
              )),
            )}
          </textPath>
        </text>
      </svg>
    </div>
  )
}
