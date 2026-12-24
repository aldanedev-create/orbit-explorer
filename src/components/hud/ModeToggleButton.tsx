import { useAppStore } from '@/store/app.store'

export default function ModeToggleButton() {
  const mode = useAppStore((s) => s.mode)
  const setMode = useAppStore((s) => s.setMode)

  const handleClick = () => {
    console.log('[toggle] fired. mode=' + mode)
    try {
      if (document.pointerLockElement) {
        console.log('[toggle] exitPointerLock')
        document.exitPointerLock()
      }
    } catch (err) {
      console.warn('[toggle] exitPointerLock threw', err)
    }
    const next = mode === 'exterior' ? 'interior' : 'exterior'
    console.log('[toggle] setMode(' + next + ')')
    setMode(next)
  }

  return (
    <button type="button" className="hud-button" onClick={handleClick}>
      {mode === 'exterior' ? 'Enter Station' : 'Exit to Exterior'}
    </button>
  )
}
