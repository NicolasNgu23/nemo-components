import { describe, expect, test } from 'vitest'

import {
  celebrationTiming,
  confettiPieces,
  demoProgress,
  dotKeyframes,
  letterDelays,
} from '@/lib/celebration-loader'

describe('letterDelays', () => {
  test('les lettres entrent de gauche à droite avec un écart constant', () => {
    const count = 4

    const delays = letterDelays(count, 70)

    expect(delays).toEqual([0, 70, 140, 210])
  })

  test('à la sortie la dernière lettre part en premier', () => {
    const count = 3

    const delays = letterDelays(count, 60, true)

    expect(delays).toEqual([120, 60, 0])
  })

  test('un texte vide ne produit aucun délai', () => {
    const count = 0

    const delays = letterDelays(count, 70)

    expect(delays).toEqual([])
  })
})

describe('dotKeyframes', () => {
  test('chaque point est visible au début et à la fin du cycle', () => {
    const index = 1

    const frames = dotKeyframes(index)

    expect(frames[0]).toMatchObject({ offset: 0, opacity: 1 })
    expect(frames.at(-1)).toMatchObject({ offset: 1, opacity: 1 })
  })

  test('le deuxième point disparaît après le premier', () => {
    const first = dotKeyframes(0)
    const second = dotKeyframes(1)

    const hideOffset = (frames: ReturnType<typeof dotKeyframes>) =>
      frames.find((frame) => frame.opacity === 0)?.offset ?? 1

    expect(hideOffset(second)).toBeGreaterThan(hideOffset(first))
  })

  test('les offsets restent croissants et entre 0 et 1', () => {
    const index = 2

    const offsets = dotKeyframes(index).map((frame) => frame.offset)

    expect(offsets).toEqual([...offsets].sort((a, b) => a - b))
    expect(Math.min(...offsets)).toBe(0)
    expect(Math.max(...offsets)).toBe(1)
  })
})

describe('confettiPieces', () => {
  test('produit le nombre de pièces demandé', () => {
    const count = 14

    const pieces = confettiPieces(count)

    expect(pieces).toHaveLength(14)
  })

  test('le tirage est le même à chaque appel, pour un rendu stable', () => {
    const count = 10

    const first = confettiPieces(count)
    const second = confettiPieces(count)

    expect(second).toEqual(first)
  })

  test('les pièces restent autour du centre sans le recouvrir', () => {
    const count = 20

    const pieces = confettiPieces(count)

    pieces.forEach((piece) => {
      const distance = Math.hypot(piece.x, piece.y)
      expect(distance).toBeGreaterThanOrEqual(30)
      expect(distance).toBeLessThanOrEqual(50)
    })
  })
})

describe('demoProgress', () => {
  test('la barre reste vide pendant l’entrée de la scène', () => {
    const time = 2000

    const progress = demoProgress(time)

    expect(progress).toBe(0)
  })

  test('premier palier à mi-course', () => {
    const time = celebrationTiming.firstStep + 100

    const progress = demoProgress(time)

    expect(progress).toBe(0.5)
  })

  test('chargement terminé au second palier', () => {
    const time = celebrationTiming.secondStep + 100

    const progress = demoProgress(time)

    expect(progress).toBe(1)
  })

  test('la boucle repart à zéro après la fête', () => {
    const time = celebrationTiming.period + celebrationTiming.firstStep + 100

    const progress = demoProgress(time)

    expect(progress).toBe(0.5)
  })
})
