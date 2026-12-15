import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { journey } from './store.js'
import { clamp, slotPos, HERO, PLACES } from './util.js'

/* The camera path: one keyframe per section (and a few in between), each
   a position and a point to look at, placed along j. Scroll moves the camera
   along this path; the move between two keyframes is the section change. */
const hero = slotPos(HERO)
const K = (j, pos, look) => ({ j, pos: new THREE.Vector3(...pos), look: new THREE.Vector3(...look) })
const KEYS = [
  K(0.0, [2.4, 2.1, 3.2], [0, 0.95, 0]), // 0 intro: wide three-quarter view of the tray
  K(0.9, [1.7, 1.7, 2.3], [0, 0.95, 0]), //   slow push-in
  K(1.5, [-0.15, 1.38, 0.72], [hero[0] + 0.18, hero[1], hero[2]]), // 1 tag: down at one ring
  K(2.5, [-1.25, 2.35, 2.0], [-1.05, 0.9, 0]), // 2 count: over the tray, tray to the right of the copy
  K(3.5, [1.9, 2.0, 2.3], [2.2, 0.95, 0.1]), // 3 bill: the billing pad, right of the copy
  K(4.5, [2.3, 1.4, 1.2], [PLACES.phone[0], PLACES.phone[1] + 0.05, PLACES.phone[2]]), // 4 software: the phone
  K(5.5, [0.05, 5.8, 0.6], [0, 0.9, 0]), // 5 why: top-down
  K(6.5, [0.9, 1.7, 5.3], [0, 0.8, PLACES.plinth[2]]), // 6 products: the plinth
  K(7.0, [-4.5, 1.7, 1.2], [-4, 1, PLACES.markersZ]), // 7 solutions: glide along the showroom
  K(7.95, [4.5, 1.7, 1.2], [4, 1, PLACES.markersZ]),
  K(8.5, [PLACES.rail[0], 1.6, PLACES.rail[2] + 1.3], [PLACES.rail[0], PLACES.rail[1] - 0.08, PLACES.rail[2]]), // 8 tags: the rail
  K(9.5, [0, 1.6, PLACES.stationsZ + 2.6], [0, 0.7, PLACES.stationsZ]), // 9 process: four stations
  K(10.5, [1.3, 1.6, 2.2], [0, 0.95, 0]), // 10 about: the tray under its case
  K(11.5, [0, 4.5, 9.5], [0, 0.8, 0]), // 11 enquiry: far back
  K(12.5, [0, 5.2, 11], [0, 0.8, 0]),
]

export function Rig() {
  const { camera } = useThree()
  const pos = useRef(new THREE.Vector3()).current
  const look = useRef(new THREE.Vector3()).current
  const dir = useRef(new THREE.Vector3()).current
  const fov = useRef(0)

  useFrame((state) => {
    const j = journey.j
    let i = 0
    while (i < KEYS.length - 2 && j > KEYS[i + 1].j) i++
    const a = KEYS[i]
    const b = KEYS[i + 1]
    let t = clamp((j - a.j) / (b.j - a.j))
    t = t * t * (3 - 2 * t)
    pos.lerpVectors(a.pos, b.pos, t)
    look.lerpVectors(a.look, b.look, t)

    const aspect = state.size.width / Math.max(1, state.size.height)
    if (journey.phone || aspect < 0.9) {
      // Narrow screens: pull back and keep the subject in the upper half.
      dir.subVectors(pos, look)
      pos.copy(look).addScaledVector(dir, aspect < 0.7 ? 1.7 : 1.4)
      look.y -= 0.28
    }
    const want = aspect < 0.9 ? 44 : 36
    if (fov.current !== want) {
      fov.current = want
      camera.fov = want
      camera.updateProjectionMatrix()
    }

    if (!journey.still) {
      const tm = state.clock.elapsedTime
      pos.x += Math.sin(tm * 0.47) * 0.035
      pos.y += Math.cos(tm * 0.36) * 0.025
    }
    camera.position.copy(pos)
    camera.lookAt(look)
  })
  return null
}
