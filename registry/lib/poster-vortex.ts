import { pseudoRandom } from '@/lib/letter-reveal'
import { smoothstep } from '@/lib/motion-eases'

export const vortexSettings = { far: -28, near: 6, turns: 0.6, radius: [2.2, 4.2] as const }

// cycle avance de 1 par tour complet du fond jusqu'à derrière la caméra.
export function vortexPose(index: number, count: number, cycle: number) {
  const { far, near, turns, radius } = vortexSettings
  const phase = (((cycle + index / count) % 1) + 1) % 1
  const ring = radius[0] + (radius[1] - radius[0]) * pseudoRandom(index * 5 + 1)
  const angle = pseudoRandom(index * 5 + 2) * Math.PI * 2 + phase * turns * Math.PI * 2
  return {
    x: Math.cos(angle) * ring,
    y: Math.sin(angle) * ring * 0.75,
    z: far + (near - far) * phase,
    rz: angle * 0.3 + (pseudoRandom(index * 5 + 3) - 0.5),
    ry: (pseudoRandom(index * 5 + 4) - 0.5) * 0.9,
    opacity: smoothstep(phase / 0.18) * (1 - smoothstep((phase - 0.88) / 0.1)),
  }
}
