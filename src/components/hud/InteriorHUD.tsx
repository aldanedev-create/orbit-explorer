import { useEffect } from 'react'
import { useAppStore } from '@/store/app.store'
import { INTERIOR_MODULE_INFO, ASTRONAUT_INFO } from '@/scene/station/issComponents'

export default function InteriorHUD() {
  const mode = useAppStore((s) => s.mode)
  const currentModuleId = useAppStore((s) => s.currentInteriorModuleId)
  const nearbyId = useAppStore((s) => s.nearbyConsoleId)
  const selectComponent = useAppStore((s) => s.selectComponent)
  const markDiscovered = useAppStore((s) => s.markDiscovered)
  const selectedAstronautId = useAppStore((s) => s.selectedAstronautId)
  const controllingId = useAppStore((s) => s.controllingAstronautId)

  useEffect(() => {
    if (mode !== 'interior') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'e' && nearbyId && !controllingId) {
        e.preventDefault()
        markDiscovered(nearbyId)
        selectComponent(nearbyId, [0, 0, 0])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, nearbyId, selectComponent, markDiscovered, controllingId])

  if (mode !== 'interior') return null

  const currentName = currentModuleId
    ? INTERIOR_MODULE_INFO[currentModuleId]?.name ?? null
    : null
  const nearbyName = nearbyId
    ? INTERIOR_MODULE_INFO[nearbyId]?.name ?? null
    : null
  const selectedAstroName = selectedAstronautId
    ? ASTRONAUT_INFO[selectedAstronautId]?.name ?? null
    : null

  return (
    <div className="interior-hud" role="status" aria-live="polite">
      {currentName && (
        <div className="interior-hud__module">{currentName}</div>
      )}

      {controllingId && selectedAstroName ? (
        <div className="interior-hud__interact interior-hud__interact--control">
          Controlling {selectedAstroName} — <kbd>WASD</kbd> move · <kbd>F</kbd> release
        </div>
      ) : selectedAstronautId && selectedAstroName ? (
        <div className="interior-hud__interact">
          <kbd>F</kbd> Control {selectedAstroName}
        </div>
      ) : null}

      {nearbyName && !controllingId && (
        <div className="interior-hud__interact">
          <kbd>E</kbd> Inspect {nearbyName}
        </div>
      )}

      {!controllingId && (
        <div className="interior-hud__prompt">
          <kbd>Click</kbd> look · <kbd>WASD</kbd> move · <kbd>ESC</kbd> release
        </div>
      )}

      <div className="interior-hud__disclaimer">
        Simulated astronaut activity — not real crew data
      </div>
    </div>
  )
}
