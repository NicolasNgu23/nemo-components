import { describe, expect, test } from 'vitest'

import { groupLines, lineDelay } from '@/lib/reveal-lines'

describe('groupLines', () => {
  test('regroupe les mots qui partagent la même hauteur', () => {
    const lines = groupLines([0, 0, 0, 24, 24, 48])

    expect(lines).toEqual([[0, 1, 2], [3, 4], [5]])
  })

  test('tolère un demi-pixel d’écart sur une même ligne', () => {
    expect(groupLines([10, 10.4, 30])).toEqual([[0, 1], [2]])
  })
})

describe('lineDelay', () => {
  test('40 ms entre deux lignes', () => {
    expect([0, 1, 2].map(lineDelay)).toEqual([0, 40, 80])
  })
})
