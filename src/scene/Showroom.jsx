import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { journey, stageA } from './store.js'
import {
  clamp, smooth, lerp, damp,
  COLS, ROWS, EMPTY, TRAY_Y, slotPos, pieceType, HERO, FIND, PLACES,
  GOLD, GOLD_SOFT, BLUE, OK, RED, NAVY_DEEP,
  gold, goldDull, stone, velvet, counter, counterTop, dark, grey, white, screenMat,
} from './util.js'

/* The showroom. Every object is a small component so a .glb from
   /public/models can later replace its primitives without touching the
   animation, which reads the journey store inside useFrame. */

const SLOTS = Array.from({ length: COLS * ROWS }, (_, i) => i).filter((i) => i !== EMPTY)
const V = () => new THREE.Vector3()
const M = new THREE.Matrix4()
const Q = new THREE.Quaternion()
const S = new THREE.Vector3()
const P = new THREE.Vector3()
const E = new THREE.Euler()
const setAt = (mesh, idx, pos, rot, scale) => {
  E.set(rot[0], rot[1], rot[2])
  Q.setFromEuler(E)
  S.setScalar(scale)
  P.set(pos[0], pos[1], pos[2])
  M.compose(P, Q, S)
  mesh.setMatrixAt(idx, M)
}

/* ---------- Furniture ---------- */

function Floor({ bg }) {
  const ref = useRef()
  useFrame(() => {
    if (ref.current && bg?.current) ref.current.material.color.copy(bg.current).multiplyScalar(0.9)
  })
  return (
    <mesh ref={ref} rotation-x={-Math.PI / 2} position-y={-0.001}>
      <planeGeometry args={[60, 60]} />
      <meshStandardMaterial color={NAVY_DEEP} roughness={0.85} metalness={0.05} />
    </mesh>
  )
}

function Counter() {
  return (
    <group>
      <mesh position={[0, 0.44, 0]} material={counter}>
        <boxGeometry args={[2.4, 0.88, 1.2]} />
      </mesh>
      <mesh position={[0, 0.905, 0]} material={counterTop}>
        <boxGeometry args={[2.5, 0.05, 1.3]} />
      </mesh>
      {/* velvet tray */}
      <mesh position={[0, 0.945, 0]} material={velvet}>
        <boxGeometry args={[1.76, 0.05, 1.14]} />
      </mesh>
      <mesh position={[0, 0.955, 0]} material={goldDull}>
        <boxGeometry args={[1.8, 0.012, 1.18]} />
      </mesh>
      <mesh position={[0, 0.962, 0]} material={velvet}>
        <boxGeometry args={[1.7, 0.012, 1.08]} />
      </mesh>
    </group>
  )
}

function TaggingDesk() {
  return (
    <group position={[-3, 0, -0.4]}>
      <mesh position={[0, 0.42, 0]} material={counter}>
        <boxGeometry args={[1.3, 0.84, 0.8]} />
      </mesh>
      <mesh position={[0, 0.86, 0]} material={counterTop}>
        <boxGeometry args={[1.36, 0.04, 0.86]} />
      </mesh>
      {/* tag printer */}
      <mesh position={[-0.2, 1.0, 0]} material={grey}>
        <boxGeometry args={[0.36, 0.24, 0.3]} />
      </mesh>
      <mesh position={[-0.2, 1.125, 0.03]} material={dark}>
        <boxGeometry args={[0.3, 0.02, 0.18]} />
      </mesh>
      <mesh position={[-0.2, 0.96, 0.17]} material={white}>
        <boxGeometry args={[0.1, 0.03, 0.04]} />
      </mesh>
      {/* label roll */}
      <mesh position={[0.3, 0.96, -0.05]} rotation-z={Math.PI / 2} material={white}>
        <cylinderGeometry args={[0.08, 0.08, 0.1, 24]} />
      </mesh>
      <mesh position={[0.3, 0.96, -0.05]} rotation-z={Math.PI / 2} material={dark}>
        <cylinderGeometry args={[0.025, 0.025, 0.12, 12]} />
      </mesh>
    </group>
  )
}

