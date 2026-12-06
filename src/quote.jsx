import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { QUOTE_ITEMS } from './data.js'

/* The visitor's "Add to quote" basket: product ids, no prices. */
const QuoteContext = createContext(null)

export function QuoteProvider({ children }) {
  const [items, setItems] = useState([])
  const [flash, setFlash] = useState(null)

  const toggle = useCallback((id) => {
    setItems((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
  }, [])

  const add = useCallback((id) => {
    setItems((list) => (list.includes(id) ? list : [...list, id]))
    const label = QUOTE_ITEMS.find((x) => x.id === id)?.label ?? id
    setFlash({ label, key: Date.now() })
  }, [])

  const value = useMemo(
    () => ({ items, toggle, add, has: (id) => items.includes(id), flash, clearFlash: () => setFlash(null) }),
    [items, toggle, add, flash],
  )
  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  return useContext(QuoteContext)
}

export function scrollTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
