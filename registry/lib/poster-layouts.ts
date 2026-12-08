import { pseudoRandom } from '@/lib/letter-reveal'

export type PosterLayoutName = 'carousel' | 'ring' | 'grid' | 'wall' | 'roll' | 'field' | 'stack' | 'trail'

export type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; scale: number }

export type PosterLayout = {
  poses: Pose[]
  /** Inclinaison de l'ensemble, en radians. */
  tilt: { x: number; y: number; z: number }
  /** Vitesse de rotation de l'ensemble autour de son axe, en radians par seconde. */
  spin: { axis: 'x' | 'y' | 'z'; speed: number }
}

const pose = (values: Partial<Pose>): Pose => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, scale: 1, ...values })

function gridPoses(count: number, gap = 1.25) {
  const columns = Math.ceil(Math.sqrt(count * 1.4))
  const rows = Math.ceil(count / columns)
  const poses = Array.from({ length: count }, (_, index) => {
    const column = index % columns
    const row = Math.floor(index / columns)
    const inRow = row === rows - 1 ? count - row * columns : columns
    return pose({ x: (column - (inRow - 1) / 2) * gap, y: ((rows - 1) / 2 - row) * gap * 1.4 })
  })
  const middle = poses.reduce((sum, item) => sum + item.y, 0) / Math.max(1, count)
  return poses.map((item) => ({ ...item, y: item.y - middle }))
}

export function posterLayout(name: PosterLayoutName, count: number): PosterLayout {
  const step = (Math.PI * 2) / Math.max(1, count)
  const still = { x: 0, y: 0, z: 0 }
  switch (name) {
    case 'carousel': {
      const radius = Math.max(2.2, (count * 1.05) / (Math.PI * 2))
      const poses = Array.from({ length: count }, (_, index) =>
        pose({ x: Math.sin(index * step) * radius, z: Math.cos(index * step) * radius, ry: index * step }),
      )
      return { poses, tilt: { x: 0.12, y: 0, z: 0 }, spin: { axis: 'y', speed: 0.18 } }
    }
    case 'ring': {
      const radius = Math.max(1.6, (count * 0.62) / (Math.PI * 2))
      const poses = Array.from({ length: count }, (_, index) =>
        pose({
          x: Math.cos(index * step) * radius,
          y: Math.sin(index * step) * radius,
          z: (index % 2) * 0.05,
          rz: index * step - Math.PI / 2,
          scale: 0.8,
        }),
      )
      return { poses, tilt: still, spin: { axis: 'z', speed: 0.12 } }
    }
    case 'grid':
      return { poses: gridPoses(count), tilt: still, spin: { axis: 'y', speed: 0 } }
    case 'wall':
      return { poses: gridPoses(count, 1.15), tilt: { x: -0.75, y: 0, z: 0.55 }, spin: { axis: 'y', speed: 0 } }
    case 'roll': {
      const radius = Math.max(2, (count * 1.45) / (Math.PI * 2))
      const poses = Array.from({ length: count }, (_, index) =>
        pose({ y: Math.sin(index * step) * radius, z: Math.cos(index * step) * radius, rx: -index * step }),
      )
      return { poses, tilt: { x: 0, y: 0.35, z: 0 }, spin: { axis: 'x', speed: 0.2 } }
    }
    case 'field': {
      const poses = Array.from({ length: count }, (_, index) =>
        pose({
          x: (pseudoRandom(index * 3) - 0.5) * 6,
          y: (pseudoRandom(index * 3 + 1) - 0.5) * 3.6,
          z: (pseudoRandom(index * 3 + 2) - 0.5) * 5,
          rz: (pseudoRandom(index * 7) - 0.5) * 0.4,
          scale: 0.7,
        }),
      )
      return { poses, tilt: still, spin: { axis: 'y', speed: 0.05 } }
    }
    case 'stack': {
      const poses = Array.from({ length: count }, (_, index) =>
        pose({
          x: (pseudoRandom(index * 5) - 0.5) * 0.5,
          y: (pseudoRandom(index * 5 + 1) - 0.5) * 0.4,
          z: index * 0.04,
          rz: (pseudoRandom(index * 5 + 2) - 0.5) * 0.5,
          scale: 1.15,
        }),
      )
      return { poses, tilt: { x: 0, y: -0.35, z: 0 }, spin: { axis: 'z', speed: 0 } }
    }
    case 'trail': {
      const span = Math.max(7, count * 0.75)
      const poses = Array.from({ length: count }, (_, index) => {
        const along = count > 1 ? index / (count - 1) : 0.5
        const wave = along * Math.PI * 2.2
        return pose({
          x: (along - 0.5) * span,
          y: Math.sin(wave) * 1.1,
          z: Math.cos(wave) * 1.4 - 0.6,
          ry: -0.45 + Math.cos(wave) * 0.3,
          rz: Math.sin(wave) * 0.15,
          scale: 1,
        })
      })
      return { poses, tilt: { x: 0.2, y: 0, z: -0.08 }, spin: { axis: 'y', speed: 0 } }
    }
  }
}

export function blendPose(from: Pose, to: Pose, amount: number): Pose {
  const mix = (a: number, b: number) => a + (b - a) * amount
  return {
    x: mix(from.x, to.x),
    y: mix(from.y, to.y),
    z: mix(from.z, to.z),
    rx: mix(from.rx, to.rx),
    ry: mix(from.ry, to.ry),
    rz: mix(from.rz, to.rz),
    scale: mix(from.scale, to.scale),
  }
}
