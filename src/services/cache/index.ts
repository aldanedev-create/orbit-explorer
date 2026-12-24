import { MemoryCacheStore } from './MemoryCacheStore'
import type { CacheStore } from './CacheStore'
import { isIndexedDBAvailable } from '@/database/storage'
import { DexieCacheStore } from '@/database/DexieCacheStore'

let store: CacheStore = new MemoryCacheStore()
let ready = false

export function getCacheStore(): CacheStore {
  return store
}

export function setCacheStore(next: CacheStore): void {
  store = next
}

export async function initCacheStore(): Promise<void> {
  if (ready) return
  try {
    if (await isIndexedDBAvailable()) {
      store = new DexieCacheStore()
    }
  } catch (err) {
    console.warn('[cache] initCacheStore failed, keeping memory store', err)
  }
  ready = true
}