function BillingCounter({ lit }) {
  const padRef = useRef()
  const scrRef = useRef()
  useFrame((_, dt) => {
    if (!padRef.current) return
    const l = lit.current
    padRef.current.material.emissiveIntensity = damp(padRef.current.material.emissiveIntensity, l * 1.4, 6, dt)
    scrRef.current.material.color.lerp(l > 0.5 ? new THREE.Color(BLUE) : new THREE.Color('#1b2a44'), 1 - Math.exp(-6 * dt))
  })
  return (
    <group position={[3, 0, -0.05]}>
      <mesh position={[0, 0.44, 0]} material={counter}>
        <boxGeometry args={[1.6, 0.88, 1.0]} />
      </mesh>
      <mesh position={[0, 0.905, 0]} material={counterTop}>
        <boxGeometry args={[1.66, 0.05, 1.06]} />
      </mesh>
      {/* reader pad */}
      <mesh ref={padRef} position={[0, 0.945, 0.15]}>
        <boxGeometry args={[0.5, 0.03, 0.36]} />
        <meshStandardMaterial color="#1b2a44" roughness={0.4} emissive={BLUE} emissiveIntensity={0} />
      </mesh>
      {/* screen */}
      <group position={[0.35, 1.2, -0.3]} rotation={[-0.25, -0.35, 0]}>
        <mesh material={dark}>
          <boxGeometry args={[0.46, 0.3, 0.02]} />
        </mesh>
        <mesh ref={scrRef} position-z={0.011}>
          <planeGeometry args={[0.42, 0.26]} />
          <meshBasicMaterial color="#1b2a44" />
        </mesh>
        <mesh position={[0, -0.2, -0.02]} material={dark}>
          <boxGeometry args={[0.06, 0.12, 0.06]} />
        </mesh>
      </group>
    </group>
  )
}

function Vault() {
  return (
    <group position={[-4.2, 0, -3]}>
      <mesh position={[0, 0.9, 0]} material={counter}>
        <boxGeometry args={[1.2, 1.8, 0.5]} />
      </mesh>
      {[0.55, 1.05, 1.55].map((y) => (
        <mesh key={y} position={[0, y, 0.02]} material={counterTop}>
          <boxGeometry args={[1.1, 0.03, 0.46]} />
        </mesh>
      ))}
      {[0.55, 1.05, 1.55].flatMap((y) =>
        [-0.32, 0, 0.32].map((x) => (
          <group key={`${x}${y}`} position={[x, y + 0.1, 0.08]}>
            <mesh material={white}>
              <boxGeometry args={[0.22, 0.17, 0.08]} />
            </mesh>
            <mesh position={[0.07, 0.02, 0.045]}>
              <planeGeometry args={[0.06, 0.035]} />
              <meshStandardMaterial color={GOLD_SOFT} />
            </mesh>
          </group>
        )),
      )}
    </group>
  )
}

/* ---------- The tray of pieces, their tags, and everything that happens to them ---------- */

const ringGeo = new THREE.TorusGeometry(0.052, 0.013, 12, 36)
const bangleGeo = new THREE.TorusGeometry(0.085, 0.009, 10, 48)
const stoneGeo = new THREE.OctahedronGeometry(0.02)
const pendantGeo = new THREE.OctahedronGeometry(0.03)
const haloGeo = new THREE.SphereGeometry(0.1, 12, 10)
const tagGeo = new THREE.PlaneGeometry(0.05, 0.03)
const RINGS = SLOTS.filter((i) => pieceType(i) < 2)
const BANGLES = SLOTS.filter((i) => pieceType(i) === 2)
const PENDANTS = SLOTS.filter((i) => pieceType(i) === 3)
const STONES = SLOTS.filter((i) => pieceType(i) === 0 || pieceType(i) === 3)
const WHITE = new THREE.Color('#ffffff')
const GREEN = new THREE.Color(OK)
const C = new THREE.Color()

