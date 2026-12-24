import type { CacheEntry, CacheStore } from './CacheStore'

export interface CacheResult<T> {
  data: T
  fromCache: boolean
  isStale: boolean
  fetchedAt: string
  expiresAt: string
  sourceUrl: string
}

export type CacheFetcher<T> = () => Promise<{ data: T; sourceUrl: string }>

export interface FetchWithCacheOptions {
  forceRefresh?: boolean
  now?: () => number
}

export function isExpired(
  entry: Pick<CacheEntry<unknown>, 'expiresAt'>,
  now: number = Date.now(),
): boolean {
  return Date.parse(entry.expiresAt) <= now
}

export async function fetchWithCache<T>(
  store: CacheStore,
  cacheKey: string,
  ttlSeconds: number,
  fetcher: CacheFetcher<T>,
  options: FetchWithCacheOptions = {},
): Promise<CacheResult<T>> {
  const now = options.now ?? (() => Date.now())
  const forceRefresh = options.forceRefresh ?? false

  // Always look up the cache — we need it both for the fresh-hit fast path
  // AND for the stale fallback if the fetch fails.
  const cached = await store.get<T>(cacheKey)
  const expired = cached ? isExpired(cached, now()) : false

  // Fresh cache hit (unless caller explicitly asked to bypass it)
  if (cached && !expired && !forceRefresh) {
    return {
      data: cached.payload,
      fromCache: true,
      isStale: false,
      fetchedAt: cached.fetchedAt,
      expiresAt: cached.expiresAt,
      sourceUrl: cached.sourceUrl,
    }
  }

  try {
    const { data, sourceUrl } = await fetcher()
    const fetchedAtMs = now()
    const expiresAtMs = fetchedAtMs + ttlSeconds * 1000
    const entry: CacheEntry<T> = {
      cacheKey,
      payload: data,
      sourceUrl,
      fetchedAt: new Date(fetchedAtMs).toISOString(),
      expiresAt: new Date(expiresAtMs).toISOString(),
    }
    await store.set(entry)
    return {
      data,
      fromCache: false,
      isStale: false,
      fetchedAt: entry.fetchedAt,
      expiresAt: entry.expiresAt,
      sourceUrl,
    }
  } catch (err) {
    if (cached) {
      return {
        data: cached.payload,
        fromCache: true,
        isStale: true,
        fetchedAt: cached.fetchedAt,
        expiresAt: cached.expiresAt,
        sourceUrl: cached.sourceUrl,
      }
    }
    throw err
  }
}
