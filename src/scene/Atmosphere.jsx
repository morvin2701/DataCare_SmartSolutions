import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { journey, stageA } from './store.js'
import { smooth, NAVY_DEEP, PALE } from './util.js'

/* Background and fog follow the section: dark navy for dark sections, pale
   for light ones, blended across the section change. The last section dims
   the lights. Themes listed per stage, in page order. */
const THEMES = ['dark', 'dark', 'light', 'light', 'dark', 'dark', 'dark', 'dark', 'light', 'light', 'dark', 'dark']
const DARK = new THREE.Color(NAVY_DEEP)
const LIGHT = new THREE.Color(PALE)

export function Atmosphere({ lights, bg }) {
  const { scene } = useThree()
  const col = useRef(new THREE.Color()).current
  const a = useRef(new THREE.Color()).current
  const b = useRef(new THREE.Color()).current

  useEffect(() => {
    scene.background = new THREE.Color(NAVY_DEEP)
    scene.fog = new THREE.Fog(NAVY_DEEP, 5, 17)
    return () => {
      scene.fog = null
    }
  }, [scene])

  useFrame(() => {
    const j = journey.j
    const k = Math.round(j)
    const t = smooth(-0.22, 0.22, j - k)
    const tA = THEMES[Math.max(0, Math.min(THEMES.length - 1, k - 1))]
    const tB = THEMES[Math.max(0, Math.min(THEMES.length - 1, k))]
    a.copy(tA === 'light' ? LIGHT : DARK)
    b.copy(tB === 'light' ? LIGHT : DARK)
    col.copy(a).lerp(b, t)
    // The closing section fades the room down.
    const dim = 1 - 0.55 * smooth(0.05, 0.6, stageA(11))
    col.multiplyScalar(0.65 + 0.35 * dim)
    scene.background.copy(col)
    scene.fog.color.copy(col)
    if (bg) bg.current.copy(col)
    if (lights?.current) {
      const { key, rim, amb } = lights.current
      if (key) key.intensity = 2.4 * dim
      if (rim) rim.intensity = 1.5 * dim
      if (amb) amb.intensity = (tB === 'light' ? 1.3 : 0.6) * dim
    }
  })
  return null
}
