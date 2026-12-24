import { PointerLockControls, OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { Vector3 } from 'three'
import type { PointerLockControls as PointerLockControlsImpl } from 'three-stdlib'
import type { RefObject } from 'react'
import { useAppStore } from '@/store/app.store'
import type { AstronautRuntime } from '@/simulation/types'
import {
  INTERIOR_BOUNDS,
  INTERIOR_ENTRY_POSITION,
  INTERIOR_MOVE_SPEED,
} from './modules'

interface Props {
  runtimeRef: RefObject<Map<string, AstronautRuntime>>
}

export default function InteriorCamera({ runtimeRef }: Props) {
  const { camera, gl } = useThree()
  const plcRef = useRef<PointerLockControlsImpl>(null)
  const keysRef = useRef<Record<string, boolean>>({})

  const controllingId = useAppStore((s) => s.controllingAstronautId)
  const isControlling = controllingId !== null
  const sensitivity = useAppStore((s) => s.preferences.cameraSensitivity)

  useEffect(() => {
    camera.position.set(...INTERIOR_ENTRY_POSITION)
    camera.rotation.set(0, 0, 0)
  }, [camera])

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = true
    }
    const up = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])

  useEffect(() => {
    if (isControlling) return
    const canvas = gl.domElement
    const onClick = () => {
      plcRef.current?.lock()
    }
    canvas.addEventListener('click', onClick)
    return () => canvas.removeEventListener('click', onClick)
  }, [gl.domElement, isControlling])

  useFrame((_, delta) => {
    if (isControlling) return

    const keys = keysRef.current
    const forward = new Vector3()
    camera.getWorldDirection(forward)
    forward.y = 0
    if (forward.lengthSq() < 0.0001) return
    forward.normalize()
    const right = new Vector3()
      .crossVectors(forward, new Vector3(0, 1, 0))
      .normalize()

    const move = new Vector3()
    if (keys['w'] || keys['arrowup']) move.add(forward)
    if (keys['s'] || keys['arrowdown']) move.sub(forward)
    if (keys['d'] || keys['arrowright']) move.add(right)
    if (keys['a'] || keys['arrowleft']) move.sub(right)
    if (move.lengthSq() === 0) return

    move.normalize().multiplyScalar(INTERIOR_MOVE_SPEED * delta)
    camera.position.x += move.x
    camera.position.z += move.z
    camera.position.y = 0

    const maxX = INTERIOR_BOUNDS.maxRadius
    camera.position.x = Math.max(-maxX, Math.min(maxX, camera.position.x))
    camera.position.z = Math.max(
      INTERIOR_BOUNDS.zMin,
      Math.min(INTERIOR_BOUNDS.zMax, camera.position.z),
    )
  })

  const orbitTargetRef = useRef<Vector3>(new Vector3(0, 0, 0))

  useFrame(() => {
    if (!isControlling) return
    const rt = controllingId ? runtimeRef.current.get(controllingId) : null
    if (!rt) return
    orbitTargetRef.current.set(rt.position.x, rt.position.y, rt.position.z)
  })

  if (isControlling) {
    return (
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.1}
        enablePan={false}
        minDistance={2.5}
        maxDistance={9}
        maxPolarAngle={Math.PI * 0.75}
        target={orbitTargetRef.current}
      />
    )
  }

  return (
    <PointerLockControls
      ref={plcRef}
      makeDefault
      pointerSpeed={sensitivity}
    />
  )
}
