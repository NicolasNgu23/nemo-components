import { smoothstep } from '@/lib/motion-eases'

// Un ressort amorti exprimé comme une courbe de 0 à 1 : il dépasse, revient, et se pose à settle.
export function springEase(damping = 0.42, settle = 0.85) {
  const decay = Math.log(100) / settle
  const frequency = (decay / damping) * Math.sqrt(1 - damping * damping)
  return (progress: number) => {
    if (progress <= 0) return 0
    if (progress >= 1) return 1
    const wave = Math.exp(-decay * progress) * (Math.cos(frequency * progress) + (decay / frequency) * Math.sin(frequency * progress))
    const tail = Math.max(0, (progress - settle) / (1 - settle))
    return 1 - wave * (1 - tail * tail * tail * (tail * (6 * tail - 15) + 10))
  }
}

// Un pas de ressort critique : la position suit la cible avec du retard, sans osciller.
export function springStep(state: { x: number; v: number }, target: number, seconds: number, stiffness: number) {
  const offset = state.x - target
  const pull = state.v + stiffness * offset
  const decay = Math.exp(-stiffness * seconds)
  return { x: target + (offset + pull * seconds) * decay, v: (state.v - stiffness * pull * seconds) * decay }
}

export function pseudoRandom(index: number) {
  const value = Math.sin(index * 12.9898 + 78.233) * 43758.5453
  return value - Math.floor(value)
}

export type LetterSlot = { start: number; duration: number }

export const letterSettings = {
  rise: { duration: 1.4, stagger: 0.025, settled: 0.88 },
  scatter: { fade: 0.5, duration: 1 },
}

export function letterTimeline(count: number, variant: 'rise' | 'scatter') {
  if (variant === 'rise') {
    const { duration, stagger, settled } = letterSettings.rise
    const letters = Array.from({ length: count }, (_, index) => ({ start: index * stagger, duration }))
    return { letters, length: Math.max(0, count - 1) * stagger + settled }
  }
  const { fade, duration } = letterSettings.scatter
  const letters = Array.from({ length: count }, (_, index) => ({
    start: pseudoRandom(index) * (1 - fade),
    duration,
  }))
  return { letters, length: 1 - fade + fade }
}

const ramp = (value: number, [from, to]: [number, number]) => smoothstep((value - from) / (to - from))

export function riseStyle(progress: number, eased: number) {
  return {
    y: 50 * (1 - eased),
    scaleY: 1 + 0.4 * (1 - eased),
    opacity: ramp(progress, [0.03, 0.3]) * ramp(eased, [0.2, 0.8]),
  }
}

export function scatterStyle(progress: number, eased: number) {
  return { scale: 1 - 0.25 * (1 - eased), opacity: smoothstep(progress / 0.5) }
}
