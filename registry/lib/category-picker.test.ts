import { describe, expect, test } from 'vitest'

import { itemOpacity, letterShift } from '@/lib/category-picker'

describe('itemOpacity', () => {
  test('l’élément choisi est plein, ses voisins s’effacent de plus en plus', () => {
    expect(itemOpacity(0)).toBe(1)
    expect(itemOpacity(1)).toBeCloseTo(0.6)
    expect(itemOpacity(2)).toBeCloseTo(0.5)
    expect(itemOpacity(5)).toBeCloseTo(0.2)
  })

  test('ne descend jamais sous 10 %', () => {
    expect(itemOpacity(20)).toBe(0.1)
  })
})

describe('letterShift', () => {
  test('les lettres de l’élément choisi glissent de toute la place de la flèche', () => {
    const shifts = [0, 1, 2, 3].map((index) => letterShift(0, index, 4, 40))

    for (const shift of shifts) expect(shift).toBe(40)
  })

  test('en route, la dernière lettre part avant la première', () => {
    const first = letterShift(0.5, 0, 4, 40)
    const last = letterShift(0.5, 3, 4, 40)

    expect(last).toBeGreaterThan(first)
  })

  test('loin du choix, rien ne bouge', () => {
    expect(letterShift(1, 2, 4, 40)).toBe(0)
  })
})
