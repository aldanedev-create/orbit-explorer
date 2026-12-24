import { create } from 'zustand'
import type { AstronautState } from '@/simulation/types'
import type {
  GraphicsQuality,
  PreferredCameraMode,
} from '@/database/schema'
import { savePreferences } from '@/database/repositories/preferences.repository'
import { saveProgress } from '@/database/repositories/explorationProgress.repository'

export type Vec3 = [number, number, number]
export type Mode = 'exterior' | 'interior'

export interface Preferences {
  cameraSensitivity: number
  preferredCameraMode: PreferredCameraMode
  graphicsQuality: GraphicsQuality
  audioEnabled: boolean
  reducedMotion: boolean
}

export interface Progress {
  visitedModuleIds: string[]
  discoveredItemIds: string[]
}

interface AppState {
  mode: Mode
  selectedComponentId: string | null
  focusTarget: Vec3 | null
  nearbyConsoleId: string | null
  currentInteriorModuleId: string | null
  selectedAstronautId: string | null
  controllingAstronautId: string | null
  astronautStates: Record<string, AstronautState>

  hydrated: boolean
  storageAvailable: boolean
  preferences: Preferences
  progress: Progress

  setMode: (mode: Mode) => void
  selectComponent: (id: string, focusTarget: Vec3) => void
  clearSelection: () => void
  setNearbyConsole: (id: string | null) => void
  setCurrentInteriorModule: (id: string | null) => void
  selectAstronaut: (id: string | null) => void
  startControl: (id: string) => void
  stopControl: () => void
  setAstronautState: (id: string, state: AstronautState) => void

  setPreferences: (p: Partial<Preferences>) => void
  markModuleVisited: (id: string) => void
  markDiscovered: (id: string) => void
  resetProgress: () => void
}

const defaultPrefs: Preferences = {
  cameraSensitivity: 1.0,
  preferredCameraMode: 'free',
  graphicsQuality: 'high',
  audioEnabled: false,
  reducedMotion: false,
}

const defaultProgress: Progress = {
  visitedModuleIds: [],
  discoveredItemIds: [],
}

function persistPrefs(p: Preferences) {
  void savePreferences(p)
}

function persistProgress(p: Progress) {
  void saveProgress(p)
}

export const useAppStore = create<AppState>((set, get) => ({
  mode: 'exterior',
  selectedComponentId: null,
  focusTarget: null,
  nearbyConsoleId: null,
  currentInteriorModuleId: null,
  selectedAstronautId: null,
  controllingAstronautId: null,
  astronautStates: {},

  hydrated: false,
  storageAvailable: true,
  preferences: { ...defaultPrefs },
  progress: { ...defaultProgress },

  setMode: (mode) =>
    set({
      mode,
      selectedComponentId: null,
      focusTarget: null,
      nearbyConsoleId: null,
      currentInteriorModuleId: mode === 'interior' ? 'interior-unity' : null,
      selectedAstronautId: null,
      controllingAstronautId: null,
    }),

  selectComponent: (id, focusTarget) =>
    set({ selectedComponentId: id, focusTarget }),

  clearSelection: () => set({ selectedComponentId: null, focusTarget: null }),

  setNearbyConsole: (id) => set({ nearbyConsoleId: id }),

  setCurrentInteriorModule: (id) => {
    set({ currentInteriorModuleId: id })
    if (id) get().markModuleVisited(id)
  },

  selectAstronaut: (id) =>
    set({ selectedAstronautId: id, selectedComponentId: id }),

  startControl: (id) =>
    set({
      controllingAstronautId: id,
      selectedAstronautId: id,
      selectedComponentId: id,
    }),

  stopControl: () => set({ controllingAstronautId: null }),

  setAstronautState: (id, state) =>
    set((s) => ({ astronautStates: { ...s.astronautStates, [id]: state } })),

  setPreferences: (p) => {
    const next = { ...get().preferences, ...p }
    set({ preferences: next })
    persistPrefs(next)
  },

  markModuleVisited: (id) => {
    const prev = get().progress.visitedModuleIds
    if (prev.includes(id)) return
    const next: Progress = {
      ...get().progress,
      visitedModuleIds: [...prev, id],
    }
    set({ progress: next })
    persistProgress(next)
  },

  markDiscovered: (id) => {
    const prev = get().progress.discoveredItemIds
    if (prev.includes(id)) return
    const next: Progress = {
      ...get().progress,
      discoveredItemIds: [...prev, id],
    }
    set({ progress: next })
    persistProgress(next)
  },

  resetProgress: () => {
    const next = { ...defaultProgress }
    set({ progress: next })
    persistProgress(next)
  },
}))
