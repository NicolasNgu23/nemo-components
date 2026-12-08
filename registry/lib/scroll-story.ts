export function storyLength(lengths: number[]) {
  return lengths.reduce((sum, length) => sum + length, 0)
}

export function sceneAt(progress: number, lengths: number[]) {
  const total = storyLength(lengths)
  let at = Math.min(1, Math.max(0, progress)) * total
  for (let index = 0; index < lengths.length; index++) {
    const length = lengths[index]!
    if (at < length || index === lengths.length - 1) return { index, local: Math.min(1, at / length) }
    at -= length
  }
  return { index: 0, local: 0 }
}

const smooth = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const clamp = (value: number) => Math.min(1, Math.max(0, value))

// Les affiches passent à la forme de la scène pendant sa première moitié, chacune un peu après la
// précédente : c'est ce décalage qui donne l'impression d'un fil qu'on tire.
export function posterAmount(local: number, index: number, count: number, morph = 0.5, stagger = 0.25) {
  const delay = count > 1 ? (index / (count - 1)) * stagger : 0
  return smooth(clamp((local - delay) / (morph - stagger)))
}

const enter = 0.18
const leave = 0.82

export function sceneFade(local: number, { isFirst = false, isLast = false } = {}) {
  if (local < enter && !isFirst) {
    const t = smooth(local / enter)
    return { opacity: t, y: (1 - t) * 60 }
  }
  if (local > leave && !isLast) {
    const t = smooth((local - leave) / (1 - leave))
    return { opacity: 1 - t, y: -t * 60 }
  }
  return { opacity: 1, y: 0 }
}
