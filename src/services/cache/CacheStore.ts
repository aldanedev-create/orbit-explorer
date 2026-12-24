export interface CacheEntry<T = unknown> {
  cacheKey: string
  payload: T
  sourceUrl: string
  fetchedAt: string
  expiresAt: string
}

export interface CacheStore {
  get<T>(key: string): Promise<CacheEntry<T> | null>
  set<T>(entry: CacheEntry<T>): Promise<void>
  delete(key: string): Promise<void>
  clear(): Promise<void>
}
