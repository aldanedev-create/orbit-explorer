import { describe, it, expect, vi } from 'vitest'
import { fetchWithCache, isExpired } from '@/services/cache/cacheHelpers'
import { MemoryCacheStore } from '@/services/cache/MemoryCacheStore'

describe('isExpired', () => {
  it('returns true when expiresAt is in the past', () => {
    expect(isExpired({ expiresAt: '2020-01-01T00:00:00Z' })).toBe(true)
  })

  it('returns false when expiresAt is in the future', () => {
    expect(isExpired({ expiresAt: '2099-01-01T00:00:00Z' })).toBe(false)
  })
})

describe('fetchWithCache', () => {
  it('calls fetcher when cache is empty and caches the result', async () => {
    const store = new MemoryCacheStore()
    const fetcher = vi.fn(async () => ({
      data: { n: 1 },
      sourceUrl: 'https://example.test',
    }))
    const res = await fetchWithCache(store, 'k', 60, fetcher)
    expect(fetcher).toHaveBeenCalledOnce()
    expect(res.fromCache).toBe(false)
    expect(res.isStale).toBe(false)
    expect(res.data).toEqual({ n: 1 })
    expect(await store.get('k')).not.toBeNull()
  })

  it('returns cached data when fresh', async () => {
    const store = new MemoryCacheStore()
    let call = 0
    const fetcher = vi.fn(async () => ({
      data: { n: ++call },
      sourceUrl: 'https://example.test',
    }))
    await fetchWithCache(store, 'k', 60, fetcher)
    const res2 = await fetchWithCache(store, 'k', 60, fetcher)
    expect(fetcher).toHaveBeenCalledOnce()
    expect(res2.fromCache).toBe(true)
    expect(res2.isStale).toBe(false)
    expect(res2.data).toEqual({ n: 1 })
  })

  it('re-fetches when cache is expired', async () => {
    const store = new MemoryCacheStore()
    let call = 0
    const fetcher = vi.fn(async () => ({
      data: { n: ++call },
      sourceUrl: 'https://example.test',
    }))
    const past = () => Date.parse('2020-01-01T00:00:00Z')
    await fetchWithCache(store, 'k', 60, fetcher, { now: past })
    const res2 = await fetchWithCache(store, 'k', 60, fetcher, {
      now: () => Date.now(),
    })
    expect(fetcher).toHaveBeenCalledTimes(2)
    expect(res2.data).toEqual({ n: 2 })
  })

  it('falls back to stale cache when fetch fails', async () => {
    const store = new MemoryCacheStore()
    const fetcher = vi.fn(async () => ({
      data: { n: 1 },
      sourceUrl: 'https://example.test',
    }))
    await fetchWithCache(store, 'k', 60, fetcher)
    const failing = vi.fn(async () => {
      throw new Error('offline')
    })
    const res = await fetchWithCache(store, 'k', 60, failing, {
      forceRefresh: true,
    })
    expect(res.fromCache).toBe(true)
    expect(res.isStale).toBe(true)
    expect(res.data).toEqual({ n: 1 })
  })

  it('throws when fetch fails and no cache exists', async () => {
    const store = new MemoryCacheStore()
    const failing = vi.fn(async () => {
      throw new Error('offline')
    })
    await expect(fetchWithCache(store, 'k', 60, failing)).rejects.toThrow(
      'offline',
    )
  })
})