function Tray({ padLit }) {
  const rings = useRef()
  const bangles = useRef()
  const pendants = useRef()
  const stones = useRef()
  const halos = useRef()
  const tags = useRef()
  const heroTag = useRef()
  const thread = useRef()
  const gun = useRef()
  const beam = useRef()
  const missing = useRef()
  const findBeam = useRef()
  const state = useRef({ miss: 0, find: 0 }).current
  const hero = slotPos(HERO)
  const findPos = slotPos(FIND)
  const tmp = useMemo(() => ({ a: V(), b: V(), c: V() }), [])

  useEffect(() => {
    // Instances that never move get their matrix once.
    tags.current.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    for (let k = 0; k < SLOTS.length; k++) tags.current.setColorAt(k, WHITE)
    tags.current.instanceColor.needsUpdate = true
  }, [])

  useFrame((st, dt) => {
    const j = journey.j
    const a1 = stageA(1) // tag
    const a2 = stageA(2) // count
    const a3 = stageA(3) // bill
    const a4 = stageA(4) // software
    const t = st.clock.elapsedTime

    // Count: the gun lifts off the counter and sweeps the tray.
    const lift = smooth(0, 0.12, a2) * (1 - smooth(0.8, 0.95, a2))
    const gx = lerp(-1.05, 1.05, smooth(0.12, 0.78, a2))
    if (gun.current) {
      gun.current.position.set(lerp(1.08, gx, lift), lerp(0.99, 1.42, lift), lerp(0.46, 0, lift))
      gun.current.rotation.set(lerp(0, -0.15, lift), lerp(0.7, 0, lift), 0)
      beam.current.material.opacity = 0.22 * lift
      beam.current.position.set(gx, 1.19, 0)
      beam.current.visible = lift > 0.01
    }

    // Bill: the hero ring arcs from the tray to the pad.
    const bt = smooth(0.08, 0.62, a3)
    padLit.current = smooth(0.55, 0.7, a3)

    // Software: which app tab is up (only while that section is on screen).
    const onScreen = (journey.stages[4]?.vis ?? 0) > 0.1
    const tab = !onScreen ? -1 : Math.min(2, Math.floor(a4 * 3))
    state.miss = damp(state.miss, tab === 1 ? 1 : 0, 5, dt)
    state.find = damp(state.find, tab === 2 ? 1 : 0, 5, dt)

    let ri = 0, bi = 0, pi = 0, si = 0
    for (let k = 0; k < SLOTS.length; k++) {
      const i = SLOTS[k]
      const type = pieceType(i)
      const [x0, y0, z0] = slotPos(i)
      let x = x0, y = y0, z = z0
      // the sweep: pieces near the beam glow and lift a touch
      const glow = lift * (1 - smooth(0.05, 0.22, Math.abs(gx - x0)))
      y += glow * 0.03
      if (i === HERO) {
        x = lerp(x0, PLACES.pad[0], bt)
        y = lerp(y0, PLACES.pad[1] + 0.02, bt) + Math.sin(bt * Math.PI) * 0.45
        z = lerp(z0, PLACES.pad[2] + 0.15, bt)
      }
      const spin = j * 0.9 + i * 0.37
      if (type < 2) {
        setAt(rings.current, ri++, [x, y + 0.052, z], [0, spin, 0], 1)
      } else if (type === 2) {
        setAt(bangles.current, bi++, [x, y + 0.009, z], [Math.PI / 2 + 0.08, 0, spin * 0.2], 1)
      } else {
        setAt(pendants.current, pi++, [x, y + 0.045, z], [0, spin, 0], 1)
        pendants.current.setMatrixAt(pi - 1, M.scale(S.set(1, 1.5, 1)))
      }
      if (type === 0) setAt(stones.current, si++, [x, y + 0.052 + 0.062, z], [0, spin, 0], 1)
      else if (type === 3) setAt(stones.current, si++, [x, y + 0.045 + 0.055, z], [0, spin, 0], 0.5)
      // halo
      setAt(halos.current, k, [x, y + 0.05, z], [0, 0, 0], glow)
      // tag: pops on during chapter 1, turns green as the beam passes, leaves the hero at billing
      const order = (i % COLS) + Math.floor(i / COLS) * 0.5
      let w = i === HERO ? smooth(0.48, 0.52, a1) : smooth(0.5 + order * 0.045, 0.58 + order * 0.045, a1)
      if (i === HERO) w *= 1 - smooth(0.68, 0.82, a3)
      const pop = w * (1 + 0.5 * Math.sin(w * Math.PI))
      setAt(tags.current, k, [x + 0.07, y + 0.035, z + 0.02], [0, -0.35, 0], pop)
      const green = smooth(x0 - 0.06, x0 + 0.04, gx) * smooth(0, 0.12, a2)
      C.copy(WHITE).lerp(GREEN, green)
      tags.current.setColorAt(k, C)
    }
    rings.current.instanceMatrix.needsUpdate = true
    bangles.current.instanceMatrix.needsUpdate = true
    pendants.current.instanceMatrix.needsUpdate = true
    stones.current.instanceMatrix.needsUpdate = true
    halos.current.instanceMatrix.needsUpdate = true
    tags.current.instanceMatrix.needsUpdate = true
    tags.current.instanceColor.needsUpdate = true

    // The first tag swings in on a thread and attaches to the hero ring.
    if (heroTag.current) {
      const s = smooth(0, 0.5, a1)
      const show = a1 > 0.001 && a1 < 0.5
      heroTag.current.visible = show
      thread.current.visible = show
      if (show) {
        const px = hero[0] + 0.07
        const py = lerp(1.75, hero[1] + 0.035, s)
        const pz = hero[2] + 0.02
        const L = lerp(0.32, 0, s)
        const ang = Math.sin(a1 * 16) * (1 - s) * 0.55 + 0.35 * (1 - s)
        const tx = px + Math.sin(ang) * L
        const ty = py - Math.cos(ang) * L
        heroTag.current.position.set(tx, ty, pz)
        heroTag.current.rotation.set(0, -0.35, ang)
        thread.current.position.set((px + tx) / 2, (py + ty) / 2 + 0.3, pz)
        thread.current.rotation.set(0, 0, ang)
        thread.current.scale.set(1, L + 0.6, 1)
      }
    }

    // Missing: the empty slot pulses red while the app shows that tab.
    if (missing.current) {
      const [ex, , ez] = slotPos(EMPTY)
      const pulse = 0.7 + 0.3 * Math.sin(t * 4)
      missing.current.position.set(ex, TRAY_Y + 0.004, ez)
      missing.current.scale.setScalar(Math.max(0.001, state.miss * pulse))
      missing.current.material.opacity = 0.75 * state.miss
      missing.current.visible = state.miss > 0.01
    }
    // Find: a beam from the phone points at one piece.
    if (findBeam.current) {
      const a = tmp.a.set(PLACES.phone[0], PLACES.phone[1] + 0.08, PLACES.phone[2])
      const b = tmp.b.set(findPos[0], findPos[1] + 0.05, findPos[2])
      const mid = tmp.c.addVectors(a, b).multiplyScalar(0.5)
      findBeam.current.position.copy(mid)
      findBeam.current.scale.set(1, a.distanceTo(b), 1)
      findBeam.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize())
      findBeam.current.material.opacity = 0.5 * state.find
      findBeam.current.visible = state.find > 0.01
    }
  })

  return (
    <group>
      <instancedMesh ref={rings} args={[ringGeo, gold, RINGS.length]} />
      <instancedMesh ref={bangles} args={[bangleGeo, gold, BANGLES.length]} />
      <instancedMesh ref={pendants} args={[pendantGeo, gold, PENDANTS.length]} />
      <instancedMesh ref={stones} args={[stoneGeo, stone, STONES.length]} />
      <instancedMesh ref={halos} args={[haloGeo, undefined, SLOTS.length]}>
        <meshBasicMaterial color={BLUE} transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
      </instancedMesh>
      <instancedMesh ref={tags} args={[tagGeo, undefined, SLOTS.length]}>
        <meshStandardMaterial color="#ffffff" roughness={0.6} side={THREE.DoubleSide} />
      </instancedMesh>

      <mesh ref={heroTag} visible={false} material={white} geometry={tagGeo} />
      <mesh ref={thread} visible={false}>
        <cylinderGeometry args={[0.0015, 0.0015, 1, 6]} />
        <meshBasicMaterial color={GOLD_SOFT} />
      </mesh>

      <Gun ref={gun} />
      <mesh ref={beam} visible={false}>
        <boxGeometry args={[0.07, 0.46, 1.12]} />
        <meshBasicMaterial color="#6aa8ff" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      <mesh ref={missing} rotation-x={-Math.PI / 2} visible={false}>
        <circleGeometry args={[0.09, 24]} />
        <meshBasicMaterial color={RED} transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={findBeam} visible={false}>
        <cylinderGeometry args={[0.006, 0.006, 1, 8]} />
        <meshBasicMaterial color="#6aa8ff" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  )
}

