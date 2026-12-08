import { describe, expect, test } from 'vitest'

import { edgeAt, edgeTimings } from '@/lib/pill-switch'

const boxes = [
  { left: 4, right: 50 },
  { left: 52, right: 120 },
  { left: 122, right: 170 },
]

describe('edgeAt', () => {
  test('un indice entier tombe sur le bord de l’option', () => {
    expect(edgeAt(boxes, 1, 'left')).toBe(52)
    expect(edgeAt(boxes, 2, 'right')).toBe(170)
  })

  test('un indice entre deux options glisse entre leurs bords', () => {
    expect(edgeAt(boxes, 0.5, 'left')).toBe(28)
  })

  test('reste dans la liste', () => {
    expect(edgeAt(boxes, 7, 'right')).toBe(170)
    expect(edgeAt(boxes, -2, 'left')).toBe(4)
  })
})

describe('edgeTimings', () => {
  test('vers la droite, le bord droit part le premier', () => {
    const timings = edgeTimings(0, 2)

    expect(timings.right.delay).toBe(0)
    expect(timings.left.delay).toBeGreaterThan(0)
  })

  test('vers la gauche, le bord gauche part le premier', () => {
    const timings = edgeTimings(2, 0)

    expect(timings.left.delay).toBe(0)
    expect(timings.right.delay).toBeGreaterThan(0)
  })
})
