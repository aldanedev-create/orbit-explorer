export interface Vec3 {
  x: number
  y: number
  z: number
}

export type AstronautState =
  | 'IDLE'
  | 'FLOATING'
  | 'MOVING'
  | 'WORKING'
  | 'CONTROLLED'

export interface AstronautRuntime {
  id: string
  position: Vec3
  velocity: Vec3
  waypointId: string | null
  waitTimer: number
  /** Animation phase offset so astronauts don't bob in sync */
  phase: number
}

export interface Waypoint {
  id: string
  moduleId: string
  position: Vec3
}

export interface Bounds {
  maxX: number
  zMin: number
  zMax: number
}