/* The handheld reader: body, grip, antenna plate. */
function Gun({ ref, scale = 1 }) {
  return (
    <group ref={ref} scale={scale}>
      <mesh material={dark}>
        <boxGeometry args={[0.15, 0.07, 0.3]} />
      </mesh>
      <mesh position={[0, -0.09, 0.06]} rotation-x={0.25} material={dark}>
        <boxGeometry args={[0.06, 0.15, 0.07]} />
      </mesh>
      <mesh position={[0, 0.005, -0.19]} material={grey}>
        <boxGeometry args={[0.2, 0.05, 0.1]} />
      </mesh>
      <mesh position={[0, 0.04, 0.05]}>
        <planeGeometry args={[0.09, 0.14]} />
        <meshBasicMaterial color={BLUE} />
      </mesh>
    </group>
  )
}

/* The phone on its stand at the billing counter; its screen follows the app tab. */
function Phone() {
  const scr = useRef()
  const col = useRef(new THREE.Color(BLUE)).current
  const target = useRef(new THREE.Color()).current
  useFrame((_, dt) => {
    const a4 = stageA(4)
    const onScreen = (journey.stages[4]?.vis ?? 0) > 0.1
    const tab = onScreen ? Math.min(2, Math.floor(a4 * 3)) : 0
    target.set(tab === 1 ? '#c0392b' : tab === 2 ? OK : BLUE)
    col.lerp(target, 1 - Math.exp(-5 * dt))
    if (scr.current) scr.current.material.color.copy(col)
  })
  return (
    <group position={PLACES.phone} rotation={[-0.35, 0.4, 0]}>
      <mesh material={dark}>
        <boxGeometry args={[0.085, 0.17, 0.008]} />
      </mesh>
      <mesh ref={scr} position-z={0.0045}>
        <planeGeometry args={[0.074, 0.15]} />
        <meshBasicMaterial color={BLUE} />
      </mesh>
      <mesh position={[0, -0.09, -0.03]} rotation-x={0.35} material={grey}>
        <boxGeometry args={[0.06, 0.04, 0.09]} />
      </mesh>
    </group>
  )
}

