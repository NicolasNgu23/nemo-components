import { describe, expect, test } from 'vitest'

import { barStep, screenScale } from '@/lib/handoff-zoom'

const rest = { want: 0, at: 0, v: 0, idle: 0 }

describe('barStep', () => {
  test('la barre se remplit avec la molette, 700 px pour la remplir', () => {
    const state = barStep(rest, 350, 0.016)

    expect(state.want).toBeCloseTo(0.5)
  })

  test('sans molette, elle se vide après une courte pause', () => {
    let state = barStep(rest, 350, 0.016)

    for (let index = 0; index < 60; index++) state = barStep(state, 0, 0.016)

    expect(state.want).toBeLessThan(0.5)
  })

  test('une fois pleine, elle reste pleine', () => {
    let state = barStep(rest, 800, 0.016)

    for (let index = 0; index < 60; index++) state = barStep(state, 0, 0.016)

    expect(state.want).toBe(1)
  })

  test('l’affichage suit la demande avec un ressort', () => {
    let state = barStep(rest, 700, 0.016)

    for (let index = 0; index < 120; index++) state = barStep(state, 0, 0.016)

    expect(state.at).toBeCloseTo(1, 1)
  })
})

describe('screenScale', () => {
  test('au repos l’aperçu fait les deux tiers, ouvert il remplit l’écran', () => {
    expect(screenScale(0)).toBeCloseTo(0.66)
    expect(screenScale(1)).toBe(1)
  })
})
