import { lazy, Suspense, useState } from 'react'

const PreferencesPanel = lazy(() => import('@/components/settings/PreferencesPanel'))

export default function SettingsButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className="hud-button"
        onClick={() => setOpen(true)}
      >
        Settings
      </button>
      {open && (
        <Suspense fallback={null}>
          <PreferencesPanel onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
