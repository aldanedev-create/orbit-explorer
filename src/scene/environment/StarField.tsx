import { Stars } from '@react-three/drei'
import { useAppStore } from '@/store/app.store'

export default function StarField() {
  const reducedMotion = useAppStore((s) => s.preferences.reducedMotion)

  return (
    <Stars
      radius={100}
      depth={50}
      count={5000}
      factor={4}
      saturation={0}
      fade
      speed={reducedMotion ? 0 : 0.5}
    />
  )
}
