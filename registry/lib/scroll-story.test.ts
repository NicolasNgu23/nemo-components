import { describe, expect, test } from 'vitest'

import { posterAmount, sceneAt, sceneFade, storyLength } from '@/lib/scroll-story'

describe('scroll-story', () => {
  test('la longueur de l’histoire est la somme des scènes', () => {
    // Arrange
    const lengths = [1, 1.5, 2]

    // Act
    const total = storyLength(lengths)

    // Assert
    expect(total).toBe(4.5)
  })

  test('situe la position du défilement dans sa scène', () => {
    // Arrange
    const lengths = [1, 2, 1]

    // Act
    const start = sceneAt(0, lengths)
    const middle = sceneAt(2 / 4, lengths)
    const end = sceneAt(1, lengths)

    // Assert
    expect(start).toEqual({ index: 0, local: 0 })
    expect(middle).toEqual({ index: 1, local: 0.5 })
    expect(end).toEqual({ index: 2, local: 1 })
  })

  test('les affiches changent de forme pendant le début de la scène, la première avant la dernière', () => {
    // Arrange
    const count = 10

    // Act
    const first = posterAmount(0.2, 0, count)
    const last = posterAmount(0.2, count - 1, count)
    const done = posterAmount(0.6, count - 1, count)

    // Assert
    expect(first).toBeGreaterThan(last)
    expect(done).toBe(1)
    expect(posterAmount(0, 0, count)).toBe(0)
  })

  test('le texte d’une scène entre, reste, puis sort, piloté par le défilement', () => {
    // Arrange, Act
    const before = sceneFade(0)
    const held = sceneFade(0.5)
    const after = sceneFade(1)

    // Assert
    expect(before.opacity).toBe(0)
    expect(held).toEqual({ opacity: 1, y: 0 })
    expect(after.opacity).toBe(0)
    expect(before.y).toBeGreaterThan(0)
    expect(after.y).toBeLessThan(0)
  })

  test('la première scène est déjà visible en haut de page', () => {
    // Arrange, Act
    const opening = sceneFade(0, { isFirst: true })

    // Assert
    expect(opening).toEqual({ opacity: 1, y: 0 })
  })
})
