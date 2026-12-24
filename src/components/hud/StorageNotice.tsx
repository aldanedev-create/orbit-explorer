import { useAppStore } from '@/store/app.store'

export default function StorageNotice() {
  const available = useAppStore((s) => s.storageAvailable)
  const hydrated = useAppStore((s) => s.hydrated)

  if (!hydrated || available) return null

  return (
    <div className="storage-notice" role="status">
      ⚠ Local storage is unavailable in this browser session — preferences
      and progress will not persist after reload.
    </div>
  )
}