/* ---------- Products on the plinth ---------- */

function HardTag() {
  return (
    <group>
      <mesh material={dark}>
        <boxGeometry args={[0.1, 0.17, 0.018]} />
      </mesh>
      <mesh position-y={0.11} material={grey}>
        <torusGeometry args={[0.03, 0.006, 8, 24]} />
      </mesh>
    </group>
  )
}
function SoftTag() {
  return (
    <group>
      <mesh material={white}>
        <boxGeometry args={[0.16, 0.09, 0.004]} />
      </mesh>
      <mesh position={[-0.045, 0, 0.003]}>
        <planeGeometry args={[0.05, 0.07]} />
        <meshStandardMaterial color={GOLD_SOFT} roughness={0.5} />
      </mesh>
      <mesh position={[0.03, 0.02, 0.003]} material={dark}>
        <planeGeometry args={[0.07, 0.008]} />
      </mesh>
      <mesh position={[0.03, -0.01, 0.003]} material={dark}>
        <planeGeometry args={[0.05, 0.008]} />
      </mesh>
    </group>
  )
}
function Printer() {
  return (
    <group>
      <mesh material={grey}>
        <boxGeometry args={[0.26, 0.17, 0.22]} />
      </mesh>
      <mesh position={[0, 0.09, 0.02]} material={dark}>
        <boxGeometry args={[0.22, 0.012, 0.14]} />
      </mesh>
      <mesh position={[0, -0.03, 0.115]} material={white}>
        <boxGeometry args={[0.12, 0.025, 0.02]} />
      </mesh>
    </group>
  )
}

