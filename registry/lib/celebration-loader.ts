// Durées mesurées sur la référence, en millisecondes depuis l'entrée de la scène de chargement.
export const celebrationTiming = {
  firstStep: 4350,
  secondStep: 9900,
  leave: 14350,
  period: 14850,
  fill: 750,
  // Le balayage vert part avant la fin du remplissage, comme sur la référence.
  wipeAfter: 450,
  letterStagger: 70,
  dotsCycle: 1670,
}

export function letterDelays(count: number, stagger: number, isReversed = false) {
  return Array.from(
    { length: count },
    (_, index) => (isReversed ? count - 1 - index : index) * stagger,
  )
}

export type DotFrame = { offset: number; opacity: number; transform: string }

const shown = 'translateY(0) scale(1)'
const hidden = 'translateY(30%) scale(0)'

// Sur un cycle, les points s'éteignent de gauche à droite puis se rallument dans le même ordre, puis restent
// affichés le reste du temps.
export function dotKeyframes(index: number): DotFrame[] {
  const hideAt = index * 0.06
  const showAt = 0.21 + index * 0.06
  const fade = 0.05
  return [
    { offset: 0, opacity: 1, transform: shown },
    { offset: hideAt, opacity: 1, transform: shown },
    { offset: hideAt + fade, opacity: 0, transform: hidden },
    { offset: showAt, opacity: 0, transform: hidden },
    { offset: showAt + fade, opacity: 1, transform: shown },
    { offset: 1, opacity: 1, transform: shown },
  ]
}

export type ConfettiShape = 'star' | 'gem' | 'sliver'

export type ConfettiPiece = {
  x: number
  y: number
  size: number
  rotate: number
  shape: ConfettiShape
  delay: number
}

// Petit générateur pseudo-aléatoire à graine fixe : les confettis tombent toujours au même endroit, au rendu
// serveur comme au client.
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
}

const shapes = ['gem', 'sliver', 'star', 'gem', 'sliver'] as const

// Positions en pourcentage de la scène, autour du centre, sans recouvrir l'illustration.
export function confettiPieces(count: number, seed = 7): ConfettiPiece[] {
  const random = seeded(seed)
  return Array.from({ length: count }, (_, index) => {
    const angle = ((index + random() * 0.6) / count) * Math.PI * 2
    const distance = 30 + random() * 20
    const shape: ConfettiShape = shapes[index % shapes.length] ?? 'gem'
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      size: shape === 'star' ? 1.4 + random() * 1.6 : 0.6 + random() * 0.7,
      rotate: Math.round(random() * 360),
      shape,
      delay: Math.round(random() * 360),
    }
  })
}

// Progression jouée par la démo, mesurée sur la référence : barre vide, mi-course, plein, puis on recommence.
export function demoProgress(time: number) {
  const t = time % celebrationTiming.period
  if (t >= celebrationTiming.leave) return 0
  if (t >= celebrationTiming.secondStep) return 1
  if (t >= celebrationTiming.firstStep) return 0.5
  return 0
}
