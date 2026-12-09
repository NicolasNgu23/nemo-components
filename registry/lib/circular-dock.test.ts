import { describe, expect, test } from 'vitest'

import { arcPosition, closeDelay, openDelay } from '@/lib/circular-dock'

describe('arcPosition', () => {
  test('la première option part la plus loin, en haut à gauche, la dernière reste près du bouton', () => {
    // Arrange
    const count = 5

    // Act
    const first = arcPosition(0, count)
    const last = arcPosition(count - 1, count)

    // Assert
    expect(Math.hypot(first.x, first.y)).toBeCloseTo(500)
    expect(Math.hypot(last.x, last.y)).toBeCloseTo(230)
    expect(first.x).toBeLessThan(last.x)
    expect(first.y).toBeLessThan(0)
    expect(first.rotate).toBe(-12)
    expect(last.rotate).toBe(-3)
  })

  test('une seule option se pose au début de l’arc', () => {
    // Arrange, Act
    const only = arcPosition(0, 1)

    // Assert
    expect(only).toEqual(arcPosition(0, 5))
  })

  test('l’échelle rapproche ou éloigne l’arc', () => {
    // Arrange, Act
    const half = arcPosition(2, 5, 0.5)
    const full = arcPosition(2, 5)

    // Assert
    expect(half.x).toBeCloseTo(full.x / 2)
    expect(half.y).toBeCloseTo(full.y / 2)
  })
})

describe('délais', () => {
  test('à l’ouverture la dernière option part en premier, à la fermeture la première', () => {
    // Arrange
    const count = 5

    // Act, Assert
    expect(openDelay(count - 1, count)).toBe(0)
    expect(openDelay(0, count)).toBe(180)
    expect(closeDelay(0)).toBe(0)
    expect(closeDelay(4)).toBe(100)
  })
})
