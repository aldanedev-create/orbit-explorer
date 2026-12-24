import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import { Vector3 } from 'three'
import { useAppStore } from '@/store/app.store'
import { INTERIOR_MODULES } from './modules'

export default function InteriorInteractions() {
  const { camera } = useThree()
  const setNearby = useAppStore((s) => s.setNearbyConsole)
  const setCurrentModule = useAppStore((s) => s.setCurrentInteriorModule)

  const nearbyRef = useRef<string | null>(null)
  const moduleRef = useRef<string | null>(null)
  const tmp = useRef(new Vector3())

  useFrame(() => {
    const p = camera.position

    // Nearest console within its radius
    let nearestId: string | null = null
    let nearestDist = Infinity
    for (const m of INTERIOR_MODULES) {
      tmp.current.set(...m.consolePosition)
      const d = p.distanceTo(tmp.current)
      if (d < m.consoleRadius && d < nearestDist) {
        nearestId = m.id
        nearestDist = d
      }
    }
    if (nearestId !== nearbyRef.current) {
      nearbyRef.current = nearestId
      setNearby(nearestId)
    }

    // Current module by Z-range
    const current =
      INTERIOR_MODULES.find((m) => p.z >= m.zStart && p.z <= m.zEnd)?.id ?? null
    if (current !== moduleRef.current) {
      moduleRef.current = current
      setCurrentModule(current)
    }
  })

  return null
}
