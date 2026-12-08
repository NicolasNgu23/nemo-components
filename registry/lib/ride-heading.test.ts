import { describe, expect, test } from 'vitest'

import { letterWindow, rideOffset } from '@/lib/ride-heading'

describe('rideOffset', () => {
  test('le titre entre par la droite et sort par la gauche', () => {
    expect(rideOffset(0, 1000, 3000)).toBe(2000)
    expect(rideOffset(0.5, 1000, 3000)).toBe(0)
    expect(rideOffset(1, 1000, 3000)).toBe(-2000)
  })
})

describe('letterWindow', () => {
  test('une lettre se révèle quand elle traverse l’écran', () => {
    const [start, end] = letterWindow(1500, 1000, 3000)

    expect(start).toBeCloseTo(0.375)
    expect(end).toBeCloseTo(0.375 + 0.55 * 0.25)
  })

  test('la fenêtre ne dépasse pas la fin du trajet', () => {
    expect(letterWindow(2990, 1000, 3000, 2)[1]).toBe(1)
  })
})
