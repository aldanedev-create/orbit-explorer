import { Suspense, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { useAppStore } from '@/store/app.store'
import AstronautGLB from '@/scene/astronauts/AstronautGLB'
import AstronautModel from '@/scene/astronauts/AstronautModel'
import GLBErrorBoundary from '@/components/feedback/GLBErrorBoundary'
import { ISS_POSITION } from './stationPlacement'

interface EVAConfig {
  id: string
  /** Offset from ISS_POSITION (world = ISS_POSITION + offset). */
  offset: [number, number, number]
  accentColor: string
  phase: number
  bobAmp: number
}

const EVA_ASTRONAUTS: EVAConfig[] = [
  { id: 'eva-1', offset: [6.5, 1.0, 2.0], accentColor: '#e0784a', phase: 0.0, bobAmp: 0.14 },
  { id: 'eva-2', offset: [-6.2, 0.2, -2.5], accentColor: '#5a9a5a', phase: 2.1, bobAmp: 0.11 },
  { id: 'eva-3', offset: [0.8, -2.2, 3.8], accentColor: '#5a7ac8', phase: 4.2, bobAmp: 0.12 },
]

/** Exaggerated for visibility at orbit distance — not to scale. */
const EVA_HEIGHT = 0.8

function EvaAstronaut({ config }: { config: EVAConfig }) {
  const groupRef = useRef<Group>(null)
  const selectComponent = useAppStore((s) => s.selectComponent)
  const selectedId = useAppStore((s) => s.selectedComponentId)
  const isSelected = selectedId === config.id

  const base: [number, number, number] = [
    ISS_POSITION[0] + config.offset[0],
    ISS_POSITION[1] + config.offset[1],
    ISS_POSITION[2] + config.offset[2],
  ]

  useFrame((stateThree) => {
    const g = groupRef.current
    if (!g) return
    const t = stateThree.clock.elapsedTime
    // Gentle bob + small drift + slow yaw/roll — simulated EVA float.
    g.position.y = base[1] + Math.sin(t * 0.6 + config.phase) * config.bobAmp
    g.position.x = base[0] + Math.sin(t * 0.25 + config.phase * 1.7) * 0.15
    g.position.z = base[2] + Math.cos(t * 0.2 + config.phase) * 0.15
    g.rotation.y = t * 0.2 + config.phase
    g.rotation.z = Math.sin(t * 0.4 + config.phase) * 0.1
  })

  const fallback = (
    <AstronautModel
      accentColor={config.accentColor}
      isSelected={isSelected}
      isControlled={false}
      state="FLOATING"
    />
  )

  return (
    <group
      ref={groupRef}
      position={base}
      onClick={(e) => {
        e.stopPropagation()
        selectComponent(config.id, base)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
      }}
    >
      <GLBErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <AstronautGLB
            accentColor={config.accentColor}
            isSelected={isSelected}
            isControlled={false}
            state="FLOATING"
            height={EVA_HEIGHT}
          />
        </Suspense>
      </GLBErrorBoundary>
    </group>
  )
}

export default function ExteriorAstronauts() {
  return (
    <group name="eva-astronauts">
      {EVA_ASTRONAUTS.map((c) => (
        <EvaAstronaut key={c.id} config={c} />
      ))}
    </group>
  )
}
