import { describe, expect, test } from 'vitest'

import { rulerTicks, scrollFromPointer, swell, thumbLength, thumbMiddle } from '@/lib/scroll-ruler'

describe('rulerTicks', () => {
  test('pose un trait tous les 11 px, centré dans la hauteur', () => {
    const ticks = rulerTicks(100, 11)

    expect(ticks.count).toBe(10)
    expect(ticks.first).toBeCloseTo(0)
  })

  test('aucun trait sans hauteur', () => {
    expect(rulerTicks(0, 11).count).toBe(0)
  })
})

describe('thumbLength', () => {
  test('suit la part visible de la page sans descendre sous le minimum', () => {
    const length = thumbLength(900, 900, 49000, 88)

    expect(length).toBe(88)
  })

  test('une page courte donne un long repère', () => {
    expect(thumbLength(900, 900, 900, 88)).toBe(450)
  })
})

describe('thumbMiddle', () => {
  test('en haut de page, le repère touche le haut', () => {
    expect(thumbMiddle(0, 900, 100)).toBe(50)
  })

  test('en bas de page, il touche le bas', () => {
    expect(thumbMiddle(1, 900, 100)).toBe(850)
  })
})

describe('swell', () => {
  test('plein dans le repère, nul loin de lui, en cosinus entre les deux', () => {
    expect(swell(0, 100, 55)).toBe(1)
    expect(swell(200, 100, 55)).toBe(0)
    expect(swell(50 + 27.5, 100, 55)).toBeCloseTo(0.5)
  })
})

describe('scrollFromPointer', () => {
  test('cliquer au milieu de la règle mène au milieu de la page', () => {
    expect(scrollFromPointer(450, 900, 100)).toBeCloseTo(0.5)
  })
})
