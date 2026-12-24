import type { CacheEntry, CacheStore } from './CacheStore'

export class MemoryCacheStore implements CacheStore {
  private entries = new Map<string, CacheEntry<unknown>>()

  async get<T>(key: string): Promise<CacheEntry<T> | null> {
    return (this.entries.get(key) as CacheEntry<T> | undefined) ?? null
  }

  async set<T>(entry: CacheEntry<T>): Promise<void> {
    this.entries.set(entry.cacheKey, entry as CacheEntry<unknown>)
  }

  async delete(key: string): Promise<void> {
    this.entries.delete(key)
  }

  async clear(): Promise<void> {
    this.entries.clear()
  }
}
