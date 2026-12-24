import type { PreferencesRecord, ExplorationProgressRecord } from './schema'
import { SINGLETON_ID } from './schema'

export function defaultPreferences(): PreferencesRecord {
  return {
    id: SINGLETON_ID,
    cameraSensitivity: 1.0,
    preferredCameraMode: 'free',
    graphicsQuality: 'high',
    audioEnabled: false,
    reducedMotion: false,
    updatedAt: new Date().toISOString(),
  }
}

export function defaultProgress(): ExplorationProgressRecord {
  return {
    id: SINGLETON_ID,
    visitedModuleIds: [],
    discoveredItemIds: [],
    lastVisitedAt: new Date().toISOString(),
  }
}

export function mergePreferences(
  saved: Partial<PreferencesRecord> | null,
): PreferencesRecord {
  return { ...defaultPreferences(), ...(saved ?? {}) }
}

export function mergeProgress(
  saved: Partial<ExplorationProgressRecord> | null,
): ExplorationProgressRecord {
  return { ...defaultProgress(), ...(saved ?? {}) }
}
