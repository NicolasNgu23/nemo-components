import { describe, expect, test } from 'vitest'

import { ringDashOffset, ringTimings } from '@/lib/validation-ring'

describe('ringDashOffset', () => {
  test('pendant le chargement, seul un quart de l’anneau est tracé', () => {
    const circumference = 100

    const offset = ringDashOffset('loading', circumference)

    expect(offset).toBe(75)
  })

  test('validé ou refusé, l’anneau se referme en entier', () => {
    const circumference = 176

    expect(ringDashOffset('success', circumference)).toBe(0)
    expect(ringDashOffset('error', circumference)).toBe(0)
  })
})

describe('ringTimings', () => {
  test('la coche commence avant la fin de la fermeture, pour que les deux gestes se tuilent', () => {
    const closeMs = 1100

    const timings = ringTimings(closeMs)

    expect(timings.close).toBe(1100)
    expect(timings.markDelay).toBe(1000)
    expect(timings.markDelay).toBeLessThan(timings.close)
  })

  test('la coche dure environ la moitié de la fermeture, jamais moins de 300 ms', () => {
    expect(ringTimings(1100).mark).toBe(500)
    expect(ringTimings(400).mark).toBe(300)
  })

  test('une fermeture nulle donne un état final immédiat', () => {
    const timings = ringTimings(0)

    expect(timings).toEqual({ close: 0, markDelay: 0, mark: 0 })
  })
})
