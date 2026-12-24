import { useEffect } from 'react'
import { useAppStore } from '@/store/app.store'

interface Props {
  onClose: () => void
}

export default function PreferencesPanel({ onClose }: Props) {
  const preferences = useAppStore((s) => s.preferences)
  const setPreferences = useAppStore((s) => s.setPreferences)
  const resetProgress = useAppStore((s) => s.resetProgress)
  const progress = useAppStore((s) => s.progress)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="nasa-modal-backdrop" onClick={onClose}>
      <div
        className="nasa-modal prefs-modal"
        role="dialog"
        aria-label="Settings"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="nasa-modal__header">
          <h2>Settings</h2>
          <button
            type="button"
            className="nasa-modal__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </header>

        <div className="prefs-row">
          <label htmlFor="pref-sens">Camera sensitivity</label>
          <input
            id="pref-sens"
            type="range"
            min={0.1}
            max={2.0}
            step={0.1}
            value={preferences.cameraSensitivity}
            onChange={(e) =>
              setPreferences({
                cameraSensitivity: parseFloat(e.target.value),
              })
            }
          />
          <span className="prefs-value">
            {preferences.cameraSensitivity.toFixed(1)}
          </span>
        </div>

        <div className="prefs-row">
          <label htmlFor="pref-quality">Graphics quality</label>
          <select
            id="pref-quality"
            value={preferences.graphicsQuality}
            onChange={(e) =>
              setPreferences({
                graphicsQuality: e.target.value as
                  | 'low'
                  | 'medium'
                  | 'high',
              })
            }
          >
            <option value="low">Low (1× DPR)</option>
            <option value="medium">Medium (1.5× DPR)</option>
            <option value="high">High (up to 2× DPR)</option>
          </select>
        </div>

        <div className="prefs-row prefs-row--check">
          <label>
            <input
              type="checkbox"
              checked={preferences.reducedMotion}
              onChange={(e) =>
                setPreferences({ reducedMotion: e.target.checked })
              }
            />
            <span>Reduce motion (disables star drift and UI animations)</span>
          </label>
        </div>

        <div className="prefs-row prefs-row--check">
          <label>
            <input
              type="checkbox"
              checked={preferences.audioEnabled}
              onChange={(e) =>
                setPreferences({ audioEnabled: e.target.checked })
              }
            />
            <span>Ambient audio (planned for a later update)</span>
          </label>
        </div>

        <div className="prefs-section">
          <h3>Progress</h3>
          <p>
            Modules visited: {progress.visitedModuleIds.length} / 3 · Consoles
            discovered: {progress.discoveredItemIds.length} / 3
          </p>
          <button
            type="button"
            className="prefs-reset"
            onClick={() => {
              if (
                window.confirm(
                  'Reset exploration progress? Preferences stay intact.',
                )
              ) {
                resetProgress()
              }
            }}
          >
            Reset progress
          </button>
        </div>

        <p className="prefs-note">
          Everything is stored locally in your browser (IndexedDB). Clearing
          site data will erase saved preferences and progress. No personal data
          is collected.
        </p>
      </div>
    </div>
  )
}
