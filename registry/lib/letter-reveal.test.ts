import { describe, expect, test } from 'vitest'

import {
  letterTimeline,
  pseudoRandom,
  riseStyle,
  scatterStyle,
  springEase,
  springStep,
} from '@/lib/letter-reveal'

describe('springEase', () => {
  test('part de 0, finit sur 1 et dépasse en route', () => {
    const ease = springEase(0.5, 0.85)
    const samples = Array.from({ length: 100 }, (_, index) => ease(index / 100))

    expect(ease(0)).toBe(0)
    expect(ease(1)).toBe(1)
    expect(Math.max(...samples)).toBeGreaterThan(1)
  })
})

describe('springStep', () => {
  test('rapproche la valeur de sa cible sans la dépasser', () => {
    let state = { x: 0, v: 0 }

    for (let index = 0; index < 120; index++) state = springStep(state, 1, 1 / 60, 3)

    expect(state.x).toBeGreaterThan(0.5)
    expect(state.x).toBeLessThanOrEqual(1)
  })
})

describe('pseudoRandom', () => {
  test('donne toujours le même nombre pour le même rang, entre 0 et 1', () => {
    const first = pseudoRandom(3)

    expect(pseudoRandom(3)).toBe(first)
    expect(first).toBeGreaterThanOrEqual(0)
    expect(first).toBeLessThan(1)
  })
})

describe('letterTimeline', () => {
  test('en montée, chaque lettre part 25 ms après la précédente', () => {
    const timeline = letterTimeline(3, 'rise')

    expect(timeline.letters.map((letter) => letter.start)).toEqual([0, 0.025, 0.05])
    expect(timeline.letters[0]!.duration).toBe(1.4)
  })

  test('en désordre, les lettres partent dans la première demi-seconde', () => {
    const timeline = letterTimeline(20, 'scatter')

    for (const letter of timeline.letters) expect(letter.start).toBeLessThan(0.5)
    expect(new Set(timeline.letters.map((letter) => letter.start)).size).toBeGreaterThan(10)
  })
})

describe('riseStyle', () => {
  test('avant son départ la lettre est basse, étirée et invisible', () => {
    const style = riseStyle(0, 0)

    expect(style).toEqual({ y: 50, scaleY: 1.4, opacity: 0 })
  })

  test('arrivée, elle est à sa place', () => {
    const style = riseStyle(1, 1)

    expect(style.y).toBeCloseTo(0)
    expect(style.scaleY).toBeCloseTo(1)
    expect(style.opacity).toBe(1)
  })
})

describe('scatterStyle', () => {
  test('la lettre grandit de 75 % à 100 % et apparaît en une demi-seconde', () => {
    expect(scatterStyle(0, 0)).toEqual({ scale: 0.75, opacity: 0 })
    expect(scatterStyle(0.5, 1).opacity).toBe(1)
    expect(scatterStyle(1, 1).scale).toBeCloseTo(1)
  })
})
