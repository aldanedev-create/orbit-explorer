import type { AstronautState } from '../types'

export interface StateInputs {
  isControlled: boolean
  hasWaypoint: boolean
  arrived: boolean
  waitTimer: number
  isMoving: boolean
}

/**
 * Priority order:
 * 1. Controlled always wins
 * 2. Waiting on a waypoint → WORKING
 * 3. Travelling toward a waypoint → MOVING
 * 4. Velocity above threshold → FLOATING
 * 5. Otherwise → IDLE
 */
export function nextAutonomousState(input: StateInputs): AstronautState {
  if (input.isControlled) return 'CONTROLLED'
  if (input.waitTimer > 0) return 'WORKING'
  if (input.hasWaypoint && !input.arrived) return 'MOVING'
  if (input.isMoving) return 'FLOATING'
  return 'IDLE'
}
