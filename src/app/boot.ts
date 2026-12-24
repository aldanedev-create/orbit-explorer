import { initCacheStore } from '@/services/cache'
import { isIndexedDBAvailable } from '@/database/storage'
import { getPreferences } from '@/database/repositories/preferences.repository'
import { getProgress } from '@/database/repositories/explorationProgress.repository'
import { useAppStore } from '@/store/app.store'

export async function boot(): Promise<void> {
  const available = await isIndexedDBAvailable()
  useAppStore.setState({ storageAvailable: available })

  await initCacheStore()

  if (available) {
    try {
      const [prefs, prog] = await Promise.all([getPreferences(), getProgress()])
      if (prefs) {
        useAppStore.setState({
          preferences: {
            cameraSensitivity: prefs.cameraSensitivity,
            preferredCameraMode: prefs.preferredCameraMode,
            graphicsQuality: prefs.graphicsQuality,
            audioEnabled: prefs.audioEnabled,
            reducedMotion: prefs.reducedMotion,
          },
        })
      }
      if (prog) {
        useAppStore.setState({
          progress: {
            visitedModuleIds: prog.visitedModuleIds,
            discoveredItemIds: prog.discoveredItemIds,
          },
        })
      }
    } catch (err) {
      console.warn('[boot] hydration failed', err)
    }
  }

  useAppStore.setState({ hydrated: true })
}
