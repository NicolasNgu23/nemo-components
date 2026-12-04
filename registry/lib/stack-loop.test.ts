import { describe, expect, test } from 'vitest'

import { stackLoopDuration, stackLoopFrames, stackLoopRest } from '@/lib/stack-loop'

const percents = (frames: { offset: number }[]) => frames.map((frame) => Math.round(frame.offset * 100))

describe('stackLoopDuration', () => {
  test('trois cartes bouclent en 4,8 s', () => {
    const count = 3

    expect(stackLoopDuration(count)).toBe(4800)
  })

  test('chaque carte en plus allonge la boucle du temps d’une étape', () => {
    const four = stackLoopDuration(4)

    expect(four - stackLoopDuration(3)).toBe(1056)
  })
})

describe('stackLoopFrames', () => {
  test('la première carte de trois suit la frise mesurée', () => {
    const count = 3

    const frames = stackLoopFrames(count)[0]!

    expect(percents(frames)).toEqual([0, 12, 22, 34, 44, 56, 85, 95, 100])
    expect(frames.map((frame) => frame.scale)).toEqual([1, 1, 1, 0.96, 0.96, 0.92, 0.92, 0.92, 0.92])
    expect(frames.map((frame) => frame.opacity)).toEqual([0, 1, 1, 1, 1, 1, 1, 0, 0])
    expect(frames[0]!.translate).toBe('0 140%')
  })

  test('la dernière carte de trois attend sous le cadre puis se pose 20 px plus bas', () => {
    const count = 3

    const frames = stackLoopFrames(count)[2]!

    expect(percents(frames)).toEqual([0, 44, 56, 85, 95, 100])
    expect(frames[2]!.translate).toBe('0 20px')
    expect(frames[2]!.scale).toBe(1)
  })

  test('les décalages et le rétrécissement se règlent', () => {
    const count = 2

    const frames = stackLoopFrames(count, { offset: 8, scaleStep: 0.05 })

    expect(frames[1]!.at(-1)!.translate).toBe('0 8px')
    expect(frames[0]!.at(-1)!.scale).toBeCloseTo(0.95)
  })

  test('une pile vide ne produit aucune frise', () => {
    const count = 0

    expect(stackLoopFrames(count)).toEqual([])
  })
})

describe('stackLoopRest', () => {
  test('sans animation, la pile s’affiche posée et complète', () => {
    const count = 3

    const rest = stackLoopRest(count)

    expect(rest).toEqual([
      { translate: '0 0px', scale: 0.92 },
      { translate: '0 10px', scale: 0.96 },
      { translate: '0 20px', scale: 1 },
    ])
  })
})
