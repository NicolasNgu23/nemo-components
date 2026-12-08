// Les tailles sont en fraction de la hauteur du cadre, qui est un peu plus haut que large (535 sur 544).
export const frameAspect = 535.4 / 544
const squareSide = 0.8084
const wideHeight = 0.5536

export type FrameSize = { width: number; height: number }

// Chaque format se cale sur un repère : le vertical sur toute la hauteur, le carré sur le carré en
// pointillés, le paysage sur le paysage en pointillés.
export function frameSize(ratio: number): FrameSize {
  if (Math.abs(ratio - 1) < 1e-6) return { width: squareSide, height: squareSide }
  if (ratio < 1) return { width: ratio, height: 1 }
  const width = Math.min(frameAspect, wideHeight * (16 / 9))
  return { width, height: width / ratio }
}

export function blendSize(from: FrameSize, to: FrameSize, amount: number): FrameSize {
  return { width: from.width + (to.width - from.width) * amount, height: from.height + (to.height - from.height) * amount }
}

export const formatSettings = { enter: 0.55, firstHold: 0.2, morph: 0.55, hold: 0.45, lastHold: 0.9, exit: 0.55 }

export function formatTimeline(count: number, settings = formatSettings) {
  const { enter, firstHold, morph, hold, lastHold, exit } = settings
  const steps = Math.max(0, count - 1)
  const total = enter + firstHold + steps * morph + Math.max(0, steps - 1) * hold + lastHold + exit
  return { count, total, settings }
}

const smooth = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const clamp = (value: number) => Math.min(1, Math.max(0, value))

// La distance est comptée en hauteurs d'écran depuis le début de la section.
export function formatState(distance: number, { count, total, settings }: ReturnType<typeof formatTimeline>) {
  const { enter, firstHold, morph, hold, exit } = settings
  const entered = clamp(distance / enter)
  const exited = distance >= total ? 1 : clamp((distance - (total - exit)) / exit)
  let at = distance - enter - firstHold
  let position = 0
  for (let step = 0; step < count - 1 && at > 0; step++) {
    position = step + smooth(clamp(at / morph))
    at -= morph + hold
  }
  return { enter: entered, exit: exited, position: Math.min(count - 1, position) }
}

// Une rangée de réglages monte de 60 % en apparaissant, la suivante un peu après, et repart de 40 % vers
// le haut à la sortie, dans le même ordre.
export function rowMotion(enter: number, exit: number, row: number) {
  const lag = row * 0.2
  const inside = smooth(clamp((enter - 0.3 - lag) / 0.5))
  const outside = smooth(clamp((exit - lag) / 0.6))
  if (outside > 0) return { opacity: 1 - outside, y: -40 * outside }
  return { opacity: inside, y: 60 * (1 - inside) }
}
