export type BarState = { want: number; at: number; v: number; idle: number }

export const handoffSettings = { fills: 700, idle: 0.09, drain: 0.9, omega: 9, zeta: 0.8, rest: 0.66, preview: 0.3 }

// want est ce que la molette demande, at ce qu'affiche la barre, qui la suit avec un ressort amorti.
export function barStep(state: BarState, wheel: number, seconds: number): BarState {
  const { fills, idle, drain, omega, zeta } = handoffSettings
  let want = state.want
  let quiet = state.idle + seconds
  if (wheel > 0) {
    want = Math.min(1, want + wheel / fills)
    quiet = 0
  } else if (want < 1 && quiet > idle) {
    want = Math.max(0, want - seconds / drain)
  }
  let { at, v } = state
  const steps = Math.max(1, Math.ceil(seconds * 240))
  for (let index = 0; index < steps; index++) {
    const dt = seconds / steps
    v += (omega * omega * (want - at) - 2 * zeta * omega * v) * dt
    at += v * dt
  }
  return { want, at, v, idle: quiet }
}

export function screenScale(open: number) {
  const { rest } = handoffSettings
  return rest + (1 - rest) * open
}
