import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { Showroom } from './Showroom.jsx'
import { Rig } from './Rig.jsx'
import { Atmosphere } from './Atmosphere.jsx'
import { journey } from './store.js'

/* The WebGL layer behind the page. Loaded lazily by SceneMount so the hero
   copy paints first. Rendering pauses while the tab is hidden. */
export default function SceneCanvas() {
  const [frameloop, setFrameloop] = useState('always')
  const lights = useRef({})
  const bg = useRef(new THREE.Color('#091d34'))
  useEffect(() => {
    const onVis = () => setFrameloop(document.hidden ? 'never' : 'always')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])
  const phone = journey.phone

  return (
    <Canvas
      dpr={[1, phone ? 1.5 : 2]}
      frameloop={frameloop}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false, stencil: false }}
      camera={{ fov: 36, near: 0.1, far: 60, position: [2.4, 2.1, 3.2] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
      }}
    >
      <Atmosphere lights={lights} bg={bg} />
      <Rig />
      <Environment resolution={phone ? 32 : 64} frames={1}>
        <Lightformer form="rect" intensity={3} color="#fff3dd" position={[0, 4, 0]} rotation-x={Math.PI / 2} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#9ec1ff" position={[-5, 2, -2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ffd9a3" position={[5, 1.5, 2]} rotation-y={-Math.PI / 2} scale={[4, 2, 1]} />
        <Lightformer form="ring" intensity={0.8} color="#ffffff" position={[0, 2, 6]} scale={[3, 3, 1]} />
      </Environment>
      <Showroom lights={lights} bg={bg} />
    </Canvas>
  )
}
