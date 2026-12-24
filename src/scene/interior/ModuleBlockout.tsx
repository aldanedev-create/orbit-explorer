import { BackSide } from 'three'
import { useAppStore } from '@/store/app.store'
import type { InteriorModule } from './modules'
import { INTERIOR_TUBE_RADIUS } from './modules'

interface Props {
  module: InteriorModule
}

export default function ModuleBlockout({ module }: Props) {
  const length = module.zEnd - module.zStart
  const midZ = (module.zStart + module.zEnd) / 2

  const nearbyId = useAppStore((s) => s.nearbyConsoleId)
  const selectedId = useAppStore((s) => s.selectedComponentId)
  const isNearby = nearbyId === module.id
  const isSelected = selectedId === module.id

  return (
    <group name={module.id}>
      {/* Tube wall — open-ended cylinder viewed from inside */}
      <mesh position={[0, 0, midZ]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry
          args={[
            INTERIOR_TUBE_RADIUS,
            INTERIOR_TUBE_RADIUS,
            length,
            32,
            1,
            true,
          ]}
        />
        <meshStandardMaterial
          color={module.wallColor}
          side={BackSide}
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {/* Accent strips — floor + ceiling, module identity */}
      <mesh position={[0, -INTERIOR_TUBE_RADIUS + 0.05, midZ]}>
        <boxGeometry args={[0.25, 0.02, length]} />
        <meshStandardMaterial
          color={module.accentColor}
          emissive={module.accentColor}
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh position={[0, INTERIOR_TUBE_RADIUS - 0.05, midZ]}>
        <boxGeometry args={[0.25, 0.02, length]} />
        <meshStandardMaterial
          color={module.accentColor}
          emissive={module.accentColor}
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Console — glowing panel on the -X wall */}
      <group position={module.consolePosition}>
        <mesh>
          <boxGeometry args={[0.08, 0.9, 0.55]} />
          <meshStandardMaterial
            color={module.accentColor}
            emissive={module.accentColor}
            emissiveIntensity={isSelected ? 1.1 : isNearby ? 0.7 : 0.35}
            roughness={0.5}
          />
        </mesh>
        {/* tiny screen */}
        <mesh position={[0.05, 0, 0]}>
          <boxGeometry args={[0.03, 0.35, 0.4]} />
          <meshStandardMaterial
            color="#0c1420"
            emissive="#6fa9ff"
            emissiveIntensity={isSelected ? 0.9 : 0.5}
          />
        </mesh>
      </group>
    </group>
  )
}
