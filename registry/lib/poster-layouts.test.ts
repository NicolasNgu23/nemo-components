import { describe, expect, test } from 'vitest'

import { blendPose, posterLayout, type PosterLayoutName } from '@/lib/poster-layouts'

const names: PosterLayoutName[] = ['carousel', 'ring', 'grid', 'wall', 'roll', 'field']

describe('posterLayout', () => {
  test('donne une pose par affiche pour chaque disposition', () => {
    for (const name of names) expect(posterLayout(name, 12).poses).toHaveLength(12)
  })

  test('le carrousel pose les affiches sur un cylindre, toutes à la même distance de l’axe', () => {
    const { poses } = posterLayout('carousel', 8)

    const distances = poses.map((pose) => Math.hypot(pose.x, pose.z))

    for (const distance of distances) expect(distance).toBeCloseTo(distances[0]!)
  })

  test('l’anneau tourne les affiches vers l’extérieur, dans le plan de l’écran', () => {
    const { poses } = posterLayout('ring', 4)

    expect(poses.every((pose) => pose.z === poses[0]!.z || Math.abs(pose.z) < 0.5)).toBe(true)
    expect(poses[1]!.rz).not.toBeCloseTo(poses[0]!.rz)
  })

  test('la grille est centrée', () => {
    const { poses } = posterLayout('grid', 12)

    const meanX = poses.reduce((sum, pose) => sum + pose.x, 0) / poses.length
    const meanY = poses.reduce((sum, pose) => sum + pose.y, 0) / poses.length

    expect(meanX).toBeCloseTo(0)
    expect(meanY).toBeCloseTo(0)
  })

  test('le mur est la grille, penchée', () => {
    const wall = posterLayout('wall', 9)

    expect(wall.tilt.x).not.toBe(0)
  })

  test('le champ est le même à chaque appel', () => {
    expect(posterLayout('field', 5)).toEqual(posterLayout('field', 5))
  })
})

describe('blendPose', () => {
  test('mélange deux poses', () => {
    const from = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, scale: 1 }
    const to = { x: 2, y: 4, z: -2, rx: 1, ry: 1, rz: 1, scale: 3 }

    expect(blendPose(from, to, 0.5)).toEqual({ x: 1, y: 2, z: -1, rx: 0.5, ry: 0.5, rz: 0.5, scale: 2 })
  })
})
