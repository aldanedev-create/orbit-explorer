import { useAppStore } from '@/store/app.store'

const TOTAL_MODULES = 3
const TOTAL_CONSOLES = 3

export default function ProgressBadge() {
  const progress = useAppStore((s) => s.progress)

  return (
    <div className="progress-badge" aria-label="Exploration progress">
      <strong>{progress.visitedModuleIds.length}</strong>/{TOTAL_MODULES} modules
      {' · '}
      <strong>{progress.discoveredItemIds.length}</strong>/{TOTAL_CONSOLES}{' '}
      consoles
    </div>
  )
}
