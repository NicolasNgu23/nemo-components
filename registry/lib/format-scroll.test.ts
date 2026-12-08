import { describe, expect, test } from 'vitest'

import { blendSize, formatState, formatTimeline, frameSize, rowMotion } from '@/lib/format-scroll'

describe('frameSize', () => {
  test('un format vertical prend toute la hauteur du cadre', () => {
    // Arrange, Act
    const size = frameSize(9 / 16)

    // Assert
    expect(size.height).toBe(1)
    expect(size.width).toBeCloseTo(0.5625)
  })

  test('le carré se cale sur le repère carré, à 80,84 % de la hauteur', () => {
    // Arrange, Act
    const size = frameSize(1)

    // Assert
    expect(size).toEqual({ width: 0.8084, height: 0.8084 })
  })

  test('le paysage se cale sur le repère paysage, à 55,36 % de la hauteur', () => {
    // Arrange, Act
    const size = frameSize(16 / 9)

    // Assert
    expect(size.height).toBeCloseTo(0.5536, 2)
    expect(size.width / size.height).toBeCloseTo(16 / 9)
  })

  test('le passage d’un format à l’autre mélange largeur et hauteur au même rythme', () => {
    // Arrange
    const [from, to] = [frameSize(9 / 16), frameSize(1)]

    // Act
    const middle = blendSize(from, to, 0.5)

    // Assert
    expect(middle.width).toBeCloseTo((from.width + to.width) / 2)
    expect(middle.height).toBeCloseTo((from.height + to.height) / 2)
  })
})

describe('formatState', () => {
  const timeline = formatTimeline(3)

  test('la durée totale additionne entrée, changements, pauses et sortie', () => {
    // Arrange, Act
    const { total } = timeline

    // Assert
    expect(total).toBeCloseTo(0.55 + 0.2 + 2 * (0.55 + 0.45) - 0.45 + 0.9 + 0.55)
  })

  test('entre, passe par chaque format avec une pause, puis sort', () => {
    // Arrange
    const at = (distance: number) => formatState(distance, timeline)

    // Act
    const start = at(0)
    const entered = at(0.6)
    const firstMorph = at(0.75 + 0.275)
    const secondHold = at(0.75 + 0.55 + 0.2)
    const last = at(timeline.total - 0.6)
    const end = at(timeline.total)

    // Assert
    expect(start).toEqual({ enter: 0, exit: 0, position: 0 })
    expect(entered.enter).toBe(1)
    expect(entered.position).toBe(0)
    expect(firstMorph.position).toBeGreaterThan(0.3)
    expect(firstMorph.position).toBeLessThan(0.7)
    expect(secondHold.position).toBe(1)
    expect(last.position).toBe(2)
    expect(last.exit).toBe(0)
    expect(end.exit).toBe(1)
  })
})

describe('rowMotion', () => {
  test('les rangées montent l’une après l’autre à l’entrée et repartent vers le haut à la sortie', () => {
    // Arrange, Act
    const first = rowMotion(0.5, 0, 0)
    const second = rowMotion(0.5, 0, 1)
    const leaving = rowMotion(1, 0.5, 0)

    // Assert
    expect(first.opacity).toBeGreaterThan(second.opacity)
    expect(first.y).toBeLessThan(second.y)
    expect(rowMotion(0, 0, 0)).toEqual({ opacity: 0, y: 60 })
    expect(rowMotion(1, 0, 1)).toEqual({ opacity: 1, y: 0 })
    expect(leaving.y).toBeLessThan(0)
    expect(rowMotion(1, 1, 1)).toEqual({ opacity: 0, y: -40 })
  })
})
