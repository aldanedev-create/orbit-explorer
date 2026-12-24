import { useAppStore } from '@/store/app.store'
import {
  ISS_COMPONENTS,
  INTERIOR_MODULE_INFO,
  ASTRONAUT_INFO,
  EVA_ASTRONAUT_INFO,
} from '@/scene/station/issComponents'

function lookupInfo(id: string) {
  return (
    ISS_COMPONENTS[id] ??
    INTERIOR_MODULE_INFO[id] ??
    ASTRONAUT_INFO[id] ??
    EVA_ASTRONAUT_INFO[id] ??
    null
  )
}

export default function InfoPanel() {
  const selectedId = useAppStore((s) => s.selectedComponentId)
  const clear = useAppStore((s) => s.clearSelection)
  const mode = useAppStore((s) => s.mode)

  if (!selectedId) {
    if (mode === 'interior') return null
    return (
      <div className="hint" role="status" aria-live="polite">
        Click a station component to inspect it
      </div>
    )
  }

  const info = lookupInfo(selectedId)
  if (!info) return null

  return (
    <aside
      className="info-panel"
      role="dialog"
      aria-label={`${info.name} information`}
    >
      <header>
        <h2>{info.name}</h2>
        <button
          type="button"
          className="info-panel-close"
          onClick={clear}
          aria-label="Close information panel"
        >
          ×
        </button>
      </header>
      <p className="info-panel-description">{info.description}</p>
      <ul className="info-panel-facts">
        {info.facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
      <a
        className="info-panel-source"
        href={info.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Source: NASA ↗
      </a>
      <p className="info-panel-disclaimer">
        Simplified blockout — not to scale. Simulated environment.
      </p>
    </aside>
  )
}
