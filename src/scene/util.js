import * as THREE from 'three'

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
export const lerp = (a, b, t) => a + (b - a) * t
/* Moves v towards target by a fraction each frame, frame-rate independent. */
export const damp = (v, target, k, dt) => THREE.MathUtils.damp(v, target, k, dt)

/* The tray: a 6 x 4 grid of pieces on the counter, one slot empty. */
export const COLS = 6
export const ROWS = 4
export const EMPTY = 15
export const TRAY_Y = 0.98
export const slotPos = (i) => {
  const col = i % COLS
  const row = Math.floor(i / COLS)
  return [-0.6 + col * 0.24, TRAY_Y, -0.33 + row * 0.22]
}
/* 0 ring with stone, 1 plain ring, 2 bangle, 3 pendant */
export const pieceType = (i) => [0, 1, 2, 0, 3, 1][(i + Math.floor(i / COLS)) % 6]
export const HERO = 0 // the ring that gets the first tag and goes to the bill
export const FIND = 20 // the piece the app finds

/* Where things stand in the showroom (metres, counter at the origin). */
export const PLACES = {
  pad: [3.0, 0.93, 0.1],
  phone: [2.45, 1.02, 0.45],
  plinth: [0, 0, 3.2],
  rail: [2.6, 1.55, -3.9],
  stationsZ: -3.2,
  markersZ: -1.4,
}

export const GOLD = '#d9a63a'
export const GOLD_SOFT = '#f3d886'
export const BLUE = '#1d5fd0'
export const LIGHT = '#98b7ec'
export const NAVY = '#0e2b4b'
export const NAVY_DEEP = '#091d34'
export const PALE = '#eef2f8'
export const OK = '#2fd27a'
export const RED = '#ff4d4d'

/* Shared materials, created once. */
export const gold = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.25 })
export const goldDull = new THREE.MeshStandardMaterial({ color: '#b98a2e', metalness: 1, roughness: 0.4 })
export const stone = new THREE.MeshStandardMaterial({ color: '#dff3ff', metalness: 0.2, roughness: 0.05, emissive: '#5fa4ff', emissiveIntensity: 0.25 })
export const velvet = new THREE.MeshStandardMaterial({ color: '#2a1b3d', roughness: 0.95, metalness: 0 })
export const counter = new THREE.MeshStandardMaterial({ color: '#153256', roughness: 0.55, metalness: 0.1 })
export const counterTop = new THREE.MeshStandardMaterial({ color: '#1d3f69', roughness: 0.35, metalness: 0.2 })
export const dark = new THREE.MeshStandardMaterial({ color: '#1b2638', roughness: 0.6, metalness: 0.2 })
export const grey = new THREE.MeshStandardMaterial({ color: '#8c97a8', roughness: 0.5, metalness: 0.3 })
export const white = new THREE.MeshStandardMaterial({ color: '#f4f6fa', roughness: 0.6, metalness: 0 })
export const screenMat = new THREE.MeshBasicMaterial({ color: BLUE })
