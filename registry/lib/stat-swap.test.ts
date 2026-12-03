import { describe, expect, test } from 'vitest'

import { STAT_SWAP, statSwapFrame, statSwapLength } from '@/lib/stat-swap'

const { introStart, headingStagger, headingDuration, statsDelay, lineStagger, lineDuration } =
  STAT_SWAP
const statsStart = introStart + statsDelay

describe('statSwapFrame, titre', () => {
  test('avant le départ, chaque ligne du titre attend 110 % plus bas', () => {
    const beforeIntro = 0

    const frame = statSwapFrame(beforeIntro, 3, [2])

    expect(frame.heading).toEqual([110, 110, 110])
  })

  test('chaque ligne part un cran après la précédente', () => {
    const secondLineStart = introStart + headingStagger

    const frame = statSwapFrame(secondLineStart, 3, [2])

    expect(frame.heading[0]).toBeLessThan(110)
    expect(frame.heading[1]).toBe(110)
  })

  test('elle monte en power4.out', () => {
    const quarterOfFirstLine = introStart + headingDuration * 0.25

    const frame = statSwapFrame(quarterOfFirstLine, 1, [1])

    expect(frame.heading[0]).toBeCloseTo(110 * 0.75 ** 4)
  })

  test('après la sortie, tout le titre est remonté de 110 %', () => {
    const afterEverything = statSwapLength(2)

    const frame = statSwapFrame(afterEverything, 3, [3, 2])

    expect(frame.heading).toEqual([-110, -110, -110])
  })
})

describe('statSwapFrame, chiffres', () => {
  test('le trait se dessine en power3.out', () => {
    const fifteenPercentOfLine = statsStart + lineDuration * 0.15

    const frame = statSwapFrame(fifteenPercentOfLine, 1, [1])

    expect(frame.sets[0]?.stats[0]?.line).toBeCloseTo(1 - 0.85 ** 3)
  })

  test('le chiffre suivant part un cran plus tard', () => {
    const secondStatStart = statsStart + lineStagger

    const frame = statSwapFrame(secondStatStart, 1, [2])

    expect(frame.sets[0]?.stats[0]?.line).toBeGreaterThan(0)
    expect(frame.sets[0]?.stats[1]?.line).toBe(0)
  })

  test('l’intitulé attend que le trait soit bien entamé', () => {
    const justBeforeLabel = statsStart + STAT_SWAP.labelDelay

    const frame = statSwapFrame(justBeforeLabel, 1, [1])

    expect(frame.sets[0]?.stats[0]?.label).toBe(110)
  })

  test('les textes du chiffre suivant se décalent deux fois plus que son trait', () => {
    const secondStatLabelStart = statsStart + STAT_SWAP.textStagger + STAT_SWAP.labelDelay

    const secondStat = statSwapFrame(secondStatLabelStart, 1, [2]).sets[0]?.stats[1]

    expect(STAT_SWAP.textStagger).toBeCloseTo(2 * lineStagger, 1)
    expect(secondStat?.line).toBeGreaterThan(0)
    expect(secondStat?.label).toBe(110)
  })

  test('la valeur monte juste après l’intitulé', () => {
    const betweenLabelAndValue = statsStart + (STAT_SWAP.labelDelay + STAT_SWAP.valueDelay) / 2

    const stat = statSwapFrame(betweenLabelAndValue, 1, [1]).sets[0]?.stats[0]

    expect(stat?.label).toBeLessThan(110)
    expect(stat?.value).toBe(110)
  })
})

describe('statSwapFrame, relais entre groupes', () => {
  const secondSetStart = statsStart + STAT_SWAP.setGap
  const fadeMiddle = secondSetStart - STAT_SWAP.fadeLead + STAT_SWAP.fadeDuration / 2

  test('le premier groupe est visible d’emblée, le second caché', () => {
    const frame = statSwapFrame(0, 1, [3, 2])

    expect(frame.sets.map((set) => set.opacity)).toEqual([1, 0])
  })

  test('au milieu du fondu, les deux groupes sont à moitié', () => {
    const frame = statSwapFrame(fadeMiddle, 1, [3, 2])

    expect(frame.sets[0]?.opacity).toBeCloseTo(0.5)
    expect(frame.sets[1]?.opacity).toBeCloseTo(0.5)
  })

  test('les traits du second groupe partent une fois le fondu fini', () => {
    const frame = statSwapFrame(secondSetStart, 1, [3, 2])

    expect(frame.sets[1]?.opacity).toBeCloseTo(1, 1)
    expect(frame.sets[1]?.stats[0]?.line).toBe(0)
  })

  test('à la sortie, le dernier groupe s’efface', () => {
    const frame = statSwapFrame(statSwapLength(2), 1, [3, 2])

    expect(frame.sets[1]?.opacity).toBe(0)
  })
})

describe('statSwapLength', () => {
  test('chaque groupe en plus allonge la course d’un écart de groupe', () => {
    const [oneSet, twoSets] = [statSwapLength(1), statSwapLength(2)]

    expect(twoSets - oneSet).toBeCloseTo(STAT_SWAP.setGap)
  })
})
