// Les options s'étalent sur un arc qui monte vers la gauche : la première part à 500 px et -140°, la
// dernière reste à 230 px et -104°, chacune un peu moins penchée que la précédente.
export function arcPosition(index: number, count: number, scale = 1) {
  const along = count <= 1 ? 0 : index / (count - 1)
  const radius = (500 - along * 270) * scale
  const angle = ((-140 + along * 36) * Math.PI) / 180
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, rotate: -12 + along * 9 }
}

export function openDelay(index: number, count: number) {
  return Math.round((count - index - 1) * 45)
}

export function closeDelay(index: number) {
  return index * 25
}
