import { smoothstep } from '@/lib/motion-eases'

export function itemOpacity(distance: number) {
  return distance <= 1 ? 1 - 0.4 * distance : Math.max(0.1, 0.7 - 0.1 * distance)
}

// Les lettres s'écartent en vague, de la dernière vers la première, pour laisser la place à la flèche.
export function letterShift(distance: number, index: number, length: number, room: number, wave = 0.2) {
  const closeness = Math.max(0, 1 - distance)
  const span = Math.max(1, length - 1)
  return room * smoothstep(closeness * 1.2 - (wave * (length - 1 - index)) / span)
}
