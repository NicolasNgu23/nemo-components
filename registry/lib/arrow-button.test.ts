import { describe, expect, test } from 'vitest'

import { skinShape } from '@/lib/arrow-button'

describe('skinShape', () => {
  test('au repos la peau colle au bouton', () => {
    const shape = skinShape({ start: 0, end: 0 }, 40)

    expect(shape).toEqual({ left: 0, right: 0, scaleY: 1, tipStart: 20, tipEnd: 20 })
  })

  test('tirée à droite elle déborde de ce côté et s’aplatit un peu', () => {
    const shape = skinShape({ start: 0, end: 10 }, 40)

    expect(shape.right).toBeCloseTo(10)
    expect(shape.left).toBe(0)
    expect(shape.scaleY).toBeCloseTo(0.97)
    expect(shape.tipEnd).toBeCloseTo(32)
  })

  test('le bout ne devient jamais plus pointu que la moitié du rayon', () => {
    const shape = skinShape({ start: -400, end: 0 }, 40)

    expect(shape.tipStart).toBe(10)
  })
})
