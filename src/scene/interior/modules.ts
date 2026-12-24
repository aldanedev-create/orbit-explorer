export interface InteriorModule {
  id: string
  name: string
  zStart: number
  zEnd: number
  wallColor: string
  accentColor: string
  consolePosition: [number, number, number]
  consoleRadius: number
}

export const INTERIOR_MODULES: InteriorModule[] = [
  {
    id: 'interior-unity',
    name: 'Unity (Node 1)',
    zStart: -15,
    zEnd: -5,
    wallColor: '#c8d0dc',
    accentColor: '#4a7ac8',
    consolePosition: [-1.9, 0, -10],
    consoleRadius: 3,
  },
  {
    id: 'interior-destiny',
    name: 'Destiny (US Lab)',
    zStart: -5,
    zEnd: 5,
    wallColor: '#d4d0c4',
    accentColor: '#c89848',
    consolePosition: [-1.9, 0, 0],
    consoleRadius: 3,
  },
  {
    id: 'interior-harmony',
    name: 'Harmony (Node 2)',
    zStart: 5,
    zEnd: 15,
    wallColor: '#c4d0c8',
    accentColor: '#48c878',
    consolePosition: [-1.9, 0, 10],
    consoleRadius: 3,
  },
]

export const INTERIOR_TUBE_RADIUS = 2.0
export const INTERIOR_BOUNDS = {
  maxRadius: 1.7,
  zMin: -14.5,
  zMax: 14.5,
}
export const INTERIOR_ENTRY_POSITION: [number, number, number] = [0, 0, -13]
export const INTERIOR_MOVE_SPEED = 4.5
