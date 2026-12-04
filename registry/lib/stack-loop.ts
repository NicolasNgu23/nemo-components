export type StackLoopFrame = {
  offset: number
  translate: string
  scale: number
  opacity: number
}

export type StackLoopOptions = {
  /** Décalage vertical de chaque carte sous la précédente, en pixels. */
  offset?: number
  /** Ce que perd une carte à chaque carte posée sur elle. */
  scaleStep?: number
}

// Frise mesurée sur trois cartes en 4,8 s, en unités de 48 ms : une entrée de 12, un arrêt de 10 avant la carte
// suivante, puis une pose finale de 29, un fondu de 10 et 5 de vide avant de recommencer.
const UNIT_MS = 48
const ENTER = 12
const STEP = 22
const FINAL_HOLD = 29
const FADE = 10
const TAIL = 5

const totalUnits = (count: number) => STEP * (count - 1) + ENTER + FINAL_HOLD + FADE + TAIL
const round = (value: number) => Math.round(value * 1000) / 1000

export function stackLoopDuration(count: number): number {
  return UNIT_MS * totalUnits(count)
}

export function stackLoopRest(count: number, { offset = 10, scaleStep = 0.04 }: StackLoopOptions = {}) {
  return Array.from({ length: count }, (_, card) => ({
    translate: `0 ${card * offset}px`,
    scale: round(1 - scaleStep * (count - 1 - card)),
  }))
}

export function stackLoopFrames(count: number, { offset = 10, scaleStep = 0.04 }: StackLoopOptions = {}) {
  if (count < 1) return []
  const total = totalUnits(count)
  const at = (units: number) => units / total
  const lastHoldEnd = STEP * (count - 1) + ENTER + FINAL_HOLD

  return Array.from({ length: count }, (_, card): StackLoopFrame[] => {
    const hidden = { translate: '0 140%', scale: 1, opacity: 0 }
    const frames: StackLoopFrame[] = [{ offset: 0, ...hidden }]
    if (card > 0) frames.push({ offset: at(STEP * card), ...hidden })

    for (let landed = card; landed < count; landed++) {
      const pose = { translate: `0 ${card * offset}px`, scale: round(1 - scaleStep * (landed - card)), opacity: 1 }
      const holdEnd = landed === count - 1 ? lastHoldEnd : STEP * (landed + 1)
      frames.push({ offset: at(STEP * landed + ENTER), ...pose }, { offset: at(holdEnd), ...pose })
    }

    const last = frames.at(-1)!
    frames.push({ ...last, offset: at(lastHoldEnd + FADE), opacity: 0 }, { ...last, offset: 1, opacity: 0 })
    return frames
  })
}
