import { describe, expect, test } from 'vitest'

import { springCurve, springValue } from '@/lib/spring-curve'

describe('springValue', () => {
  test('part de 0 et se pose sur 1', () => {
    // Arrange
    const config = { stiffness: 400, damping: 17 }

    // Act
    const start = springValue(0, config)
    const late = springValue(3, config)

    // Assert
    expect(start).toBe(0)
    expect(late).toBeCloseTo(1, 4)
  })

  test('un ressort peu amorti dépasse sa cible avant de revenir', () => {
    // Arrange
    const config = { stiffness: 400, damping: 17 }

    // Act
    const peak = Math.max(...Array.from({ length: 200 }, (_, index) => springValue(index / 200, config)))

    // Assert
    expect(peak).toBeGreaterThan(1.1)
  })

  test('un ressort très amorti ne dépasse presque pas', () => {
    // Arrange
    const config = { stiffness: 420, damping: 32, mass: 0.8 }

    // Act
    const peak = Math.max(...Array.from({ length: 200 }, (_, index) => springValue(index / 200, config)))

    // Assert
    expect(peak).toBeLessThan(1.02)
  })
})

describe('springCurve', () => {
  test('donne une courbe CSS linear() et la durée jusqu’au repos', () => {
    // Arrange
    const config = { stiffness: 400, damping: 17 }

    // Act
    const { easing, duration } = springCurve(config)

    // Assert
    expect(easing.startsWith('linear(0')).toBe(true)
    expect(easing.endsWith('1)')).toBe(true)
    expect(duration).toBeGreaterThan(250)
    expect(duration).toBeLessThan(900)
  })
})
