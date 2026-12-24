import { Suspense } from 'react'
import StarField from './StarField'
import Earth, { EarthLoading } from './Earth'

export default function SpaceEnvironment() {
  return (
    <>
      <color attach="background" args={['#000000']} />

      <StarField />

      <Suspense fallback={<EarthLoading />}>
        <Earth />
      </Suspense>

      <ambientLight intensity={0.15} />
      <directionalLight position={[50, 20, 30]} intensity={2.5} />
    </>
  )
}
