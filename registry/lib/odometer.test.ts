import { describe, expect, test } from 'vitest'

import { columnBlur, digitOffset, easeOutExpo, rollPosition } from '@/lib/odometer'

describe('rollPosition', () => {
  test('les unités défilent en continu', () => {
    const value = 12.4

    expect(rollPosition(value, 0)).toBeCloseTo(2.4)
  })

  test('les dizaines restent fixes tant que les unités ne passent pas de 9 à 0', () => {
    const value = 15.5

    expect(rollPosition(value, 1)).toBe(1)
  })

  test('les dizaines tournent avec les unités pendant le passage de 9 à 0', () => {
    const value = 19.25

    expect(rollPosition(value, 1)).toBeCloseTo(1.25)
  })

  test('la retenue remonte toutes les colonnes à 9', () => {
    const value = 2999.5

    expect(rollPosition(value, 3)).toBeCloseTo(2.5)
  })

  test('une valeur entière pose chaque colonne pile sur son chiffre', () => {
    const value = 3120

    const positions = [3, 2, 1, 0].map((place) => rollPosition(value, place))

    expect(positions).toEqual([3, 1, 2, 0])
  })
})

describe('digitOffset', () => {
  test('le chiffre affiché est au centre', () => {
    const position = 4

    expect(digitOffset(4, position)).toBe(0)
  })

  test('le chiffre suivant attend juste en dessous', () => {
    const position = 4

    expect(digitOffset(5, position)).toBe(1)
  })

  test('le rouleau boucle, le 0 suit le 9', () => {
    const position = 9

    expect(digitOffset(0, position)).toBe(1)
  })
})

describe('columnBlur', () => {
  test('aucun flou à l’arrêt', () => {
    const velocity = 0

    expect(columnBlur(velocity, 0, 5)).toBe(0)
  })

  test('les unités sont plus floues que les milliers', () => {
    const velocity = 2000

    expect(columnBlur(velocity, 0, 5)).toBeGreaterThan(columnBlur(velocity, 3, 5))
  })

  test('le flou ne dépasse jamais le plafond', () => {
    const velocity = 1_000_000

    expect(columnBlur(velocity, 0, 5)).toBe(5)
  })
})

describe('easeOutExpo', () => {
  test('part de 0 et finit à 1', () => {
    const bounds = [easeOutExpo(0), easeOutExpo(1)]

    expect(bounds).toEqual([0, 1])
  })
})
