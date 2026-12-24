/** Probe whether IndexedDB is usable in this browser session. */
export async function isIndexedDBAvailable(): Promise<boolean> {
  if (typeof indexedDB === 'undefined') return false
  return new Promise((resolve) => {
    let resolved = false
    const done = (v: boolean) => {
      if (!resolved) {
        resolved = true
        resolve(v)
      }
    }
    const timer = setTimeout(() => done(false), 2000)
    try {
      const req = indexedDB.open('orbit-explorer-probe')
      req.onsuccess = () => {
        clearTimeout(timer)
        try {
          req.result.close()
          indexedDB.deleteDatabase('orbit-explorer-probe')
        } catch {
          /* ignore */
        }
        done(true)
      }
      req.onerror = () => {
        clearTimeout(timer)
        done(false)
      }
      req.onblocked = () => {
        clearTimeout(timer)
        done(false)
      }
    } catch {
      clearTimeout(timer)
      done(false)
    }
  })
}
