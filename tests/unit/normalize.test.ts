import { describe, it, expect } from 'vitest'
import { computeNormalization } from '@/scene/astronauts/normalize'

describe('computeNormalization', () => {
  it('scales to the target height', () => {
    const n = computeNormalization(
      { min: { x: -1, y: 0, z: -1 }, max: { x: 1, y: 2, z: 1 } },
      1.8,
    )
    expect(n.scale).toBeCloseTo(0.9)
  })

  it('centres X/Z and reports minY', () => {
    const n = computeNormalization(
      { min: { x: 2, y: 0.5, z: -3 }, max: { x: 4, y: 2.5, z: 1 } },
      2,
    )
    expect(n.centerX).toBeCloseTo(3)
    expect(n.centerZ).toBeCloseTo(-1)
    expect(n.minY).toBeCloseTo(0.5)
    expect(n.scale).toBeCloseTo(1)
  })

  it('falls back to scale 1 for a zero-height box', () => {
    const n = computeNormalization(
      { min: { x: 0, y: 0, z: 0 }, max: { x: 0, y: 0, z: 0 } },
      1,
    )
    expect(n.scale).toBe(1)
  })
})
