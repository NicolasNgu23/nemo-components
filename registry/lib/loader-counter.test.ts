import { describe, expect, test } from 'vitest'

import { countStep } from '@/lib/loader-counter'

describe('countStep', () => {
  test('ne dépasse jamais la cible', () => {
    expect(countStep(0.95, 1, 1)).toBe(1)
  })

  test('avance d’au moins la moitié de la course par seconde quand il reste peu', () => {
    const next = countStep(0.9, 0.95, 0.1)

    expect(next).toBeCloseTo(0.95)
  })

  test('ne va jamais plus vite que la course entière en 1,2 s', () => {
    const next = countStep(0, 1, 0.12)

    expect(next).toBeCloseTo(0.1)
  })

  test('ne recule pas si la cible baisse', () => {
    expect(countStep(0.5, 0.2, 0.1)).toBe(0.5)
  })
})
