import type { Waypoint } from './types'

export interface AstronautDef {
  id: string
  name: string
  initialPosition: [number, number, number]
  accentColor: string
}

export const ASTRONAUTS: AstronautDef[] = [
  {
    id: 'astro-1',
    name: 'Astronaut A. Chen',
    initialPosition: [0, 0, -10],
    accentColor: '#e0784a',
  },
  {
    id: 'astro-2',
    name: 'Astronaut M. Okafor',
    initialPosition: [0, 0, 0],
    accentColor: '#5a9a5a',
  },
  {
    id: 'astro-3',
    name: 'Astronaut R. Volkov',
    initialPosition: [0, 0, 10],
    accentColor: '#5a7ac8',
  },
]

export const WAYPOINTS: Waypoint[] = [
  { id: 'wp-u1', moduleId: 'interior-unity', position: { x: 0.8, y: 0, z: -13 } },
  { id: 'wp-u2', moduleId: 'interior-unity', position: { x: -0.8, y: 0, z: -7 } },
  { id: 'wp-d1', moduleId: 'interior-destiny', position: { x: 0.8, y: 0, z: -3 } },
  { id: 'wp-d2', moduleId: 'interior-destiny', position: { x: -0.8, y: 0, z: 3 } },
  { id: 'wp-h1', moduleId: 'interior-harmony', position: { x: 0.8, y: 0, z: 7 } },
  { id: 'wp-h2', moduleId: 'interior-harmony', position: { x: -0.8, y: 0, z: 13 } },
]
