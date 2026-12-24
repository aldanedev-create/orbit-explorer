import { describe, it, expect } from 'vitest'
import { chooseNextWaypoint } from '@/simulation/movement/WaypointNavigator'
import type { Waypoint } from '@/simulation/types'

const waypoints: Waypoint[] = [
  { id: 'wp-1', moduleId: 'interior-unity', position: { x: 1, y: 0, z: -13 } },
  { id: 'wp-2', moduleId: 'interior-unity', position: { x: -1, y: 0, z: -7 } },
  { id: 'wp-3', moduleId: 'interior-destiny', position: { x: 1, y: 0, z: 0 } },
]

describe('chooseNextWaypoint', () => {
  it('returns a waypoint when candidates exist', () => {
    const wp = chooseNextWaypoint({ x: 0, y: 0, z: -14 }, waypoints, () => 0.5)
    expect(wp).not.toBeNull()
  })

  it('avoids waypoints too close to current position', () => {
    // Sitting on wp-1 — should skip it
    const wp = chooseNextWaypoint({ x: 1, y: 0, z: -13 }, waypoints, () => 0)
    expect(wp?.id).not.toBe('wp-1')
  })

  it('falls back to full pool when all are too close', () => {
    const close: Waypoint[] = [
      { id: 'only', moduleId: 'm', position: { x: 0.5, y: 0, z: 0 } },
    ]
    const wp = chooseNextWaypoint({ x: 0, y: 0, z: 0 }, close, () => 0)
    expect(wp?.id).toBe('only')
  })

  it('is deterministic with seeded random', () => {
    const a = chooseNextWaypoint({ x: 0, y: 0, z: -14 }, waypoints, () => 0)
    const b = chooseNextWaypoint({ x: 0, y: 0, z: -14 }, waypoints, () => 0)
    expect(a?.id).toBe(b?.id)
  })

  it('returns null for empty candidates', () => {
    expect(chooseNextWaypoint({ x: 0, y: 0, z: 0 }, [], () => 0.5)).toBeNull()
  })
})
