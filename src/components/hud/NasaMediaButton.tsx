import { lazy, Suspense, useState } from 'react'
import { useAppStore } from '@/store/app.store'

const NasaMediaPanel = lazy(() => import('@/components/panels/NasaMediaPanel'))

export default function NasaMediaButton() {
  const mode = useAppStore((s) => s.mode)
  const [open, setOpen] = useState(false)

  if (mode !== 'exterior') return null

  return (
    <>
      <button
        type="button"
        className="hud-button"
        onClick={() => setOpen(true)}
      >
        NASA Media
      </button>
      {open && (
        <Suspense fallback={null}>
          <NasaMediaPanel onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
