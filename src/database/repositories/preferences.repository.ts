import { getDB } from '../db'
import { SINGLETON_ID } from '../schema'
import type { PreferencesRecord } from '../schema'
import { mergePreferences } from '../defaults'

export async function getPreferences(): Promise<PreferencesRecord | null> {
  try {
    const row = await getDB().preferences.get(SINGLETON_ID)
    return row ? mergePreferences(row) : null
  } catch (err) {
    console.warn('[db] getPreferences failed', err)
    return null
  }
}

export async function savePreferences(
  prefs: Omit<PreferencesRecord, 'id' | 'updatedAt'>,
): Promise<boolean> {
  try {
    await getDB().preferences.put({
      id: SINGLETON_ID,
      ...prefs,
      updatedAt: new Date().toISOString(),
    })
    return true
  } catch (err) {
    console.warn('[db] savePreferences failed', err)
    return false
  }
}
