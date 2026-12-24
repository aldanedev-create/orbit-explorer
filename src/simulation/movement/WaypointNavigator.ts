import type { Vec3, Waypoint } from '../types'
import { distanceSq } from './MovementController'
import { WAYPOINT_AVOID_RADIUS } from './MovementConfig'

/**
 * Pick a waypoint that isn't too close to the current position, so the
 * astronaut doesn't immediately re-target where they're standing.
 * Deterministic for a given `random` function.
 */
export function chooseNextWaypoint(
  currentPosition: Vec3,
  candidates: Waypoint[],
  random: () => number = Math.random,
): Waypoint | null {
  if (candidates.length === 0) return null
  const avoidSq = WAYPOINT_AVOID_RADIUS * WAYPOINT_AVOID_RADIUS
  const far = candidates.filter(
    (w) => distanceSq(currentPosition, w.position) > avoidSq,
  )
  const pool = far.length > 0 ? far : candidates
  const idx = Math.min(pool.length - 1, Math.floor(random() * pool.length))
  return pool[idx]
}
