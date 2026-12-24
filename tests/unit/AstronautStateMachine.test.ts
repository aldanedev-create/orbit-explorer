import { describe, it, expect } from 'vitest'
import { nextAutonomousState } from '@/simulation/core/AstronautStateMachine'

const base = {
  isControlled: false,
  hasWaypoint: false,
  arrived: false,
  waitTimer: 0,
  isMoving: false,
}

describe('nextAutonomousState', () => {
  it('controlled always wins', () => {
    expect(
      nextAutonomousState({ ...base, isControlled: true, waitTimer: 3, hasWaypoint: true }),
    ).toBe('CONTROLLED')
  })

  it('waiting → WORKING', () => {
    expect(nextAutonomousState({ ...base, waitTimer: 2 })).toBe('WORKING')
  })

  it('travelling → MOVING', () => {
    expect(nextAutonomousState({ ...base, hasWaypoint: true, arrived: false })).toBe('MOVING')
  })

  it('arrived with no timer and no movement → IDLE', () => {
    expect(nextAutonomousState({ ...base, hasWaypoint: true, arrived: true })).toBe('IDLE')
  })

  it('no waypoint but velocity → FLOATING', () => {
    expect(nextAutonomousState({ ...base, isMoving: true })).toBe('FLOATING')
  })

  it('defaults to IDLE', () => {
    expect(nextAutonomousState(base)).toBe('IDLE')
  })
})
