import { useState } from 'react'
import { Icon } from '../components/Icons.jsx'

/* The use cases as a ring of bubbles: a numbered circle each, which opens
   to show where it is used and what it does. One open at a time. */
export function Bubbles({ items }) {
  const [open, setOpen] = useState(-1)
  return (
    <ul className="bubbles">
      {items.map((x, i) => {
        const on = open === i
        return (
          <li key={x.title} className={`bubble sr ${on ? "is-open" : ""}`} style={{ '--i': i }}>
            <button
              type="button"
              className="bubble-btn"
              aria-expanded={on}
              aria-controls={`bubble-${i}`}
              onClick={() => setOpen(on ? -1 : i)}
            >
              <span className="bubble-ring">
                <span className="bubble-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="bubble-icon">
                  <Icon name={x.icon} size={30} strokeWidth={1.4} />
                </span>
                <span className="bubble-plus" aria-hidden="true">
                  <Icon name="plus" size={16} strokeWidth={2.4} />
                </span>
              </span>
              <span className="bubble-title">{x.title}</span>
              <span className="bubble-where">{x.where}</span>
            </button>
            <div className="bubble-body" id={`bubble-${i}`} role="region" aria-label={x.title}>
              <div className="bubble-body-in">
                {x.img && <img src={x.img} alt="" loading="lazy" />}
                <p>{x.text}</p>
                <a href="#contact" className="link-arrow">
                  Ask about this <Icon name="arrow" size={14} />
                </a>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
