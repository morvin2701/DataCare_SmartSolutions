import { lazy, Suspense, useEffect, useState } from 'react'
import { prefersReducedMotion } from '../hooks.js'
import { useJourney } from './useJourney.js'

const SceneCanvas = lazy(() => import('../scene/SceneCanvas.jsx'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/* The fixed layer behind the page. On the server and before hydration it is
   an empty div; on the client, when WebGL is there and motion is welcome, the
   3D showroom loads into it. Otherwise html.no-3d turns on plain section
   backgrounds and the page stays a normal scrolling page. */
export function SceneMount() {
  const [on, setOn] = useState(false)
  useJourney()
  useEffect(() => {
    const ok = !prefersReducedMotion() && hasWebGL()
    document.documentElement.classList.toggle('no-3d', !ok)
    if (ok) setOn(true)
    else window.__sceneReady = true
  }, [])
  return (
    <div className="scene" aria-hidden="true">
      {on && (
        <Suspense fallback={null}>
          <SceneCanvas />
        </Suspense>
      )}
    </div>
  )
}
