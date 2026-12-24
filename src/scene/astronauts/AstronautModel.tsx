import type { AstronautState } from '@/simulation/types'

interface Props {
  accentColor: string
  isSelected: boolean
  isControlled: boolean
  state: AstronautState
}

const HIGHLIGHT = '#ffaa33'
const CONTROL = '#6fa9ff'

export default function AstronautModel({
  accentColor,
  isSelected,
  isControlled,
  state,
}: Props) {
  const emissive = isControlled
    ? CONTROL
    : isSelected
      ? HIGHLIGHT
      : '#000000'
  const emissiveIntensity = isControlled ? 0.5 : isSelected ? 0.35 : 0

  const suit = (
    <meshStandardMaterial
      color="#e8e8e8"
      roughness={0.75}
      metalness={0.1}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
    />
  )

  const accent = (
    <meshStandardMaterial
      color={accentColor}
      roughness={0.5}
      metalness={0.3}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
    />
  )

  return (
    <group>
      {/* Head */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <sphereGeometry args={[0.13, 16, 16]} />
        {suit}
      </mesh>
      {/* Visor */}
      <mesh position={[0, 0.56, 0.1]}>
        <sphereGeometry args={[0.08, 16, 12, 0, Math.PI * 2, 0, Math.PI / 1.8]} />
        <meshStandardMaterial color="#1a2438" metalness={0.7} roughness={0.15} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 0.15, 0]} castShadow>
        <boxGeometry args={[0.36, 0.5, 0.24]} />
        {suit}
      </mesh>
      {/* Chest accent patch */}
      <mesh position={[0, 0.24, 0.13]}>
        <boxGeometry args={[0.16, 0.1, 0.02]} />
        {accent}
      </mesh>
      {/* Backpack (EVA unit) */}
      <mesh position={[0, 0.15, -0.19]} castShadow>
        <boxGeometry args={[0.3, 0.42, 0.14]} />
        <meshStandardMaterial color="#c4c4c0" roughness={0.6} metalness={0.2} />
      </mesh>
      {/* Arms */}
      <mesh position={[-0.26, 0.2, 0]} castShadow>
        <boxGeometry args={[0.1, 0.42, 0.1]} />
        {suit}
      </mesh>
      <mesh position={[0.26, 0.2, 0]} castShadow>
        <boxGeometry args={[0.1, 0.42, 0.1]} />
        {suit}
      </mesh>
      {/* Legs */}
      <mesh position={[-0.1, -0.32, 0]} castShadow>
        <boxGeometry args={[0.12, 0.5, 0.12]} />
        {suit}
      </mesh>
      <mesh position={[0.1, -0.32, 0]} castShadow>
        <boxGeometry args={[0.12, 0.5, 0.12]} />
        {suit}
      </mesh>

      {/* Selection ring */}
      {isSelected && !isControlled && (
        <mesh position={[0, -0.68, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.42, 0.52, 32]} />
          <meshBasicMaterial color={HIGHLIGHT} transparent opacity={0.85} />
        </mesh>
      )}
      {isControlled && (
        <mesh position={[0, -0.68, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.42, 0.52, 32]} />
          <meshBasicMaterial color={CONTROL} transparent opacity={0.9} />
        </mesh>
      )}

      {/* Tiny "state" tag above head, only when WORKING so user sees activity */}
      {state === 'WORKING' && (
        <mesh position={[0, 0.85, 0]}>
          <circleGeometry args={[0.05, 12]} />
          <meshBasicMaterial color="#ffcc66" />
        </mesh>
      )}
    </group>
  )
}
