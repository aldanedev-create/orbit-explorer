import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { fetchIssPosition } from '@/services/iss-position/issPosition.service'
import { setCacheStore } from '@/services/cache'
import { MemoryCacheStore } from '@/services/cache/MemoryCacheStore'

const sample = {
  latitude: 51.64,
  longitude: -12.34,
  altitude: 420.5,
  velocity: 27580.5,
  visibility: 'daylight',
  timestamp: 1700000000,
}

beforeEach(() => {
  setCacheStore(new MemoryCacheStore())
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('fetchIssPosition', () => {
  it('normalizes the response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: true, json: async () => sample })),
    )
    const res = await fetchIssPosition()
    expect(res.data.latitude).toBe(51.64)
    expect(res.data.longitude).toBe(-12.34)
    expect(res.data.altitude).toBe(420.5)
    expect(res.data.velocity).toBe(27580.5)
    expect(res.data.timestamp).toBe(1700000000)
    expect(res.data.sourceUrl).toContain('wheretheiss.at')
  })

  it('throws on malformed response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: true,
        json: async () => ({ latitude: 'bad' }),
      })),
    )
    await expect(fetchIssPosition()).rejects.toThrow()
  })

  it('caches repeat calls', async () => {
    const fetchMock = vi.fn(async () => ({ ok: true, json: async () => sample }))
    vi.stubGlobal('fetch', fetchMock)
    await fetchIssPosition()
    await fetchIssPosition()
    expect(fetchMock).toHaveBeenCalledOnce()
  })
})
