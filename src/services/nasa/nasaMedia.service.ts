import { httpGet } from '../http/get'
import { fetchWithCache } from '../cache/cacheHelpers'
import { getCacheStore } from '../cache'
import type { CacheResult } from '../cache/cacheHelpers'
import type { NasaMediaItem } from '../types'

const SEARCH_BASE = 'https://images-api.nasa.gov/search'
const TTL_SECONDS = 60 * 60 // 1 hour

interface NasaSearchItemRaw {
  data?: Array<{
    nasa_id?: string
    title?: string
    description?: string
    date_created?: string
    photographer?: string
    secondary_creator?: string
    center?: string
  }>
  links?: Array<{ href?: string; rel?: string; render?: string }>
}

interface NasaSearchResponseRaw {
  collection?: {
    items?: NasaSearchItemRaw[]
  }
}

function normalizeItem(
  raw: NasaSearchItemRaw,
  fetchedAt: string,
): NasaMediaItem | null {
  const meta = raw.data?.[0]
  if (!meta || !meta.nasa_id) return null
  const preview = raw.links?.find((l) => l.rel === 'preview')
  const sourceUrl = `https://images.nasa.gov/details/${meta.nasa_id}`
  return {
    id: meta.nasa_id,
    title: (meta.title ?? '').trim() || 'Untitled NASA image',
    description: (meta.description ?? '').trim(),
    thumbnailUrl: preview?.href ?? null,
    creator:
      meta.photographer ?? meta.secondary_creator ?? meta.center ?? null,
    dateCreated: meta.date_created ?? null,
    sourceUrl,
    fetchedAt,
  }
}

export async function searchNasaImages(
  query: string,
  options: { pageSize?: number; forceRefresh?: boolean } = {},
): Promise<CacheResult<NasaMediaItem[]>> {
  const pageSize = options.pageSize ?? 12
  const trimmed = query.trim()

  if (!trimmed) {
    const nowIso = new Date().toISOString()
    return {
      data: [],
      fromCache: false,
      isStale: false,
      fetchedAt: nowIso,
      expiresAt: nowIso,
      sourceUrl: SEARCH_BASE,
    }
  }

  const url = `${SEARCH_BASE}?q=${encodeURIComponent(trimmed)}&media_type=image&page_size=${pageSize}`
  const cacheKey = `nasa-media:${trimmed.toLowerCase()}:${pageSize}`

  return fetchWithCache<NasaMediaItem[]>(
    getCacheStore(),
    cacheKey,
    TTL_SECONDS,
    async () => {
      const raw = await httpGet<NasaSearchResponseRaw>(url)
      const items = raw.collection?.items ?? []
      const fetchedAt = new Date().toISOString()
      const normalized = items
        .map((item) => normalizeItem(item, fetchedAt))
        .filter((item): item is NasaMediaItem => item !== null)
      return { data: normalized, sourceUrl: url }
    },
    { forceRefresh: options.forceRefresh },
  )
}
