import { OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { Vector3 } from 'three'
import { useAppStore } from '@/store/app.store'

interface ExteriorCameraProps {
  target: [number, number, number]
}

interface OrbitControlsInstance {
  target: Vector3
  update: () => void
}

const TRANSITION_SECONDS = 0.7
const FOCUS_DISTANCE = 20

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export default function ExteriorCamera({ target: initialTarget }: ExteriorCameraProps) {
  const controls = useThree((s) => s.controls) as unknown as OrbitControlsInstance | null
  const { camera } = useThree()
  const focusTarget = useAppStore((s) => s.focusTarget)

  const anim = useRef({
    active: false,
    fromTarget: new Vector3(),
    toTarget: new Vector3(),
    fromCamera: new Vector3(),
    toCamera: new Vector3(),
    elapsed: 0,
  })

  useEffect(() => {
    if (!focusTarget || !controls) return

    const fromTarget = controls.target.clone()
    const toTarget = new Vector3(focusTarget[0], focusTarget[1], focusTarget[2])
    const fromCamera = camera.position.clone()

    // Preserve view direction, put camera at a consistent viewing distance
    const offsetDir = fromCamera.clone().sub(fromTarget).normalize()
    const toCamera = toTarget.clone().add(offsetDir.multiplyScalar(FOCUS_DISTANCE))

    anim.current = {
      active: true,
      fromTarget,
      toTarget,
      fromCamera,
      toCamera,
      elapsed: 0,
    }
  }, [focusTarget, controls, camera])

  useFrame((_, delta) => {
    if (!anim.current.active || !controls) return

    anim.current.elapsed += delta
    const t = Math.min(1, anim.current.elapsed / TRANSITION_SECONDS)
    const eased = easeInOutCubic(t)

    controls.target.lerpVectors(anim.current.fromTarget, anim.current.toTarget, eased)
    camera.position.lerpVectors(anim.current.fromCamera, anim.current.toCamera, eased)
    controls.update()

    if (t >= 1) {
      anim.current.active = false
    }
  })

  return (
    <OrbitControls
      makeDefault
      enablePan
      enableZoom
      enableRotate
      enableDamping
      dampingFactor={0.08}
      minDistance={14}
      maxDistance={60}
      maxPolarAngle={Math.PI * 0.65}
      target={initialTarget}
    />
  )
}
