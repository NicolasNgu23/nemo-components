// Le titre part tout à droite, hors de l'écran, et finit tout à gauche, hors de l'écran.
export function rideOffset(progress: number, viewport: number, width: number) {
  return (1 - 2 * progress) * ((viewport + width) / 2)
}

// Chaque lettre a sa propre fenêtre de révélation, calée sur le moment où elle passe devant l'écran.
export function letterWindow(center: number, viewport: number, width: number, span = 0.55) {
  const travel = viewport + width
  const start = center / travel
  return [start, Math.min(1, start + (span * viewport) / travel)] as const
}
