// Les courbes de GSAP que les composants rejouent sans la librairie.
export const easings = {
  power2In: 'cubic-bezier(0.55, 0.085, 0.68, 0.53)',
  power3In: 'cubic-bezier(0.55, 0.055, 0.675, 0.19)',
  power3Out: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
  power3InOut: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
  power1Out: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  backOut17: 'cubic-bezier(0.34, 1.7, 0.64, 1)',
} as const

export function power3Out(progress: number) {
  return 1 - (1 - progress) ** 3
}

export function backOut(progress: number, overshoot = 1.70158) {
  const p = progress - 1
  return p * p * ((overshoot + 1) * p + overshoot) + 1
}

export function elasticOut(progress: number, amplitude = 1, period = 0.3) {
  if (progress <= 0) return 0
  if (progress >= 1) return 1
  const a = Math.max(1, amplitude)
  const shift = (period / (2 * Math.PI)) * Math.asin(1 / a)
  return a * 2 ** (-10 * progress) * Math.sin(((progress - shift) * (2 * Math.PI)) / period) + 1
}

export function smoothstep(value: number) {
  if (value <= 0) return 0
  if (value >= 1) return 1
  return value * value * (3 - 2 * value)
}

export function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}
