import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { searchNasaImages } from '@/services/nasa/nasaMedia.service'
import type { CacheResult } from '@/services/cache/cacheHelpers'
import type { NasaMediaItem } from '@/services/types'

interface Props {
  onClose: () => void
}

export default function NasaMediaPanel({ onClose }: Props) {
  const [query, setQuery] = useState('International Space Station')
  const [submittedQuery, setSubmittedQuery] = useState('International Space Station')
  const [result, setResult] = useState<CacheResult<NasaMediaItem[]> | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    searchNasaImages(submittedQuery)
      .then((r) => {
        if (!cancelled) setResult(r)
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'Search failed')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [submittedQuery])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSubmittedQuery(query)
  }

  return (
    <div className="nasa-modal-backdrop" onClick={onClose}>
      <div
        className="nasa-modal"
        role="dialog"
        aria-label="NASA media search"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="nasa-modal__header">
          <h2>NASA Image Library</h2>
          <button
            type="button"
            className="nasa-modal__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </header>

        <form className="nasa-modal__search" onSubmit={submit}>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search NASA images…"
            autoFocus
          />
          <button type="submit" disabled={loading}>
            Search
          </button>
        </form>

        {loading && (
          <div className="nasa-modal__state">Searching NASA Image Library…</div>
        )}

        {!loading && error && (
          <div className="nasa-modal__state nasa-modal__state--error">
            {error}
          </div>
        )}

        {!loading && !error && result && result.data.length === 0 && (
          <div className="nasa-modal__state">
            No results for “{submittedQuery}”.
          </div>
        )}

        {!loading && !error && result && result.data.length > 0 && (
          <>
            <div className="nasa-modal__meta">
              {result.data.length} results ·{' '}
              <span className="nasa-modal__source">Source: images.nasa.gov</span>
              {result.isStale && (
                <span className="iss-telemetry__badge iss-telemetry__badge--stale">
                  STALE
                </span>
              )}
            </div>
            <div className="nasa-modal__grid">
              {result.data.map((item) => (
                <a
                  key={item.id}
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nasa-card"
                >
                  {item.thumbnailUrl && (
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      loading="lazy"
                      className="nasa-card__thumb"
                    />
                  )}
                  <div className="nasa-card__title">{item.title}</div>
                  {item.creator && (
                    <div className="nasa-card__creator">{item.creator}</div>
                  )}
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
