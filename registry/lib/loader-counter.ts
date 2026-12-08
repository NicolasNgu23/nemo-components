// Le compteur rattrape le vrai chargement à une vitesse qui dépend de son retard, entre la moitié de la
// course par seconde et la course entière en 1,2 s.
export function countStep(current: number, target: number, seconds: number) {
  const gap = target - current
  if (gap <= 0) return current
  const speed = Math.min(1 / 1.2, Math.max(0.5, 6 * gap))
  return Math.min(target, current + speed * seconds)
}