function Plinth() {
  const groups = [useRef(), useRef(), useRef(), useRef()]
  const spot = useRef()
  const cur = useRef(0)
  useFrame((_, dt) => {
    const a6 = stageA(6)
    const j = journey.j
    groups.forEach((g, i) => {
      if (!g.current) return
      const w = smooth(0.36 + i * 0.075, 0.5 + i * 0.075, a6)
      const ang = Math.PI / 4 + (i * Math.PI) / 2
      g.current.position.set(Math.cos(ang) * 0.3, lerp(0.35, 0.97, w), Math.sin(ang) * 0.3)
      g.current.rotation.y = (1 - w) * Math.PI * 1.5 + j * 0.35 + ang
      g.current.visible = w > 0.001
    })
    if (spot.current) {
      const h = journey.hover
      cur.current = damp(cur.current, h >= 0 ? 1 : 0, 8, dt)
      spot.current.intensity = 14 * cur.current
      if (h >= 0 && groups[h].current) spot.current.target = groups[h].current
    }
  })
  return (
    <group position={PLACES.plinth}>
      <mesh position-y={0.4} material={counter}>
        <cylinderGeometry args={[0.55, 0.6, 0.8, 40]} />
      </mesh>
      <mesh position-y={0.805} material={goldDull}>
        <cylinderGeometry args={[0.56, 0.56, 0.012, 40]} />
      </mesh>
      <spotLight ref={spot} position={[0, 2.6, 0.6]} angle={0.32} penumbra={0.7} intensity={0} color="#fff1d6" distance={6} />
      <group ref={groups[0]}>
        <Gun scale={0.9} />
      </group>
      <group ref={groups[1]}>
        <HardTag />
      </group>
      <group ref={groups[2]}>
        <SoftTag />
      </group>
      <group ref={groups[3]}>
        <Printer />
      </group>
    </group>
  )
}

/* ---------- Six use-case markers along the showroom ---------- */

function Markers() {
  const refs = useRef([])
  useFrame(() => {
    const a7 = stageA(7)
    refs.current.forEach((m, i) => {
      if (!m) return
      const lit = smooth(0.1 + i * 0.13, 0.18 + i * 0.13, a7)
      m.material.emissiveIntensity = 0.15 + 2.4 * lit
      m.scale.setScalar(1 + 0.4 * lit)
    })
  })
  return (
    <group>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} ref={(el) => (refs.current[i] = el)} position={[-4 + i * 1.6, 1.75, PLACES.markersZ]}>
          <sphereGeometry args={[0.07, 20, 16]} />
          <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.15} metalness={0.6} roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- The tag rail: six label types side by side ---------- */

