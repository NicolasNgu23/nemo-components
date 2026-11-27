import { describe, expect, test } from 'vitest'

import { scrollThumb, scrollFromThumb } from '@/lib/scroll-thumb'

const box = { clientHeight: 700, scrollHeight: 2100, trackHeight: 660 }

describe('scrollThumb', () => {
  test('la taille du curseur suit la part du contenu visible', () => {
    const position = { ...box, scrollTop: 0 }

    const thumb = scrollThumb(position)

    expect(thumb.size).toBeCloseTo(220)
    expect(thumb.offset).toBe(0)
  })

  test('le curseur touche le bas de la piste en fin de défilement', () => {
    const position = { ...box, scrollTop: 1400 }

    const thumb = scrollThumb(position)

    expect(thumb.offset + thumb.size).toBeCloseTo(660)
  })

  test('le curseur avance au même rythme que le contenu', () => {
    const position = { ...box, scrollTop: 700 }

    const thumb = scrollThumb(position)

    expect(thumb.offset).toBeCloseTo(220)
  })

  test('le curseur se tasse contre le bord quand le contenu dépasse en haut', () => {
    const position = { ...box, scrollTop: -24 }

    const thumb = scrollThumb(position)

    expect(thumb.offset).toBe(0)
    expect(thumb.size).toBeCloseTo(214)
  })

  test('le curseur se tasse contre le bas quand le contenu dépasse en bas', () => {
    const position = { ...box, scrollTop: 1424 }

    const thumb = scrollThumb(position)

    expect(thumb.size).toBeCloseTo(214)
    expect(thumb.offset + thumb.size).toBeCloseTo(660)
  })

  test('le curseur ne descend jamais sous sa taille minimale', () => {
    const position = { clientHeight: 700, scrollHeight: 70000, trackHeight: 660, scrollTop: 0 }

    const thumb = scrollThumb(position, { minSize: 32 })

    expect(thumb.size).toBe(32)
  })

  test('pas de curseur quand tout le contenu tient dans le cadre', () => {
    const position = { clientHeight: 700, scrollHeight: 700, trackHeight: 660, scrollTop: 0 }

    const thumb = scrollThumb(position)

    expect(thumb.isVisible).toBe(false)
  })
})

describe('scrollFromThumb', () => {
  test('glisser le curseur de sa course entière fait défiler tout le contenu', () => {
    const thumbSize = 220

    const scroll = scrollFromThumb(440, { ...box, thumbSize })

    expect(scroll).toBeCloseTo(1400)
  })
})
