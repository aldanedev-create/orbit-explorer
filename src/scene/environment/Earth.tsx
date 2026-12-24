import { useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Mesh } from 'three'

const EARTH_RADIUS = 10
const AXIAL_TILT = (23.5 * Math.PI) / 180

export default function Earth() {
  const ref = useRef<Mesh>(null)
  const texture = useTexture('/assets/textures/earth/earth_atmos_2048.jpg')

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.05
  })

  return (
    <mesh ref={ref} rotation={[0, 0, AXIAL_TILT]}>
      <sphereGeometry args={[EARTH_RADIUS, 64, 64]} />
      <meshStandardMaterial map={texture} roughness={0.9} metalness={0} />
    </mesh>
  )
}

export function EarthLoading() {
  return (
    <mesh>
      <sphereGeometry args={[EARTH_RADIUS, 32, 32]} />
      <meshBasicMaterial color="#1a3a5c" />
    </mesh>
  )
}
