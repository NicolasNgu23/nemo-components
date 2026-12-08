const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

export const rulerDefaults = { pitch: 11, rest: 10, full: 20, least: 88, ramp: 55 }

export function rulerTicks(height: number, pitch: number) {
  if (height < 1 || pitch <= 0) return { count: 0, first: 0 }
  const count = Math.floor((height - 1) / pitch) + 1
  return { count, first: (height - 1 - (count - 1) * pitch) / 2 }
}

export function thumbLength(height: number, view: number, limit: number, least: number) {
  if (limit <= 0) return height
  return Math.min(height, Math.max(least, (height * view) / (view + limit)))
}

export function thumbMiddle(progress: number, height: number, length: number) {
  return length / 2 + clamp01(progress) * (height - length)
}

// 1 dans le repère, puis une retombée en cosinus sur ramp pixels.
export function swell(distance: number, length: number, ramp: number) {
  const outside = Math.abs(distance) - length / 2
  if (outside <= 0) return 1
  if (outside >= ramp) return 0
  return 0.5 + 0.5 * Math.cos((Math.PI * outside) / ramp)
}

export function scrollFromPointer(y: number, height: number, length: number, grab = 0) {
  const travel = height - length
  return travel > 0 ? clamp01((y - grab - length / 2) / travel) : 0
}
