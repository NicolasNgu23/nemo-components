export type SpringConfig = { stiffness: number; damping: number; mass?: number }

// La réponse d'un ressort amorti qui part de 0 au repos et va vers 1, la même que celle des ressorts de
// Motion. Elle sert à écrire le ressort en courbe CSS, pour l'animer sans librairie.
export function springValue(seconds: number, { stiffness, damping, mass = 1 }: SpringConfig) {
  if (seconds <= 0) return 0
  const omega = Math.sqrt(stiffness / mass)
  const zeta = damping / (2 * Math.sqrt(stiffness * mass))
  if (zeta < 1) {
    const damped = omega * Math.sqrt(1 - zeta * zeta)
    const decay = Math.exp(-zeta * omega * seconds)
    return 1 - decay * (Math.cos(damped * seconds) + ((zeta * omega) / damped) * Math.sin(damped * seconds))
  }
  if (zeta === 1) return 1 - Math.exp(-omega * seconds) * (1 + omega * seconds)
  const root = omega * Math.sqrt(zeta * zeta - 1)
  const [fast, slow] = [-zeta * omega - root, -zeta * omega + root]
  return 1 - (fast * Math.exp(slow * seconds) - slow * Math.exp(fast * seconds)) / (fast - slow)
}

// Durée jusqu'à ce que le ressort reste à moins de 0,1 % de sa cible, puis courbe échantillonnée.
export function springCurve(config: SpringConfig, steps = 60) {
  const step = 1 / 240
  let settled = 0
  for (let seconds = 0; seconds < 4; seconds += step) {
    if (Math.abs(1 - springValue(seconds, config)) > 0.001) settled = seconds + step
  }
  const points = Array.from({ length: steps + 1 }, (_, index) =>
    index === steps ? 1 : Number(springValue((index / steps) * settled, config).toFixed(4)),
  )
  return { easing: `linear(${points.join(', ')})`, duration: Math.round(settled * 1000) }
}
