import type { Bounds, Vec3 } from '../types'

export interface IntegrationResult {
  position: Vec3
  velocity: Vec3
}

/**
 * Semi-implicit Euler integration with damping. Y is passed through unchanged
 * (astronaut vertical position is fixed; bob is applied visually).
 */
export function integrateMovement(
  position: Vec3,
  velocity: Vec3,
  acceleration: Vec3,
  damping: number,
  delta: number,
  bounds: Bounds,
): IntegrationResult {
  const dampingFactor = Math.max(0, 1 - damping * delta)
  const newVx = (velocity.x + acceleration.x * delta) * dampingFactor
  const newVz = (velocity.z + acceleration.z * delta) * dampingFactor
  const newX = position.x + newVx * delta
  const newZ = position.z + newVz * delta
  return {
    position: {
      x: Math.max(-bounds.maxX, Math.min(bounds.maxX, newX)),
      y: position.y,
      z: Math.max(bounds.zMin, Math.min(bounds.zMax, newZ)),
    },
    velocity: { x: newVx, y: 0, z: newVz },
  }
}

export function distanceSq(a: Vec3, b: Vec3): number {
  const dx = a.x - b.x
  const dz = a.z - b.z
  return dx * dx + dz * dz
}
