import { useGLTF } from '@react-three/drei'
import { useEffect, useMemo } from 'react'
import { Box3 } from 'three'
import type { Group, Mesh, MeshStandardMaterial } from 'three'
import { SkeletonUtils } from 'three-stdlib'
import type { AstronautState } from '@/simulation/types'
import { computeNormalization } from './normalize'

export const ASTRONAUT_GLB_URL = '/assets/models/astronauts/astronaut.glb'

const HIGHLIGHT = '#ffaa33'
const CONTROL = '#6fa9ff'

interface Props {
  accentColor: string
  isSelected: boolean
  isControlled: boolean
  state: AstronautState
  /** Target height in scene units. Interior ≈ 1.15, EVA ≈ 0.8 (exaggerated). */
  height?: number
}

function setEmissive(clone: Group, color: string, intensity: number) {
  clone.traverse((o) => {
    const mesh = o as Mesh
    if (!mesh.isMesh) return
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    for (const m of mats) {
      if ('emissive' in m) {
        const std = m as MeshStandardMaterial
        std.emissive.set(color)
        std.emissiveIntensity = intensity
      }
    }
  })
}

export default function AstronautGLB({
  accentColor,
  isSelected,
  isControlled,
  state,
  height = 1.15,
}: Props) {
  const { scene } = useGLTF(ASTRONAUT_GLB_URL)

  // Clone once per instance (materials cloned too, so highlights don't leak
  // between astronauts), then normalise: target height, centred, feet at y=0.
  const clone = useMemo(() => {
    const c = SkeletonUtils.clone(scene) as Group
    const box = new Box3().setFromObject(c)
    const { scale, centerX, centerZ, minY } = computeNormalization(box, height)
    c.scale.setScalar(scale)
    c.position.set(-centerX * scale, -minY * scale, -centerZ * scale)
    c.traverse((o) => {
      const mesh = o as Mesh
      if (!mesh.isMesh) return
      mesh.material = Array.isArray(mesh.material)
        ? mesh.material.map((m) => m.clone())
        : mesh.material.clone()
      mesh.castShadow = true
    })
    return c
  }, [scene, height])

  useEffect(() => {
    const emissive = isControlled ? CONTROL : isSelected ? HIGHLIGHT : '#000000'
    const intensity = isControlled ? 0.55 : isSelected ? 0.4 : 0
    setEmissive(clone, emissive, intensity)
  }, [clone, isSelected, isControlled])

  return (
    <group>
      <primitive object={clone} />

      {/* Selection / control ring */}
      {(isSelected || isControlled) && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.42, 0.52, 32]} />
          <meshBasicMaterial
            color={isControlled ? CONTROL : HIGHLIGHT}
            transparent
            opacity={0.85}
          />
        </mesh>
      )}

      {/* WORKING indicator dot above head */}
      {state === 'WORKING' && (
        <mesh position={[0, height + 0.18, 0]}>
          <circleGeometry args={[0.05, 12]} />
          <meshBasicMaterial color="#ffcc66" />
        </mesh>
      )}

      {/* Per-astronaut accent marker (keeps sim identity readable) */}
      <mesh position={[0, height * 0.62, 0.16]}>
        <boxGeometry args={[0.14, 0.09, 0.02]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.25}
          roughness={0.5}
        />
      </mesh>
    </group>
  )
}

// Warm the GLB cache at module load so the first astronaut doesn't flash.
useGLTF.preload(ASTRONAUT_GLB_URL)
