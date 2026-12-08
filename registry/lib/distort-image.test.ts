import { describe, expect, test } from 'vitest'

import { coverScale, modeWeights } from '@/lib/distort-image'

describe('modeWeights', () => {
  test('un seul effet actif à la fois, Off coupe tout', () => {
    expect(modeWeights('prism')).toEqual([0, 1, 0])
    expect(modeWeights('off')).toEqual([0, 0, 0])
  })
})

describe('coverScale', () => {
  test('une image plus large que le cadre est rognée sur les côtés', () => {
    const [x, y] = coverScale(2, 1)

    expect(x).toBeCloseTo(0.5)
    expect(y).toBe(1)
  })

  test('une image plus haute est rognée en haut et en bas', () => {
    const [x, y] = coverScale(0.5, 1)

    expect(x).toBe(1)
    expect(y).toBeCloseTo(0.5)
  })
})
