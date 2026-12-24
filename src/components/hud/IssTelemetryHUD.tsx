import { useEffect, useState } from 'react'
import { useAppStore } from '@/store/app.store'
import { fetchIssPosition } from '@/services/iss-position/issPosition.service'
import type { CacheResult } from '@/services/cache/cacheHelpers'
import type { IssPosition } from '@/services/types'

function formatCoord(value: number, pos: string, neg: string): string {
  const abs = Math.abs(value).toFixed(2)
  return `${abs}°${value >= 0 ? pos : neg}`
}

function formatSourceTime(unixSeconds: number): string {
  const d = new Date(unixSeconds * 1000)
  return d.toISOString().replace('T', ' ').slice(0, 19) + ' UTC'
}

export default function IssTelemetryHUD() {
  const mode = useAppStore((s) => s.mode)
  const [result, setResult] = useState<CacheResult<IssPosition> | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    if (mode !== 'exterior') return
    let cancelled = false
    setLoading(true)
    setError(null)
    fetchIssPosition({ forceRefresh: refreshKey > 0 })
      .then((r) => {
        if (!cancelled) setResult(r)
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'Unavailable')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [mode, refreshKey])

  if (mode !== 'exterior') return null

  return (
    <aside className="iss-telemetry" aria-label="External ISS position telemetry">
      <header className="iss-telemetry__header">
        <span className="iss-telemetry__label">External telemetry</span>
        <span className="iss-telemetry__source">wheretheiss.at</span>
      </header>

      {result ? (
        <>
          <div className="iss-telemetry__coords">
            {formatCoord(result.data.latitude, 'N', 'S')} ·{' '}
            {formatCoord(result.data.longitude, 'E', 'W')}
          </div>
          <div className="iss-telemetry__metrics">
            <span>{result.data.altitude.toFixed(1)} km</span>
            <span>{Math.round(result.data.velocity).toLocaleString()} km/h</span>
          </div>
          <div className="iss-telemetry__updated">
            Source time: {formatSourceTime(result.data.timestamp)}
            {result.isStale && (
              <span className="iss-telemetry__badge iss-telemetry__badge--stale">
                STALE
              </span>
            )}
          </div>
        </>
      ) : loading ? (
        <div className="iss-telemetry__loading">Loading position…</div>
      ) : error ? (
        <div className="iss-telemetry__error">Unavailable: {error}</div>
      ) : null}

      <button
        type="button"
        className="iss-telemetry__refresh"
        onClick={() => setRefreshKey((k) => k + 1)}
        disabled={loading}
      >
        Refresh
      </button>

      <div className="iss-telemetry__disclaimer">
        Real ISS orbit — unrelated to simulated astronauts inside
      </div>
    </aside>
  )
}
