export type RingStatus = 'loading' | 'success' | 'error'

const LOADING_ARC = 0.25

/** Longueur cachée du trait de l'anneau, un quart visible en attente, l'anneau entier une fois le résultat connu. */
export function ringDashOffset(status: RingStatus, circumference: number) {
  return status === 'loading' ? circumference * (1 - LOADING_ARC) : 0
}

/** Durées de la fin, la coche démarre juste avant que l'anneau se referme pour que les deux gestes se tuilent. */
export function ringTimings(closeMs: number) {
  if (closeMs <= 0) return { close: 0, markDelay: 0, mark: 0 }
  const mark = Math.max(300, Math.round((closeMs * 0.45) / 100) * 100)
  return { close: closeMs, markDelay: Math.max(0, closeMs - 100), mark }
}
