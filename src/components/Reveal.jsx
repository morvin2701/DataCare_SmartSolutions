import { Fragment, useEffect, useRef, useState } from 'react'

/* True once the element has scrolled into view. Stays true afterwards. */
export function useInView(options = {}) {
  const { threshold = 0.150, rootMargin = '0px 0px -8% 0px' } = options
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, rootMargin])

  return [ref, inView]
}

/* Fades and lifts its children into place the first time they are seen. */
export function Reveal({ as: Tag = 'div', delay = 0, from = 'up', className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${from} ${inView ? 'in' : ''} ${className}`}
      style={{ '--d': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* Splits a heading into words. Each word sits in a line mask and rises when
   the nearest .reveal gets its "in" class; the last words carry the gradient. */
export function Words({ text, tail = 2, start = 0 }) {
  const words = text.split(' ')
  const from = words.length - tail
  return words.map((w, i) => {
    const k = i - from
    // Tail words share one gradient: each takes its own slice of it.
    const grad = k >= 0 ? { '--t0': `${(k / tail) * 100}%`, '--t1': `${((k + 1) / tail) * 100}%` } : {}
    return (
      <Fragment key={i}>
        <span className={`w ${k >= 0 ? 'w-tail' : ''}`} style={{ '--i': start + i, ...grad }}>
          <span className="wi">{w}</span>
        </span>
        {i < words.length - 1 ? ' ' : ''}
      </Fragment>
    )
  })
}

export function SectionHead({ eyebrow, title, text, id, light = false, children }) {
  return (
    <Reveal className={`section-head ${light ? 'on-navy' : ''}`}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id}>
          <Words text={title} />
        </h2>
        {text && <p className="lead">{text}</p>}
      </div>
      {children}
    </Reveal>
  )
}
