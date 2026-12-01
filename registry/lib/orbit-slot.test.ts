import { describe, expect, test } from 'vitest'

import { orbitAngle, orbitOpacity, ringOffset, wordDelay } from '@/lib/orbit-slot'

describe('ringOffset', () => {
  test('l’avis actif est au rang 0', () => {
    const active = 4

    expect(ringOffset(4, active, 12)).toBe(0)
  })

  test('l’avis suivant attend à droite', () => {
    const active = 4

    expect(ringOffset(5, active, 12)).toBe(1)
  })

  test('le tour boucle, le premier avis suit le dernier', () => {
    const active = 11

    expect(ringOffset(0, active, 12)).toBe(1)
  })

  test('chaque rang n’est pris qu’une fois sur un tour', () => {
    const count = 12

    const offsets = Array.from({ length: count }, (_, index) => ringOffset(index, 3, count))

    expect(new Set(offsets).size).toBe(count)
  })
})

describe('orbitAngle', () => {
  test('l’avis actif est en haut de l’arc', () => {
    const offset = 0

    expect(orbitAngle(offset)).toBe(0)
  })

  test('les voisins laissent de la place aux flèches', () => {
    const offset = 1

    expect(orbitAngle(offset)).toBe(29)
  })

  test('les suivants se resserrent puis descendent à gauche', () => {
    const offset = -3

    expect(orbitAngle(offset)).toBe(-55)
  })
})

describe('orbitOpacity', () => {
  test('les avis proches sont pleinement visibles', () => {
    const offset = -4

    expect(orbitOpacity(offset)).toBe(1)
  })

  test('les avis du bas de l’arc s’effacent', () => {
    const offsets = [5, 6]

    expect(offsets.map(orbitOpacity)).toEqual([0.45, 0])
  })
})

describe('wordDelay', () => {
  test('les mots apparaissent l’un après l’autre', () => {
    const words = [0, 1, 2]

    expect(words.map(wordDelay)).toEqual([0, 35, 70])
  })
})
