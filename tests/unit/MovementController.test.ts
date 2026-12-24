import { describe, it, expect } from 'vitest'
import { integrateMovement } from '@/simulation/movement/MovementController'

const bounds = { maxX: 2, zMin: -15, zMax: 15 }

describe('integrateMovement', () => {
  it('integrates position using delta time', () => {
    const r = integrateMovement(
      { x: 0, y: 0, z: 0 },
      { x: 1, y: 0, z: 0 },
      { x: 0, y: 0, z: 0 },
      0,
      1,
      bounds,
    )
    expect(r.position.x).toBeCloseTo(1)
    expect(r.position.z).toBeCloseTo(0)
  })

  it('applies damping to velocity', () => {
    const r = integrateMovement(
      { x: 0, y: 0, z: 0 },
      { x: 2, y: 0, z: 0 },
      { x: 0, y: 0, z: 0 },
      1.5,
      0.5,
      bounds,
    )
    // dampingFactor = 1 - 1.5*0.5 = 0.25; velocity = 2 * 0.25 = 0.5
    expect(r.velocity.x).toBeCloseTo(0.5)
  })

  it('clamps to X bounds', () => {
    const r = integrateMovement(
      { x: 1.9, y: 0, z: 0 },
      { x: 100, y: 0, z: 0 },
      { x: 0, y: 0, z: 0 },
      0,
      1,
      bounds,
    )
    expect(r.position.x).toBe(2)
  })

  it('clamps to Z bounds', () => {
    const r = integrateMovement(
      { x: 0, y: 0, z: 14.9 },
      { x: 0, y: 0, z: 100 },
      { x: 0, y: 0, z: 0 },
      0,
      1,
      bounds,
    )
    expect(r.position.z).toBe(15)
  })

  it('is approximately delta-time independent', () => {
    // Two 0.5 s steps vs one 1.0 s step should land at nearly the same place
    // for small damping.
    const start = { x: 0, y: 0, z: 0 }
    const vel = { x: 1, y: 0, z: 0 }
    const acc = { x: 0, y: 0, z: 0 }

    const s1 = integrateMovement(start, vel, acc, 0, 0.5, bounds)
    const s2 = integrateMovement(s1.position, s1.velocity, acc, 0, 0.5, bounds)
    const one = integrateMovement(start, vel, acc, 0, 1, bounds)

    expect(s2.position.x).toBeCloseTo(one.position.x, 1)
  })
})
