import { getDB } from '../db'
import { SINGLETON_ID } from '../schema'
import type { ExplorationProgressRecord } from '../schema'
import { mergeProgress } from '../defaults'

export async function getProgress(): Promise<ExplorationProgressRecord | null> {
  try {
    const row = await getDB().explorationProgress.get(SINGLETON_ID)
    return row ? mergeProgress(row) : null
  } catch (err) {
    console.warn('[db] getProgress failed', err)
    return null
  }
}

export async function saveProgress(
  p: Omit<ExplorationProgressRecord, 'id' | 'lastVisitedAt'>,
): Promise<boolean> {
  try {
    await getDB().explorationProgress.put({
      id: SINGLETON_ID,
      ...p,
      lastVisitedAt: new Date().toISOString(),
    })
    return true
  } catch (err) {
    console.warn('[db] saveProgress failed', err)
    return false
  }
}
