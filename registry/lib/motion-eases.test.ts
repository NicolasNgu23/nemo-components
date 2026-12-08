import { describe, expect, test } from 'vitest'

import { backOut, elasticOut, power3Out, smoothstep } from '@/lib/motion-eases'

describe('elasticOut', () => {
  test('part de 0 et finit sur 1', () => {
    const start = elasticOut(0)
    const end = elasticOut(1)

    expect(start).toBe(0)
    expect(end).toBe(1)
  })

  test('dépasse la cible au début du rebond', () => {
    const samples = Array.from({ length: 50 }, (_, index) => elasticOut(index / 50, 1, 0.32))

    expect(Math.max(...samples)).toBeGreaterThan(1)
  })
})

describe('backOut', () => {
  test('dépasse la cible avant de revenir', () => {
    const middle = backOut(0.6, 1.7)

    expect(middle).toBeGreaterThan(1)
    expect(backOut(1, 1.7)).toBeCloseTo(1)
  })
})

describe('power3Out', () => {
  test('va vite au début puis ralentit', () => {
    const half = power3Out(0.5)

    expect(half).toBeCloseTo(0.875)
  })
})

describe('smoothstep', () => {
  test('reste borné entre 0 et 1', () => {
    expect(smoothstep(-1)).toBe(0)
    expect(smoothstep(2)).toBe(1)
    expect(smoothstep(0.5)).toBe(0.5)
  })
})
