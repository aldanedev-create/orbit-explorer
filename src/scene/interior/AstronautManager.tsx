import { useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { Vector3 } from 'three'
import type { Group } from 'three'
import { useAppStore } from '@/store/app.store'
import { ASTRONAUTS, WAYPOINTS } from '@/simulation/astronauts'
import type { AstronautRuntime, AstronautState } from '@/simulation/types'
import { integrateMovement, distanceSq } from '@/simulation/movement/MovementController'
import { chooseNextWaypoint } from '@/simulation/movement/WaypointNavigator'
import { nextAutonomousState } from '@/simulation/core/AstronautStateMachine'
import {
  ASTRONAUT_BOUNDS,
  AUTONOMOUS_SPEED,
  CONTROLLED_SPEED,
  DAMPING,
  ARRIVAL_RADIUS,
  WORK_MIN_SECONDS,
  WORK_MAX_SECONDS,
} from '@/simulation/movement/MovementConfig'
import AstronautModel from '@/scene/astronauts/AstronautModel'
import AstronautGLB from '@/scene/astronauts/AstronautGLB'
import GLBErrorBoundary from '@/components/feedback/GLBErrorBoundary'

interface Props {
  runtimeRef: RefObject<Map<string, AstronautRuntime>>
}

function randomWorkSeconds() {
  return WORK_MIN_SECONDS + Math.random() * (WORK_MAX_SECONDS - WORK_MIN_SECONDS)
}

export default function AstronautManager({ runtimeRef }: Props) {
  const { camera } = useThree()
  const groupRefs = useRef<Map<string, Group>>(new Map())
  const keysRef = useRef<Record<string, boolean>>({})
  const stateByAstroRef = useRef<Record<string, AstronautState>>({})

  const selectedId = useAppStore((s) => s.selectedAstronautId)
  const controllingId = useAppStore((s) => s.controllingAstronautId)
  const selectAstronaut = useAppStore((s) => s.selectAstronaut)
  const setAstronautState = useAppStore((s) => s.setAstronautState)

  // Initialize runtimes on mount
  useEffect(() => {
    runtimeRef.current.clear()
    ASTRONAUTS.forEach((a, i) => {
      runtimeRef.current.set(a.id, {
        id: a.id,
        position: {
          x: a.initialPosition[0],
          y: a.initialPosition[1],
          z: a.initialPosition[2],
        },
        velocity: { x: 0, y: 0, z: 0 },
        waypointId: null,
        waitTimer: 0,
        phase: i * 2.094,
      })
    })
  }, [runtimeRef])

  // Keyboard listeners
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      keysRef.current[k] = true
      // F toggles control when an astronaut is selected
      if (k === 'f') {
        const s = useAppStore.getState()
        if (s.controllingAstronautId) {
          s.stopControl()
        } else if (s.selectedAstronautId) {
          s.startControl(s.selectedAstronautId)
        }
      }
      if (k === 'escape' && useAppStore.getState().controllingAstronautId) {
        useAppStore.getState().stopControl()
      }
    }
    const up = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])

  // Per-frame simulation
  const tmpForward = useRef(new Vector3())
  const tmpRight = useRef(new Vector3())

  useFrame((stateThree, delta) => {
    const t = stateThree.clock.elapsedTime
    const dt = Math.min(delta, 0.1) // clamp huge delta (tab switch)

    for (const def of ASTRONAUTS) {
      const rt = runtimeRef.current.get(def.id)
      const group = groupRefs.current.get(def.id)
      if (!rt || !group) continue

      const isControlled = controllingId === def.id

      if (isControlled) {
        // Camera-relative WASD control
        camera.getWorldDirection(tmpForward.current)
        tmpForward.current.y = 0
        if (tmpForward.current.lengthSq() > 0.0001) tmpForward.current.normalize()
        tmpRight.current
          .crossVectors(tmpForward.current, new Vector3(0, 1, 0))
          .normalize()

        const ax = 0
        const az = 0
        let accelX = 0
        let accelZ = 0
        const k = keysRef.current
        if (k['w'] || k['arrowup']) {
          accelX += tmpForward.current.x
          accelZ += tmpForward.current.z
        }
        if (k['s'] || k['arrowdown']) {
          accelX -= tmpForward.current.x
          accelZ -= tmpForward.current.z
        }
        if (k['d'] || k['arrowright']) {
          accelX += tmpRight.current.x
          accelZ += tmpRight.current.z
        }
        if (k['a'] || k['arrowleft']) {
          accelX -= tmpRight.current.x
          accelZ -= tmpRight.current.z
        }
        // Normalize diagonal
        const mag = Math.hypot(accelX, accelZ)
        if (mag > 0.001) {
          accelX = (accelX / mag) * CONTROLLED_SPEED
          accelZ = (accelZ / mag) * CONTROLLED_SPEED
        }
        void ax
        void az

        const res = integrateMovement(
          rt.position,
          rt.velocity,
          { x: accelX, y: 0, z: accelZ },
          DAMPING,
          dt,
          ASTRONAUT_BOUNDS,
        )
        rt.position = res.position
        rt.velocity = res.velocity
      } else {
        // Autonomous
        if (rt.waitTimer > 0) {
          rt.waitTimer -= dt
        } else if (!rt.waypointId) {
          const wp = chooseNextWaypoint(rt.position, WAYPOINTS)
          rt.waypointId = wp ? wp.id : null
        } else {
          const wp = WAYPOINTS.find((w) => w.id === rt.waypointId)
          if (!wp) {
            rt.waypointId = null
          } else {
            const arrived =
              distanceSq(rt.position, wp.position) <
              ARRIVAL_RADIUS * ARRIVAL_RADIUS
            if (arrived) {
              rt.waypointId = null
              rt.waitTimer = randomWorkSeconds()
            } else {
              // Steer toward waypoint
              const dx = wp.position.x - rt.position.x
              const dz = wp.position.z - rt.position.z
              const len = Math.hypot(dx, dz) || 1
              const accelX = (dx / len) * AUTONOMOUS_SPEED
              const accelZ = (dz / len) * AUTONOMOUS_SPEED
              const res = integrateMovement(
                rt.position,
                rt.velocity,
                { x: accelX, y: 0, z: accelZ },
                DAMPING,
                dt,
                ASTRONAUT_BOUNDS,
              )
              rt.position = res.position
              rt.velocity = res.velocity
            }
          }
        }
      }

      // Evaluate state
      const speed = Math.hypot(rt.velocity.x, rt.velocity.z)
      const newState = nextAutonomousState({
        isControlled,
        hasWaypoint: !!rt.waypointId,
        arrived: rt.waypointId
          ? (() => {
              const wp = WAYPOINTS.find((w) => w.id === rt.waypointId)
              return wp
                ? distanceSq(rt.position, wp.position) <
                    ARRIVAL_RADIUS * ARRIVAL_RADIUS
                : false
            })()
          : false,
        waitTimer: rt.waitTimer,
        isMoving: speed > 0.05,
      })

      if (stateByAstroRef.current[def.id] !== newState) {
        stateByAstroRef.current[def.id] = newState
        setAstronautState(def.id, newState)
      }

      // Visual: bob + rotation
      let bobAmp = 0.04
      if (newState === 'FLOATING') bobAmp = 0.09
      else if (newState === 'WORKING') bobAmp = 0.03
      else if (newState === 'CONTROLLED') bobAmp = 0.02
      const bob = Math.sin(t * 1.4 + rt.phase) * bobAmp

      group.position.set(rt.position.x, rt.position.y + bob, rt.position.z)

      // Facing
      if (newState === 'CONTROLLED') {
        // Face movement direction if moving; else face camera
        if (speed > 0.05) {
          group.rotation.y = Math.atan2(rt.velocity.x, rt.velocity.z)
        } else {
          const dx = camera.position.x - rt.position.x
          const dz = camera.position.z - rt.position.z
          group.rotation.y = Math.atan2(dx, dz)
        }
      } else if (newState === 'MOVING' && rt.waypointId) {
        const wp = WAYPOINTS.find((w) => w.id === rt.waypointId)
        if (wp) {
          const dx = wp.position.x - rt.position.x
          const dz = wp.position.z - rt.position.z
          group.rotation.y = Math.atan2(dx, dz)
        }
      } else if (newState === 'FLOATING') {
        // Slow drift rotation
        group.rotation.y += dt * 0.15
      }
    }
  })

  return (
    <>
      {ASTRONAUTS.map((def) => {
        const isSelected = selectedId === def.id
        const isControlled = controllingId === def.id
        const state = stateByAstroRef.current[def.id] ?? 'IDLE'
        return (
          <group
            key={def.id}
            ref={(el) => {
              if (el) groupRefs.current.set(def.id, el)
              else groupRefs.current.delete(def.id)
            }}
            position={def.initialPosition}
            onClick={(e) => {
              e.stopPropagation()
              selectAstronaut(def.id)
            }}
            onPointerOver={(e) => {
              e.stopPropagation()
              document.body.style.cursor = 'pointer'
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'default'
            }}
          >
            <GLBErrorBoundary
              fallback={
                <AstronautModel
                  accentColor={def.accentColor}
                  isSelected={isSelected}
                  isControlled={isControlled}
                  state={state}
                />
              }
            >
              <Suspense
                fallback={
                  <AstronautModel
                    accentColor={def.accentColor}
                    isSelected={isSelected}
                    isControlled={isControlled}
                    state={state}
                  />
                }
              >
                <AstronautGLB
                  accentColor={def.accentColor}
                  isSelected={isSelected}
                  isControlled={isControlled}
                  state={state}
                  height={1.15}
                />
              </Suspense>
            </GLBErrorBoundary>
          </group>
        )
      })}
    </>
  )
}
