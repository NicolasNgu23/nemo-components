// Toutes les longueurs sont en largeur du symbole final (1 = le symbole posé), les temps en ms
// depuis la première étincelle, les angles en degrés dans le sens horaire depuis midi.

export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const coordinate = (t: number, p1: number, p2: number) =>
    3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3
  const slope = (t: number, p1: number, p2: number) =>
    3 * (1 - t) ** 2 * p1 + 6 * (1 - t) * t * (p2 - p1) + 3 * t ** 2 * (1 - p2)

  return (x: number) => {
    if (x <= 0) return 0
    if (x >= 1) return 1
    let t = x
    for (let step = 0; step < 12; step++) {
      const error = coordinate(t, x1, x2) - x
      if (Math.abs(error) < 1e-6) break
      const d = slope(t, x1, x2)
      // Une pente nulle (courbes à tangente verticale) ferait diverger Newton, la bissection prend le relais.
      t = d > 1e-6 ? Math.min(1, Math.max(0, t - error / d)) : t - error / 2
    }
    return coordinate(t, y1, y2)
  }
}

type Keyframe = readonly [time: number, value: number]

function interpolate(keyframes: readonly Keyframe[], time: number) {
  const first = keyframes[0]!
  const last = keyframes[keyframes.length - 1]!
  if (time <= first[0]) return first[1]
  if (time >= last[0]) return last[1]
  const next = keyframes.findIndex(([at]) => at > time)
  const [t0, v0] = keyframes[next - 1]!
  const [t1, v1] = keyframes[next]!
  return v0 + ((v1 - v0) * (time - t0)) / (t1 - t0)
}

const progress = (time: number, start: number, duration: number) =>
  Math.min(1, Math.max(0, (time - start) / duration))
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount

const easeOutCubic = (x: number) => 1 - (1 - x) ** 3
const easeInCubic = (x: number) => x ** 3
const easeOutQuad = (x: number) => 1 - (1 - x) ** 2
const bloomEase = cubicBezier(0, 0, 0, 1)
const slideEase = cubicBezier(0.6, 0, 0, 1)

const ringOpenRadius = 0.82
const mergedDotScale = 0.46
const leaderScale = 1.19
const collapseStart = 1850
const mergedAt = 2400
const swellStart = 2550
const bloomStart = 2750
const slideStart = 3830
const slideDuration = 1380

export const bloomDuration = slideStart + slideDuration
export const dotDiameter = 0.35
export const mergedHexWidth = 0.16
const swollenHexWidth = 0.27

// Relevé image par image : 155 °/s au départ, 96 °/s quand les points se referment.
const rotationKeyframes: readonly Keyframe[] = [
  [0, -57],
  [150, -39],
  [250, -25],
  [350, -10],
  [417, 0],
  [800, 60.4],
  [1217, 120],
  [1717, 180],
  [2150, 221.7],
  [2400, 245],
]

// La fermeture accélère puis freine juste avant que les points se touchent.
const collapseKeyframes: readonly Keyframe[] = [
  [collapseStart, ringOpenRadius],
  [1950, 0.79],
  [2050, 0.68],
  [2100, 0.57],
  [2150, 0.37],
  [2183, 0.18],
  [2217, 0.11],
  [2250, 0.074],
  [2317, 0.03],
  [mergedAt, 0],
]

export type BloomFrame = {
  ringRadius: number
  ringRotation: number
  dotScales: number[]
  showDots: boolean
  hexWidth: number
  markScale: number
  markRotation: number
  apertureOpening: number
  slide: number
}

function dotScale(index: number, time: number) {
  const grown = easeOutQuad(progress(time, 60 + 78 * index, 500))
  if (index < 5) return grown
  // Le dernier point apparaît le premier, en étincelle, grossit le dernier et reste plus gros que les autres.
  const spark = 0.19 * easeOutCubic(progress(time, 0, 300))
  return lerp(spark, leaderScale, grown)
}

export function bloomFrame(time: number): BloomFrame {
  const shrink = easeInCubic(progress(time, collapseStart, 300))
  const dotScales = Array.from({ length: 6 }, (_, index) =>
    time < 0 ? 0 : lerp(dotScale(index, time), mergedDotScale, shrink),
  )
  const ringRadius =
    time < collapseStart ? ringOpenRadius * easeOutCubic(progress(time, 0, 500)) : interpolate(collapseKeyframes, time)

  const bloom = bloomEase(progress(time, bloomStart, 380))
  const unfold = bloomEase(progress(time, bloomStart, 500))
  const isBlooming = time >= bloomStart

  return {
    ringRadius: time < 0 ? 0 : ringRadius,
    ringRotation: interpolate(rotationKeyframes, time),
    dotScales,
    showDots: time >= 0 && time < mergedAt,
    hexWidth:
      time < mergedAt || isBlooming
        ? 0
        : lerp(mergedHexWidth, swollenHexWidth, easeInCubic(progress(time, swellStart, bloomStart - swellStart))),
    markScale: isBlooming ? lerp(swollenHexWidth, 1, bloom) : 0,
    markRotation: isBlooming ? lerp(-120, 0, unfold) : -120,
    apertureOpening: unfold,
    slide: slideEase(progress(time, slideStart, slideDuration)),
  }
}

// Au départ le symbole est au centre du groupe symbole et nom.
export function slideDistance(gap: number, nameWidth: number) {
  return (gap + nameWidth) / 2
}

// Le nom n’est visible qu’à droite du bord droit du symbole, qui recule à mesure qu’il glisse.
export function nameClip(slide: number, gap: number, nameWidth: number) {
  const travel = 2 * slideDistance(gap, nameWidth) * (1 - slide)
  return Math.min(nameWidth, Math.max(0, travel - gap))
}

// Le symbole, dans une boîte de −50 à 50. Les lames partent des sommets d’un hexagone central qui s’ouvre.
export const apertureRadius = 46
export const apertureStroke = 7

export function aperturePath(opening: number) {
  const inner = lerp(5, 18, opening)
  const point = (degrees: number, radius: number) => {
    const angle = (degrees * Math.PI) / 180
    return [radius * Math.sin(angle), -radius * Math.cos(angle)] as const
  }
  const round = (value: number) => Math.round(value * 100) / 100
  let path = `M0 ${-apertureRadius}A${apertureRadius} ${apertureRadius} 0 1 1 0 ${apertureRadius}A${apertureRadius} ${apertureRadius} 0 1 1 0 ${-apertureRadius}`
  for (let blade = 0; blade < 6; blade++) {
    const [x, y] = point(60 * blade, inner)
    const [nx, ny] = point(60 * (blade + 1), inner)
    const length = Math.hypot(nx - x, ny - y)
    const [dx, dy] = [(nx - x) / length, (ny - y) / length]
    const along = x * dx + y * dy
    const reach = -along + Math.sqrt(along ** 2 - (x ** 2 + y ** 2 - apertureRadius ** 2))
    path += `M${round(x)} ${round(y)}L${round(x + dx * reach)} ${round(y + dy * reach)}`
  }
  return path
}
