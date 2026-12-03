import { describe, expect, test } from 'vitest'

import {
  aperturePath,
  apertureRadius,
  bloomDuration,
  bloomFrame,
  cubicBezier,
  nameClip,
  slideDistance,
} from '@/lib/bloom-timeline'

describe('cubicBezier', () => {
  test('part de 0 et arrive à 1', () => {
    const ease = cubicBezier(0.6, 0, 0, 1)

    const values = [ease(0), ease(1)]

    expect(values).toEqual([0, 1])
  })

  test('une courbe qui démarre lentement reste sous la diagonale au début', () => {
    const ease = cubicBezier(0.6, 0, 0, 1)

    const early = ease(0.2)

    expect(early).toBeLessThan(0.2)
  })

  test('borne les entrées hors de 0 à 1', () => {
    const ease = cubicBezier(0.3, 0, 0.3, 1)

    const values = [ease(-1), ease(2)]

    expect(values).toEqual([0, 1])
  })
})

describe('bloomFrame', () => {
  test('rien n’est encore visible avant l’étincelle', () => {
    const beforeStart = -100

    const frame = bloomFrame(beforeStart)

    expect(frame.dotScales.every((scale) => scale === 0)).toBe(true)
    expect(frame.ringRadius).toBe(0)
  })

  test('le dernier point brille d’abord comme une étincelle', () => {
    const sparkTime = 200

    const frame = bloomFrame(sparkTime)

    expect(frame.dotScales[5]).toBeGreaterThan(0.1)
    expect(frame.dotScales[5]).toBeLessThan(0.2)
  })

  test('les points grossissent l’un après l’autre', () => {
    const midEntry = 300

    const { dotScales } = bloomFrame(midEntry)

    expect(dotScales[0]).toBeGreaterThan(dotScales[1]!)
    expect(dotScales[1]).toBeGreaterThan(dotScales[2]!)
  })

  test('en pleine orbite, l’anneau est ouvert et le dernier point plus gros', () => {
    const orbiting = 1500

    const frame = bloomFrame(orbiting)

    expect(frame.ringRadius).toBeCloseTo(0.82, 2)
    expect(frame.dotScales[0]).toBeCloseTo(1, 2)
    expect(frame.dotScales[5]).toBeCloseTo(1.19, 2)
  })

  test('l’anneau tourne dans le sens horaire en ralentissant', () => {
    const early = bloomFrame(500).ringRotation - bloomFrame(400).ringRotation
    const late = bloomFrame(2100).ringRotation - bloomFrame(2000).ringRotation

    expect(early).toBeGreaterThan(late)
    expect(late).toBeGreaterThan(0)
  })

  test('les points se referment en un seul hexagone', () => {
    const merged = 2450

    const frame = bloomFrame(merged)

    expect(frame.ringRadius).toBe(0)
    expect(frame.showDots).toBe(false)
    expect(frame.hexWidth).toBeCloseTo(0.16, 2)
  })

  test('l’hexagone gonfle juste avant l’éclosion', () => {
    const justBefore = 2749

    const frame = bloomFrame(justBefore)

    expect(frame.hexWidth).toBeGreaterThan(0.25)
    expect(frame.markScale).toBe(0)
  })

  test('le symbole est posé, ouvert et droit 400 ms après l’éclosion', () => {
    const settled = 3300

    const frame = bloomFrame(settled)

    expect(frame.markScale).toBeCloseTo(1, 2)
    expect(frame.markRotation).toBeCloseTo(0, 1)
    expect(frame.apertureOpening).toBeCloseTo(1, 2)
    expect(frame.hexWidth).toBe(0)
  })

  test('le nom n’a pas bougé tant que le symbole est seul', () => {
    const beforeSlide = 3800

    const frame = bloomFrame(beforeSlide)

    expect(frame.slide).toBe(0)
  })

  test('à la fin, tout est à sa place', () => {
    const frame = bloomFrame(bloomDuration)

    expect(frame.slide).toBe(1)
    expect(frame.markScale).toBe(1)
  })
})

describe('slideDistance', () => {
  test('centre le symbole au départ, la moitié de l’écart plus le nom', () => {
    const gap = 14
    const nameWidth = 358

    const distance = slideDistance(gap, nameWidth)

    expect(distance).toBe(186)
  })
})

describe('nameClip', () => {
  test('au départ le nom est entièrement caché sous le symbole', () => {
    const gap = 14
    const nameWidth = 358

    const clip = nameClip(0, gap, nameWidth)

    expect(clip).toBe(nameWidth)
  })

  test('à la fin le nom est entièrement visible', () => {
    const gap = 14
    const nameWidth = 358

    const clip = nameClip(1, gap, nameWidth)

    expect(clip).toBe(0)
  })
})

describe('aperturePath', () => {
  test('dessine le cercle puis six lames', () => {
    const path = aperturePath(1)

    const blades = path.match(/M/g)!.length - 1

    expect(blades).toBe(6)
  })

  test('chaque lame s’arrête sur le cercle extérieur', () => {
    const path = aperturePath(0.5)

    const ends = [...path.matchAll(/L(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => Math.hypot(Number(x), Number(y)))

    ends.forEach((distance) => expect(distance).toBeCloseTo(apertureRadius, 1))
  })
})
