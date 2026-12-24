import { Canvas } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import SpaceEnvironment from './environment/SpaceEnvironment'
import ISSModel from './station/ISSModel'
import ExteriorAstronauts from './station/ExteriorAstronauts'
import { ISS_POSITION } from './station/stationPlacement'
import ExteriorCamera from './cameras/ExteriorCamera'
import InteriorScene from './interior/InteriorScene'
import InteriorCamera from './interior/InteriorCamera'
import InteriorInteractions from './interior/InteriorInteractions'
import AstronautManager from './interior/AstronautManager'
import { useAppStore } from '@/store/app.store'
import type { AstronautRuntime } from '@/simulation/types'


function dprFor(quality: 'low' | 'medium' | 'high'): number | [number, number] {
  if (quality === 'low') return 1
  if (quality === 'medium') return 1.5
  return [1, 2]
}

export default function SceneCanvas() {
  const mode = useAppStore((s) => s.mode)
  const quality = useAppStore((s) => s.preferences.graphicsQuality)
  const runtimeRef = useRef<Map<string, AstronautRuntime>>(new Map())

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas
        camera={{ position: [14, 20, 22], fov: 50, near: 0.1, far: 1000 }}
        dpr={dprFor(quality)}
      >
        {mode === 'exterior' ? (
          <Suspense fallback={null}>
            <SpaceEnvironment />
            <ISSModel position={ISS_POSITION} />
            <ExteriorAstronauts />
            <ExteriorCamera target={ISS_POSITION} />
          </Suspense>
        ) : (
          <>
            <InteriorScene />
            <AstronautManager runtimeRef={runtimeRef} />
            <InteriorCamera runtimeRef={runtimeRef} />
            <InteriorInteractions />
          </>
        )}
      </Canvas>
    </div>
  )
}
