import { httpGet } from '../http/get'
import { fetchWithCache } from '../cache/cacheHelpers'
import { getCacheStore } from '../cache'
import type { CacheResult } from '../cache/cacheHelpers'
import type { IssPosition } from '../types'

const ISS_POSITION_URL = 'https://api.wheretheiss.at/v1/satellites/25544'
const TTL_SECONDS = 60

interface WhereTheIssRaw {
  latitude?: number
  longitude?: number
  altitude?: number
  velocity?: number
  visibility?: string
  timestamp?: number
}

function normalize(raw: WhereTheIssRaw, fetchedAt: string): IssPosition {
  if (
    typeof raw.latitude !== 'number' ||
    typeof raw.longitude !== 'number' ||
    typeof raw.altitude !== 'number' ||
    typeof raw.velocity !== 'number' ||
    typeof raw.timestamp !== 'number'
  ) {
    throw new Error('Invalid ISS position response')
  }
  return {
    latitude: raw.latitude,
    longitude: raw.longitude,
    altitude: raw.altitude,
    velocity: raw.velocity,
    visibility: raw.visibility ?? 'unknown',
    timestamp: raw.timestamp,
    fetchedAt,
    sourceUrl: ISS_POSITION_URL,
  }
}

export async function fetchIssPosition(
  options: { forceRefresh?: boolean } = {},
): Promise<CacheResult<IssPosition>> {
  return fetchWithCache<IssPosition>(
    getCacheStore(),
    'iss-position',
    TTL_SECONDS,
    async () => {
      const raw = await httpGet<WhereTheIssRaw>(ISS_POSITION_URL)
      const fetchedAt = new Date().toISOString()
      return { data: normalize(raw, fetchedAt), sourceUrl: ISS_POSITION_URL }
    },
    { forceRefresh: options.forceRefresh },
  )
}
