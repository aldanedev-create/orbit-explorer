import type { CacheEntry, CacheStore } from '@/services/cache/CacheStore'
import { getDB } from './db'

export class DexieCacheStore implements CacheStore {
  async get<T>(key: string): Promise<CacheEntry<T> | null> {
    try {
      const row = await getDB().cachedContent.get(key)
      if (!row) return null
      return {
        cacheKey: row.cacheKey,
        payload: row.payload as T,
        sourceUrl: row.sourceUrl,
        fetchedAt: row.fetchedAt,
        expiresAt: row.expiresAt,
      }
    } catch (err) {
      console.warn('[cache] Dexie.get failed', err)
      return null
    }
  }

  async set<T>(entry: CacheEntry<T>): Promise<void> {
    try {
      await getDB().cachedContent.put({
        cacheKey: entry.cacheKey,
        payload: entry.payload,
        sourceUrl: entry.sourceUrl,
        fetchedAt: entry.fetchedAt,
        expiresAt: entry.expiresAt,
      })
    } catch (err) {
      console.warn('[cache] Dexie.set failed', err)
    }
  }

  async delete(key: string): Promise<void> {
    try {
      await getDB().cachedContent.delete(key)
    } catch (err) {
      console.warn('[cache] Dexie.delete failed', err)
    }
  }

  async clear(): Promise<void> {
    try {
      await getDB().cachedContent.clear()
    } catch (err) {
      console.warn('[cache] Dexie.clear failed', err)
    }
  }
}
