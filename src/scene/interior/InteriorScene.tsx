import { INTERIOR_MODULES, INTERIOR_TUBE_RADIUS } from './modules'
import ModuleBlockout from './ModuleBlockout'

function DoorwayRing({ z, color }: { z: number; color: string }) {
  return (
    <mesh position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[INTERIOR_TUBE_RADIUS - 0.12, 0.08, 12, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.35}
        roughness={0.6}
        metalness={0.4}
      />
    </mesh>
  )
}

export default function InteriorScene() {
  return (
    <>
      <color attach="background" args={['#04060c']} />

      <ambientLight intensity={0.35} />

      {INTERIOR_MODULES.map((m) => (
        <ModuleBlockout key={m.id} module={m} />
      ))}

      {/* Overhead lights per module */}
      {INTERIOR_MODULES.map((m) => (
        <pointLight
          key={`${m.id}-light`}
          position={[0, INTERIOR_TUBE_RADIUS - 0.3, (m.zStart + m.zEnd) / 2]}
          intensity={25}
          distance={16}
          decay={1.5}
          color="#dde8ff"
        />
      ))}

      {/* Doorway rings between modules */}
      <DoorwayRing z={-5} color="#4a7ac8" />
      <DoorwayRing z={5} color="#48c878" />

      {/* End caps — subtle glow so the corridor ends read as sealed hatches */}
      <mesh position={[0, 0, -15]}>
        <circleGeometry args={[INTERIOR_TUBE_RADIUS, 32]} />
        <meshStandardMaterial color="#1a2233" side={2} />
      </mesh>
      <mesh position={[0, 0, 15]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[INTERIOR_TUBE_RADIUS, 32]} />
        <meshStandardMaterial color="#1a2233" side={2} />
      </mesh>
    </>
  )
}
