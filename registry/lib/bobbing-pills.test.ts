import { describe, expect, test } from 'vitest'

import { pillMotion } from '@/lib/bobbing-pills'

describe('pillMotion', () => {
  test('reprend les trois rythmes mesurés puis boucle dessus', () => {
    const durations = [0, 1, 2, 3].map((index) => pillMotion(index).duration)

    expect(durations).toEqual([2800, 3300, 3000, 2800])
  })

  test('décale chaque pastille dans son cycle pour qu’elles ne flottent pas ensemble', () => {
    const delays = [0, 1, 2].map((index) => pillMotion(index).delay)

    expect(delays).toEqual([0, -1200, -2100])
  })

  test('penche chaque pastille différemment', () => {
    const turns = [0, 1, 2].map((index) => pillMotion(index).turn)

    expect(turns).toEqual([-5, 3, -2])
  })
})
