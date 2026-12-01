// Rang d'un avis autour de l'avis actif, entre −count/2 et count/2, pour que l'arc boucle.
export function ringOffset(index: number, active: number, count: number) {
  const offset = (((index - active) % count) + count) % count
  return offset > count / 2 ? offset - count : offset
}

const neighbourAngle = 29
const angleStep = 13

// Angle depuis le haut de l'arc, en degrés. Le premier écart est plus large pour loger les flèches.
export function orbitAngle(offset: number) {
  if (offset === 0) return 0
  const distance = Math.abs(offset)
  return Math.sign(offset) * (neighbourAngle + (distance - 1) * angleStep)
}

export function orbitOpacity(offset: number) {
  const distance = Math.abs(offset)
  if (distance <= 4) return 1
  if (distance === 5) return 0.45
  return 0
}

const wordStepMs = 35

export function wordDelay(index: number) {
  return index * wordStepMs
}
