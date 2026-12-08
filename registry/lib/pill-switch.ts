type Box = { left: number; right: number }

export function edgeAt(boxes: Box[], index: number, side: keyof Box) {
  if (!boxes.length) return 0
  const clamped = Math.max(0, Math.min(boxes.length - 1, index))
  const base = Math.floor(clamped)
  const from = boxes[base]![side]
  const to = boxes[Math.min(boxes.length - 1, base + 1)]![side]
  return from + (to - from) * (clamped - base)
}

// Le bord qui mène part tout de suite, l'autre suit un peu après : la pastille s'allonge puis se resserre.
export function edgeTimings(from: number, to: number, duration = 420, lag = 90) {
  const lead = { delay: 0, duration }
  const trail = { delay: lag, duration }
  return to >= from ? { right: lead, left: trail } : { left: lead, right: trail }
}
