// Décalage signé de la carte par rapport au centre, ramené entre -count/2 et count/2 pour que le
// carrousel tourne toujours par le chemin le plus court.
export function cardOffset(index: number, position: number, count: number) {
  const raw = (((index - position) % count) + count) % count
  return raw >= count / 2 ? raw - count : raw
}

const flickVelocity = 0.5

// drag et velocity sont exprimés en cartes (et cartes par seconde) dans le sens de la position.
export function snapPosition(start: number, drag: number, velocity: number) {
  if (Math.abs(velocity) >= flickVelocity) return start + Math.sign(velocity)
  return start + Math.max(-1, Math.min(1, Math.round(drag)))
}

export function arcDegrees(width: number, radius: number) {
  return (width / radius) * (180 / Math.PI)
}

// Angle du centre de chaque bande verticale, pour qu'une carte épouse le cylindre au lieu d'y être
// posée à plat.
export function stripAngles(cardAngle: number, arcDeg: number, strips: number) {
  return Array.from({ length: strips }, (_, index) => cardAngle + ((index + 0.5) / strips - 0.5) * arcDeg)
}
