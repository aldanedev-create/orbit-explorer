import Dexie from 'dexie'
import type { Table } from 'dexie'
import type {
  PreferencesRecord,
  ExplorationProgressRecord,
  BookmarkRecord,
  CachedContentRecord,
} from './schema'
import { DB_NAME, DB_VERSION } from './schema'

export class OrbitExplorerDB extends Dexie {
  preferences!: Table<PreferencesRecord, string>
  explorationProgress!: Table<ExplorationProgressRecord, string>
  bookmarks!: Table<BookmarkRecord, number>
  cachedContent!: Table<CachedContentRecord, string>

  constructor() {
    super(DB_NAME)
    this.version(DB_VERSION).stores({
      preferences: 'id',
      explorationProgress: 'id',
      bookmarks: '++id, contentType, contentId, createdAt',
      cachedContent: 'cacheKey, expiresAt',
    })
  }
}

let instance: OrbitExplorerDB | null = null

export function getDB(): OrbitExplorerDB {
  if (!instance) instance = new OrbitExplorerDB()
  return instance
}
