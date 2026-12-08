import { describe, expect, test } from 'vitest'

import { vortexPose } from '@/lib/poster-vortex'

describe('vortexPose', () => {
  test('chaque affiche avance vers la caméra puis repart au fond', () => {
    const near = vortexPose(0, 10, 0.98)
    const back = vortexPose(0, 10, 1.02)

    expect(near.z).toBeGreaterThan(back.z)
  })

  test('les affiches tournent autour de l’axe en avançant', () => {
    const start = vortexPose(0, 10, 0)
    const later = vortexPose(0, 10, 0.25)

    expect(Math.atan2(later.y, later.x)).not.toBeCloseTo(Math.atan2(start.y, start.x))
  })

  test('elles s’effacent au fond et juste avant de passer la caméra', () => {
    expect(vortexPose(0, 10, 0).opacity).toBeCloseTo(0)
    expect(vortexPose(0, 10, 0.5).opacity).toBe(1)
  })
})
