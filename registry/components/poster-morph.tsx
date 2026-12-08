import { useEffect, useRef } from 'react'
import * as THREE from 'three'

import { prefersReducedMotion } from '@/lib/animate-to'
import { blendPose, posterLayout, type Pose, type PosterLayoutName } from '@/lib/poster-layouts'

type PosterMorphProps = {
  images: string[]
  layout: PosterLayoutName
  /** Largeur sur hauteur des affiches. */
  aspect?: number
  className?: string
}

const morphDuration = 1100
const stagger = 22
const smooth = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const wrapAngle = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle))

// Une scène WebGL d'affiches qui passent d'une disposition à l'autre : carrousel, anneau, grille, mur
// penché, tambour ou champ en profondeur. Chaque affiche part un peu après la précédente, l'ensemble tourne
// doucement et suit le pointeur.
export function PosterMorph({ images, layout, aspect = 0.7, className }: PosterMorphProps) {
  const host = useRef<HTMLDivElement>(null)
  const layoutRef = useRef(layout)
  const changeRef = useRef<((name: PosterLayoutName) => void) | null>(null)

  useEffect(() => {
    const element = host.current
    if (!element) return
    const reduced = prefersReducedMotion()
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    element.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0, 10)
    const tilt = new THREE.Group()
    const spin = new THREE.Group()
    tilt.add(spin)
    scene.add(tilt)

    const loader = new THREE.TextureLoader()
    const geometry = new THREE.PlaneGeometry(1, 1 / aspect)
    const materials = images.map((url) => {
      const texture = loader.load(url)
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = 4
      return new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide, transparent: true })
    })
    const meshes = materials.map((material) => {
      const mesh = new THREE.Mesh(geometry, material)
      spin.add(mesh)
      return mesh
    })

    let current = posterLayout(layoutRef.current, meshes.length)
    let from: Pose[] = current.poses
    let fromTilt = { ...current.tilt }
    let changedAt = -Infinity
    let angle = 0
    let angleFrom = 0
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 }

    const apply = (mesh: THREE.Mesh, pose: Pose) => {
      mesh.position.set(pose.x, pose.y, pose.z)
      mesh.rotation.set(pose.rx, pose.ry, pose.rz)
      mesh.scale.setScalar(pose.scale)
    }
    const posesNow = (now: number) =>
      meshes.map((_, index) => {
        const progress = reduced ? 1 : Math.min(1, Math.max(0, (now - changedAt - index * stagger) / morphDuration))
        return blendPose(from[index]!, current.poses[index]!, smooth(progress))
      })

    changeRef.current = (name) => {
      const now = performance.now()
      from = posesNow(now)
      const total = reduced ? 1 : Math.min(1, (now - changedAt) / (morphDuration + stagger * meshes.length))
      fromTilt = {
        x: fromTilt.x + (current.tilt.x - fromTilt.x) * smooth(total),
        y: fromTilt.y + (current.tilt.y - fromTilt.y) * smooth(total),
        z: fromTilt.z + (current.tilt.z - fromTilt.z) * smooth(total),
      }
      angleFrom = wrapAngle(angle)
      angle = angleFrom
      current = posterLayout(name, meshes.length)
      changedAt = now
    }

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = element
      renderer.setSize(width, height, false)
      camera.aspect = width / Math.max(1, height)
      camera.updateProjectionMatrix()
      // Redimensionner vide le canevas : on redessine tout de suite pour éviter un éclair noir.
      renderer.render(scene, camera)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    resize()

    const onPointer = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    let last = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const seconds = Math.min(0.1, (now - last) / 1000)
      last = now
      const settle = reduced ? 1 : Math.min(1, (now - changedAt) / (morphDuration + stagger * meshes.length))
      const eased = smooth(settle)
      if (settle < 1) angle = angleFrom * (1 - eased)
      else if (!reduced) angle += current.spin.speed * seconds
      spin.rotation.set(0, 0, 0)
      spin.rotation[current.spin.axis] = angle

      pointer.sx += (pointer.x - pointer.sx) * Math.min(1, seconds * 3)
      pointer.sy += (pointer.y - pointer.sy) * Math.min(1, seconds * 3)
      const lean = reduced ? 0 : 0.12
      tilt.rotation.set(
        fromTilt.x + (current.tilt.x - fromTilt.x) * eased + pointer.sy * lean,
        fromTilt.y + (current.tilt.y - fromTilt.y) * eased + pointer.sx * lean,
        fromTilt.z + (current.tilt.z - fromTilt.z) * eased,
      )
      posesNow(now).forEach((pose, index) => apply(meshes[index]!, pose))
      renderer.render(scene, camera)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointer)
      changeRef.current = null
      geometry.dispose()
      materials.forEach((material) => {
        material.map?.dispose()
        material.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [images, aspect])

  useEffect(() => {
    if (layoutRef.current === layout) return
    layoutRef.current = layout
    changeRef.current?.(layout)
  }, [layout])

  return <div ref={host} aria-hidden="true" className={`relative ${className ?? ''}`} />
}