function TagRail() {
  const refs = useRef([])
  useFrame(() => {
    const a8 = stageA(8)
    refs.current.forEach((m, i) => {
      if (!m) return
      const w = smooth(0.1 + i * 0.11, 0.2 + i * 0.11, a8)
      m.position.z = 0.2 * w
      m.material.emissiveIntensity = 0.5 * w
      m.rotation.y = -0.15 * (1 - w)
    })
  })
  const kinds = [
    [0.1, 0.07], [0.14, 0.05], [0.11, 0.11], [0.07, 0.1], [0.12, 0.16], [0.08, 0.05],
  ]
  return (
    <group position={PLACES.rail}>
      <mesh material={goldDull}>
        <boxGeometry args={[1.7, 0.02, 0.02]} />
      </mesh>
      {kinds.map(([w, h], i) => (
        <group key={i} position={[-0.6 + i * 0.24, -0.1 - h / 2, 0]}>
          <mesh position-y={h / 2 + 0.04}>
            <cylinderGeometry args={[0.002, 0.002, 0.08, 6]} />
            <meshBasicMaterial color={GOLD_SOFT} />
          </mesh>
          <mesh ref={(el) => (refs.current[i] = el)}>
            <boxGeometry args={[w, h, 0.006]} />
            <meshStandardMaterial color="#f4f6fa" emissive="#ffffff" emissiveIntensity={0} roughness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ---------- Four stations and the line that joins them ---------- */

function Stations() {
  const line = useRef()
  const tops = useRef([])
  useFrame(() => {
    const a9 = stageA(9)
    const lt = smooth(0.08, 0.85, a9)
    if (line.current) {
      line.current.scale.x = Math.max(0.001, lt)
      line.current.position.x = -2.4 + 2.4 * lt
    }
    tops.current.forEach((m, i) => {
      if (!m) return
      const lit = smooth(i / 3 - 0.03, i / 3 + 0.04, lt)
      m.material.emissiveIntensity = 0.1 + 1.8 * lit
      m.rotation.y = lt * 3 + i
      m.position.y = 0.86 + lit * 0.06
    })
  })
  return (
    <group position-z={PLACES.stationsZ}>
      {[-2.4, -0.8, 0.8, 2.4].map((x, i) => (
        <group key={x} position-x={x}>
          <mesh position-y={0.35} material={counter}>
            <boxGeometry args={[0.34, 0.7, 0.34]} />
          </mesh>
          <mesh position-y={0.705} material={goldDull}>
            <boxGeometry args={[0.36, 0.01, 0.36]} />
          </mesh>
          <mesh ref={(el) => (tops.current[i] = el)} position-y={0.86}>
            <octahedronGeometry args={[0.09]} />
            <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.1} metalness={1} roughness={0.3} />
          </mesh>
        </group>
      ))}
      <mesh ref={line} position={[-2.4, 0.72, 0]}>
        <boxGeometry args={[4.8, 0.012, 0.012]} />
        <meshBasicMaterial color={GOLD_SOFT} />
      </mesh>
    </group>
  )
}

/* ---------- The glass case that closes over the tray ---------- */

const caseGeo = new THREE.BoxGeometry(2.0, 0.72, 1.4)
const caseEdges = new THREE.EdgesGeometry(caseGeo)
function DisplayCase() {
  const ref = useRef()
  useFrame(() => {
    const w = smooth(0.08, 0.7, stageA(10))
    if (ref.current) {
      ref.current.position.y = 0.96 + 0.36 + (1 - w) * 2.6
      ref.current.visible = w > 0.001
    }
  })
  return (
    <group ref={ref} visible={false}>
      <mesh geometry={caseGeo}>
        <meshPhysicalMaterial color="#cfe3ff" transparent opacity={0.14} roughness={0.05} metalness={0} depthWrite={false} />
      </mesh>
      <lineSegments geometry={caseEdges}>
        <lineBasicMaterial color={GOLD_SOFT} transparent opacity={0.8} />
      </lineSegments>
    </group>
  )
}

/* ---------- Dust ---------- */

function Dust({ count }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12
      arr[i * 3 + 1] = 0.2 + Math.random() * 3.4
      arr[i * 3 + 2] = -5 + Math.random() * 11
    }
    return arr
  }, [count])
  useFrame((_, dt) => {
    if (journey.still || !ref.current) return
    const p = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      let y = p.array[i * 3 + 1] + dt * 0.03
      if (y > 3.6) y = 0.2
      p.array[i * 3 + 1] = y
      p.array[i * 3] += Math.sin(i + y) * dt * 0.01
    }
    p.needsUpdate = true
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={GOLD_SOFT} size={0.022} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
    </points>
  )
}

/* ---------- Everything together ---------- */

export function Showroom({ lights, bg }) {
  const padLit = useRef(0)
  const ready = useRef(false)
  useFrame(() => {
    if (ready.current) return
    ready.current = true
    window.__sceneReady = true
    window.dispatchEvent(new Event('dc:scene'))
  })
  return (
    <group>
      <ambientLight ref={(el) => el && (lights.current.amb = el)} intensity={0.6} color="#dbe6ff" />
      <directionalLight ref={(el) => el && (lights.current.key = el)} position={[3, 5, 4]} intensity={2.4} color="#ffe3bd" />
      <directionalLight ref={(el) => el && (lights.current.rim = el)} position={[-4, 3, -4]} intensity={1.5} color="#7fb0ff" />

      <Floor bg={bg} />
      <Counter />
      <TaggingDesk />
      <BillingCounter lit={padLit} />
      <Vault />
      <Tray padLit={padLit} />
      <Phone />
      <Plinth />
      <Markers />
      <TagRail />
      <Stations />
      <DisplayCase />
      <Dust count={journey.phone ? 90 : 320} />
    </group>
  )
}
