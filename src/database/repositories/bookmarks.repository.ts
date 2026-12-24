import { getDB } from '../db'
import type { BookmarkRecord } from '../schema'

export async function listBookmarks(): Promise<BookmarkRecord[]> {
  try {
    return await getDB().bookmarks.toArray()
  } catch (err) {
    console.warn('[db] listBookmarks failed', err)
    return []
  }
}

export async function addBookmark(
  b: Omit<BookmarkRecord, 'id' | 'createdAt'>,
): Promise<number | null> {
  try {
    const id = await getDB().bookmarks.add({
      ...b,
      createdAt: new Date().toISOString(),
    })
    return id as number
  } catch (err) {
    console.warn('[db] addBookmark failed', err)
    return null
  }
}

export async function deleteBookmark(id: number): Promise<boolean> {
  try {
    await getDB().bookmarks.delete(id)
    return true
  } catch (err) {
    console.warn('[db] deleteBookmark failed', err)
    return false
  }
}
