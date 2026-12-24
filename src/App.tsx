import { useEffect } from 'react'
import SceneCanvas from '@/scene/SceneCanvas'
import InfoPanel from '@/components/panels/InfoPanel'
import ModeToggleButton from '@/components/hud/ModeToggleButton'
import InteriorHUD from '@/components/hud/InteriorHUD'
import NasaMediaButton from '@/components/hud/NasaMediaButton'
import IssTelemetryHUD from '@/components/hud/IssTelemetryHUD'
import SettingsButton from '@/components/hud/SettingsButton'
import ProgressBadge from '@/components/hud/ProgressBadge'
import StorageNotice from '@/components/hud/StorageNotice'
import { useAppStore } from '@/store/app.store'

export default function App() {
  const reducedMotion = useAppStore((s) => s.preferences.reducedMotion)

  useEffect(() => {
    document.body.classList.toggle('reduce-motion', reducedMotion)
  }, [reducedMotion])

  return (
    <>
      <SceneCanvas />
      <div className="hud-top-left">
        <ModeToggleButton />
        <NasaMediaButton />
        <SettingsButton />
      </div>
      <ProgressBadge />
      <IssTelemetryHUD />
      <InteriorHUD />
      <InfoPanel />
      <StorageNotice />
    </>
  )
}
