export type GraphicsQuality = 'low' | 'medium' | 'high'
export type PreferredCameraMode = 'free' | 'control'

export interface PreferencesRecord {
  id: 'singleton'
  cameraSensitivity: number
  preferredCameraMode: PreferredCameraMode
  graphicsQuality: GraphicsQuality
  audioEnabled: boolean
  reducedMotion: boolean
  updatedAt: string
}

export interface ExplorationProgressRecord {
  id: 'singleton'
  visitedModuleIds: string[]
  discoveredItemIds: string[]
  lastVisitedAt: string
}

export interface BookmarkRecord {
  id?: number
  contentType: string
  contentId: string
  title: string
  createdAt: string
}

export interface CachedContentRecord {
  cacheKey: string
  payload: unknown
  sourceUrl: string
  fetchedAt: string
  expiresAt: string
}

export const DB_NAME = 'orbit-explorer'
export const DB_VERSION = 1
export const SINGLETON_ID = 'singleton' as const
