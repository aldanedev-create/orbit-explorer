import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Box3, Vector3 } from 'three'
import type { Group } from 'three'
import { useAppStore } from '@/store/app.store'

interface ISSModelProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
}

const HULL_WHITE = '#d8d8d0'
const TRUSS_GREY = '#8a8a92'
const SOLAR_DARK = '#121224'
const RADIATOR_WHITE = '#e4e4e0'
const HIGHLIGHT_EMISSIVE = '#ffaa33'

interface ModuleProps {
  position: [number, number, number]
  length: number
  diameter: number
  color?: string
  rotation?: [number, number, number]
  selected?: boolean
}

function Module({
  position,
  length,
  diameter,
  color = HULL_WHITE,
  rotation = [0, 0, 0],
  selected = false,
}: ModuleProps) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <cylinderGeometry args={[diameter / 2, diameter / 2, length, 24]} />
      <meshStandardMaterial
        color={color}
        roughness={0.65}
        metalness={0.25}
        emissive={selected ? HIGHLIGHT_EMISSIVE : '#000000'}
        emissiveIntensity={selected ? 0.35 : 0}
      />
    </mesh>
  )
}

function SolarWing({
  position,
  selected,
}: {
  position: [number, number, number]
  selected: boolean
}) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[1.2, 3.0, 0.06]} />
      <meshStandardMaterial
        color={SOLAR_DARK}
        roughness={0.25}
        metalness={0.85}
        emissive={selected ? HIGHLIGHT_EMISSIVE : SOLAR_DARK}
        emissiveIntensity={selected ? 0.45 : 0.08}
      />
    </mesh>
  )
}

function Radiator({
  position,
  selected,
}: {
  position: [number, number, number]
  selected: boolean
}) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[1.0, 1.5, 0.05]} />
      <meshStandardMaterial
        color={RADIATOR_WHITE}
        roughness={0.45}
        metalness={0.15}
        emissive={selected ? HIGHLIGHT_EMISSIVE : '#000000'}
        emissiveIntensity={selected ? 0.35 : 0}
      />
    </mesh>
  )
}

interface SelectableProps {
  id: string
  children: ReactNode
}

function Selectable({ id, children }: SelectableProps) {
  const ref = useRef<Group>(null)
  const select = useAppStore((s) => s.selectComponent)

  return (
    <group
      ref={ref}
      name={id}
      onClick={(e) => {
        e.stopPropagation()
        if (!ref.current) return
        const box = new Box3().setFromObject(ref.current)
        const center = box.getCenter(new Vector3())
        select(id, [center.x, center.y, center.z])
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
      }}
    >
      {children}
    </group>
  )
}

function Truss({ selected }: { selected: boolean }) {
  return (
    <>
      <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[11, 0.3, 0.3]} />
        <meshStandardMaterial
          color={TRUSS_GREY}
          metalness={0.8}
          roughness={0.4}
          emissive={selected ? HIGHLIGHT_EMISSIVE : '#000000'}
          emissiveIntensity={selected ? 0.35 : 0}
        />
      </mesh>
      {[-4.5, -3, -1.5, 0, 1.5, 3, 4.5].map((x) => (
        <mesh key={x} position={[x, 1.5, 0]} castShadow>
          <boxGeometry args={[0.08, 1.4, 0.08]} />
          <meshStandardMaterial
            color={TRUSS_GREY}
            metalness={0.8}
            roughness={0.4}
            emissive={selected ? HIGHLIGHT_EMISSIVE : '#000000'}
            emissiveIntensity={selected ? 0.35 : 0}
          />
        </mesh>
      ))}
    </>
  )
}

function SolarArrays({ selected }: { selected: boolean }) {
  return (
    <>
      <SolarWing position={[-5.5, 3.0, 0]} selected={selected} />
      <SolarWing position={[-5.5, 0.0, 0]} selected={selected} />
      <SolarWing position={[5.5, 3.0, 0]} selected={selected} />
      <SolarWing position={[5.5, 0.0, 0]} selected={selected} />
    </>
  )
}

function Radiators({ selected }: { selected: boolean }) {
  return (
    <>
      <Radiator position={[-3, 0.6, 0]} selected={selected} />
      <Radiator position={[-1.5, 0.6, 0]} selected={selected} />
      <Radiator position={[1.5, 0.6, 0]} selected={selected} />
      <Radiator position={[3, 0.6, 0]} selected={selected} />
    </>
  )
}

function Modules({ selected }: { selected: boolean }) {
  return (
    <>
      <Module position={[0, 0, -4.5]} length={2.5} diameter={1.0} rotation={[Math.PI / 2, 0, 0]} selected={selected} />
      <Module position={[0, 0, -2.5]} length={2.0} diameter={0.9} rotation={[Math.PI / 2, 0, 0]} selected={selected} />
      <Module position={[0, 0, -1.0]} length={1.0} diameter={1.0} rotation={[Math.PI / 2, 0, 0]} selected={selected} />
      <Module position={[0, 0, 0.5]} length={2.5} diameter={0.9} rotation={[Math.PI / 2, 0, 0]} selected={selected} />
      <Module position={[0, 0, 2.0]} length={1.0} diameter={1.0} rotation={[Math.PI / 2, 0, 0]} selected={selected} />
      <Module position={[0, 0, 3.0]} length={1.5} diameter={0.8} rotation={[Math.PI / 2, 0, 0]} selected={selected} />
      <Module position={[0, 0, 4.25]} length={1.8} diameter={0.9} rotation={[Math.PI / 2, 0, 0]} selected={selected} />
      <Module position={[0, 0.85, 2.0]} length={0.7} diameter={0.6} selected={selected} />
    </>
  )
}

export default function ISSModel({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: ISSModelProps) {
  const selectedId = useAppStore((s) => s.selectedComponentId)

  return (
    <group position={position} rotation={rotation} name="iss">
      <Selectable id="truss">
        <Truss selected={selectedId === 'truss'} />
      </Selectable>
      <Selectable id="solar-arrays">
        <SolarArrays selected={selectedId === 'solar-arrays'} />
      </Selectable>
      <Selectable id="radiators">
        <Radiators selected={selectedId === 'radiators'} />
      </Selectable>
      <Selectable id="modules">
        <Modules selected={selectedId === 'modules'} />
      </Selectable>
    </group>
  )
}
