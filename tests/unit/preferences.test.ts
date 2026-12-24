import { describe, it, expect } from 'vitest'
import { defaultPreferences, mergePreferences } from '@/database/defaults'

describe('defaultPreferences', () => {
  it('returns sensible defaults', () => {
    const p = defaultPreferences()
    expect(p.id).toBe('singleton')
    expect(p.cameraSensitivity).toBe(1.0)
    expect(p.graphicsQuality).toBe('high')
    expect(p.reducedMotion).toBe(false)
    expect(p.audioEnabled).toBe(false)
  })
})

describe('mergePreferences', () => {
  it('returns defaults when saved is null', () => {
    const p = mergePreferences(null)
    expect(p.cameraSensitivity).toBe(1.0)
    expect(p.graphicsQuality).toBe('high')
  })

  it('overrides defaults with saved values', () => {
    const p = mergePreferences({
      cameraSensitivity: 1.5,
      graphicsQuality: 'low',
      reducedMotion: true,
    })
    expect(p.cameraSensitivity).toBe(1.5)
    expect(p.graphicsQuality).toBe('low')
    expect(p.reducedMotion).toBe(true)
    expect(p.audioEnabled).toBe(false)
  })
})
