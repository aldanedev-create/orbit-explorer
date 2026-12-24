import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { searchNasaImages } from '@/services/nasa/nasaMedia.service'
import { setCacheStore } from '@/services/cache'
import { MemoryCacheStore } from '@/services/cache/MemoryCacheStore'

const sample = {
  collection: {
    items: [
      {
        data: [
          {
            nasa_id: 'iss001',
            title: 'ISS',
            description: 'The ISS',
            date_created: '2024-01-01',
            photographer: 'NASA',
          },
        ],
        links: [
          {
            href: 'https://images-assets.nasa.gov/image/iss001/iss001~thumb.jpg',
            rel: 'preview',
          },
        ],
      },
      {
        data: [{ nasa_id: 'iss002', title: 'ISS 2' }],
      },
      {
        data: [{}],
      },
    ],
  },
}

beforeEach(() => {
  setCacheStore(new MemoryCacheStore())
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('searchNasaImages', () => {
  it('normalizes items and drops ones without nasa_id', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: true, json: async () => sample })),
    )
    const res = await searchNasaImages('iss')
    expect(res.data).toHaveLength(2)
    expect(res.data[0].id).toBe('iss001')
    expect(res.data[0].thumbnailUrl).toContain('~thumb.jpg')
    expect(res.data[0].sourceUrl).toContain('iss001')
    expect(res.data[0].creator).toBe('NASA')
    expect(res.data[1].id).toBe('iss002')
    expect(res.data[1].thumbnailUrl).toBeNull()
  })

  it('returns empty array for blank query', async () => {
    const res = await searchNasaImages('   ')
    expect(res.data).toEqual([])
  })

  it('caches repeat queries', async () => {
    const fetchMock = vi.fn(async () => ({
      ok: true,
      json: async () => sample,
    }))
    vi.stubGlobal('fetch', fetchMock)
    await searchNasaImages('iss')
    await searchNasaImages('iss')
    expect(fetchMock).toHaveBeenCalledOnce()
  })

  it('throws when fetch returns HTTP error', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: false, status: 500, json: async () => ({}) })),
    )
    await expect(searchNasaImages('iss')).rejects.toThrow()
  })
})
