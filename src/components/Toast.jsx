import { useEffect } from 'react'
import { Icon } from './Icons.jsx'
import { useQuote } from '../quote.jsx'

/* A small confirmation after "Add to quote". */
export function Toast() {
  const { flash, clearFlash, items } = useQuote()

  useEffect(() => {
    if (!flash) return
    const id = setTimeout(clearFlash, 3200)
    return () => clearTimeout(id)
  }, [flash, clearFlash])

  return (
    <div className={`toast ${flash ? 'is-visible' : ''}`} role="status" aria-live="polite">
      {flash && (
        <>
          <span className="toast-icon">
            <Icon name="check" size={16} />
          </span>
          <span>
            <strong>{flash.label}</strong> added · {items.length} in your quote
          </span>
          <a href="#contact">Send enquiry</a>
        </>
      )}
    </div>
  )
}
