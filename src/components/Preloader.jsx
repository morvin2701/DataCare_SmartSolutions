import { useEffect, useState } from 'react'
import { LogoMark } from './Icons.jsx'

/* A short navy fade shown while the 3D bundle loads: the logo mark and the
   name, nothing more. It lifts as soon as the scene has drawn its first
   frame, or after 1.5 s at most. index.html adds html.is-loading before
   first paint (not with reduced motion); without that class this renders
   nothing. */

const MAX = 1500

export function Preloader() {
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const html = document.documentElement
    if (!html.classList.contains('is-loading')) {
      setGone(true)
      return
    }
    let done = false
    let timer = 0
    const leave = () => {
      if (done) return
      done = true
      clearTimeout(timer)
      html.classList.remove('is-loading')
      html.classList.add('is-loaded')
      window.dispatchEvent(new Event('dc:ready'))
      setTimeout(() => setGone(true), 700)
    }
    if (window.__sceneReady) leave()
    else {
      window.addEventListener('dc:scene', leave, { once: true })
      timer = setTimeout(leave, MAX)
    }
    return () => {
      window.removeEventListener('dc:scene', leave)
      clearTimeout(timer)
    }
  }, [])

  if (gone) return null
  return (
    <div className="loader" aria-hidden="true">
      <div className="ld-center">
        <span className="ld-mark">
          <LogoMark className="ld-mark-svg" />
        </span>
        <p className="ld-name">
          Data<span>Care</span> <small>Smart Solutions</small>
        </p>
      </div>
    </div>
  )
}
