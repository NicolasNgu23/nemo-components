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

// Les affiches passent à la forme de la scène sur presque toute sa durée, chacune un peu après la
// précédente : c'est ce décalage qui donne l'impression d'un fil qu'on tire. La pause entre deux formes
// reste courte, comme sur le site d'origine où les affiches ne s'arrêtent presque jamais.
export function posterAmount(local: number, index: number, count: number, morph = 0.82, stagger = 0.4) {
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

// Un léger balancement calé sur la position dans toute l'histoire, et non dans la scène, pour que rien ne
// se fige pendant les pauses et que rien ne saute au passage d'une scène à l'autre.
export function storyDrift(position: number) {
  return Math.sin(position * 1.3) * 0.5 + Math.sin(position * 0.55 + 1) * 0.5
}
