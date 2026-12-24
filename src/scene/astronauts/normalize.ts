export interface BoxBounds {
  min: { x: number; y: number; z: number }
  max: { x: number; y: number; z: number }
}

export interface Normalization {
  scale: number
  centerX: number
  centerZ: number
  minY: number
}

/**
 * Compute scale + offsets so an arbitrary model:
 * - stands `targetHeight` units tall
 * - is centred on X/Z
 * - has its feet at y = 0
 */
export function computeNormalization(
  box: BoxBounds,
  targetHeight: number,
): Normalization {
  const sizeY = box.max.y - box.min.y
  const scale = sizeY > 1e-6 ? targetHeight / sizeY : 1
  return {
    scale,
    centerX: (box.min.x + box.max.x) / 2,
    centerZ: (box.min.z + box.max.z) / 2,
    minY: box.min.y,
  }
}
