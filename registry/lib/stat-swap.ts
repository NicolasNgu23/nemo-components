// Mesuré sur polpharmabiologics.com (section « What we do », animée au défilement sans lissage). Toutes les
// durées sont en hauteurs d'écran défilées, la page de référence faisait 959 px de haut.
export const STAT_SWAP = {
  introStart: 0.3,
  headingStagger: 0.0625,
  headingDuration: 0.52,
  statsDelay: 0.23,
  lineStagger: 0.063,
  textStagger: 0.131,
  lineDuration: 0.65,
  labelDelay: 0.2,
  valueDelay: 0.262,
  textDuration: 0.52,
  setGap: 1.72,
  fadeLead: 0.214,
  fadeDuration: 0.23,
  hold: 2,
  exitDuration: 0.375,
  outro: 0.3,
} as const

const HIDDEN = 110

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1)
const power3Out = (t: number) => 1 - (1 - t) ** 3
const power3InOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3)
const power4Out = (t: number) => 1 - (1 - t) ** 4

const tween = (u: number, start: number, duration: number, ease: (t: number) => number) =>
  ease(clamp01((u - start) / duration))

export type StatState = { line: number; label: number; value: number }
export type StatSwapFrame = {
  heading: number[]
  sets: { opacity: number; stats: StatState[] }[]
}

const setStart = (index: number) =>
  STAT_SWAP.introStart + STAT_SWAP.statsDelay + index * STAT_SWAP.setGap
const exitStart = (setCount: number) => setStart(setCount - 1) + STAT_SWAP.hold

// Course totale de la scène, en hauteurs d'écran, pendant laquelle elle reste collée en haut.
export function statSwapLength(setCount: number): number {
  return exitStart(setCount) + STAT_SWAP.exitDuration + STAT_SWAP.outro
}

// Les textes se décalent deux fois plus d'un chiffre à l'autre que les traits, comme sur la référence.
// u : hauteurs d'écran défilées depuis le collage de la scène. Les décalages sont en % de la hauteur de ligne.
export function statSwapFrame(
  u: number,
  headingCount: number,
  setSizes: readonly number[],
): StatSwapFrame {
  const s = STAT_SWAP
  const exit = tween(u, exitStart(setSizes.length), s.exitDuration, power3InOut)

  const heading = Array.from({ length: headingCount }, (_, index) => {
    const enter = tween(u, s.introStart + index * s.headingStagger, s.headingDuration, power4Out)
    return HIDDEN * (1 - enter) - HIDDEN * exit
  })

  const fadeIn = (index: number) =>
    index === 0 ? 1 : tween(u, setStart(index) - s.fadeLead, s.fadeDuration, power3InOut)

  const sets = setSizes.map((size, setIndex) => {
    const fadeOut = setIndex === setSizes.length - 1 ? exit : fadeIn(setIndex + 1)
    const stats = Array.from({ length: size }, (_, statIndex) => {
      const lineStart = setStart(setIndex) + statIndex * s.lineStagger
      const textStart = setStart(setIndex) + statIndex * s.textStagger
      return {
        line: tween(u, lineStart, s.lineDuration, power3Out),
        label: HIDDEN * (1 - tween(u, textStart + s.labelDelay, s.textDuration, power4Out)),
        value: HIDDEN * (1 - tween(u, textStart + s.valueDelay, s.textDuration, power4Out)),
      }
    })
    return { opacity: fadeIn(setIndex) * (1 - fadeOut), stats }
  })

  return { heading, sets }
}
