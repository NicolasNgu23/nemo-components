import { useEffect, useRef, type ReactNode } from 'react'
import * as THREE from 'three'

import { prefersReducedMotion } from '@/lib/animate-to'
import { springStep } from '@/lib/letter-reveal'
import { blendPose, posterLayout, type PosterLayoutName } from '@/lib/poster-layouts'
import { onAnyScroll, scrollParent, scrollViewport } from '@/lib/scroll-container'
import { posterAmount, sceneAt, sceneFade, storyDrift, storyLength } from '@/lib/scroll-story'

export type StoryScene = {
  /** La forme que prennent les affiches pendant cette scène. */
  layout: PosterLayoutName
  /** Durée de la scène, en hauteurs d'écran à scroller. */
  length?: number
  /** Décalage et taille de l'ensemble des affiches, en unités de la scène (l'écran fait environ 6 de haut). */
  place?: { x?: number; y?: number; scale?: number }
  /** Le texte de la scène, posé au-dessus des affiches. Il entre et sort avec le défilement. */
  content?: ReactNode
  className?: string
}

type ScrollStoryProps = {
  images: string[]
  scenes: StoryScene[]
  /** Largeur sur hauteur des affiches. */
  aspect?: number
  className?: string
}

const spinPerScene = 7
const smooth = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

// Toute une page tenue par un seul fil. Une scène reste collée à l'écran pendant qu'on scrolle et les mêmes
// affiches passent d'une forme à la suivante (carrousel, mur, ruban, anneau, pile), chacune un peu après sa
// voisine. Le texte de chaque scène entre et sort au même rythme. Rien n'est minuté, tout suit le
// défilement, avec un ressort qui adoucit les à-coups de la molette.
export function ScrollStory({ images, scenes, aspect = 0.7, className }: ScrollStoryProps) {
  const section = useRef<HTMLElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const layers = useRef<(HTMLDivElement | null)[]>([])
  const lengths = scenes.map((scene) => scene.length ?? 1.5)
  const total = storyLength(lengths)
  const key = scenes.map((scene) => `${scene.layout}:${scene.length ?? 1.5}:${scene.place?.x ?? 0}:${scene.place?.y ?? 0}:${scene.place?.scale ?? 1}`).join('|')

  useEffect(() => {
    const root = section.current
    const element = host.current
    if (!root || !element) return
    const reduced = prefersReducedMotion()
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    element.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0, 10)
    const place = new THREE.Group()
    const tilt = new THREE.Group()
    const spin = new THREE.Group()
    place.add(tilt)
    tilt.add(spin)
    scene.add(place)

    const loader = new THREE.TextureLoader()
    const geometry = new THREE.PlaneGeometry(1, 1 / aspect)
    const materials = images.map((url) => {
      const texture = loader.load(url)
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = 4
      return new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide })
    })
    const meshes = materials.map((material) => {
      const mesh = new THREE.Mesh(geometry, material)
      spin.add(mesh)
      return mesh
    })
    const layouts = scenes.map((item) => posterLayout(item.layout, meshes.length))
    const places = scenes.map((item) => ({ x: item.place?.x ?? 0, y: item.place?.y ?? 0, scale: item.place?.scale ?? 1 }))

    const parent = scrollParent(root)
    const target = () => {
      const viewport = scrollViewport(parent)
      const top = root.getBoundingClientRect().top - viewport.top
      return Math.min(1, Math.max(0, -top / Math.max(1, root.offsetHeight - viewport.height)))
    }

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = element
      renderer.setSize(width, height, false)
      camera.aspect = width / Math.max(1, height)
      camera.updateProjectionMatrix()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    resize()

    const pointer = { x: 0, y: 0, sx: 0, sy: 0 }
    const onPointer = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    let state = { x: target(), v: 0 }
    let last = performance.now()
    let frame = 0
    let isAwake = true
    const wake = () => {
      if (isAwake) return
      isAwake = true
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const stopScroll = onAnyScroll(wake)

    const paint = (progress: number) => {
      const { index, local } = sceneAt(progress, lengths)
      const current = layouts[index]!
      const previous = layouts[Math.max(0, index - 1)]!
      const isFirst = index === 0
      const group = isFirst ? 1 : smooth(Math.min(1, local / 0.82))
      const drift = reduced ? 0 : storyDrift(progress * total)

      meshes.forEach((mesh, at) => {
        const amount = isFirst ? 1 : posterAmount(local, at, meshes.length)
        const pose = blendPose(previous.poses[at]!, current.poses[at]!, amount)
        mesh.position.set(pose.x, pose.y, pose.z)
        mesh.rotation.set(pose.rx, pose.ry, pose.rz)
        mesh.scale.setScalar(pose.scale)
      })

      const [from, to] = [places[Math.max(0, index - 1)]!, places[index]!]
      place.position.set(mix(from.x, to.x, group), mix(from.y, to.y, group), 0)
      place.scale.setScalar(mix(from.scale, to.scale, group))

      const lean = reduced ? 0 : 0.1
      tilt.rotation.set(
        mix(previous.tilt.x, current.tilt.x, group) + pointer.sy * lean + drift * 0.06,
        mix(previous.tilt.y, current.tilt.y, group) + pointer.sx * lean + drift * 0.18,
        mix(previous.tilt.z, current.tilt.z, group),
      )
      // Le tour d'une scène se défait pendant que la suivante prend la main, pour ne jamais sauter.
      const turn = { x: 0, y: 0, z: 0 }
      if (!isFirst) turn[previous.spin.axis] += previous.spin.speed * spinPerScene * (1 - group)
      turn[current.spin.axis] += current.spin.speed * spinPerScene * local
      spin.rotation.set(turn.x, turn.y, turn.z)

      layers.current.forEach((layer, at) => {
        if (!layer) return
        const fade = at === index ? sceneFade(local, { isFirst: at === 0, isLast: at === scenes.length - 1 }) : { opacity: 0, y: 0 }
        layer.style.opacity = fade.opacity.toFixed(3)
        layer.style.transform = `translateY(${fade.y.toFixed(1)}px)`
        layer.style.visibility = fade.opacity > 0.001 ? 'visible' : 'hidden'
        layer.style.setProperty('--scene-progress', at === index ? local.toFixed(4) : at < index ? '1' : '0')
      })
      renderer.render(scene, camera)
    }

    const tick = (now: number) => {
      const seconds = Math.min(0.1, (now - last) / 1000)
      last = now
      const goal = target()
      state = reduced ? { x: goal, v: 0 } : springStep(state, goal, seconds, 4.5)
      pointer.sx += (pointer.x - pointer.sx) * Math.min(1, seconds * 3)
      pointer.sy += (pointer.y - pointer.sy) * Math.min(1, seconds * 3)
      paint(state.x)
      const isResting = Math.abs(state.x - goal) < 1e-5 && Math.abs(state.v) < 1e-4
      if (isResting && reduced) {
        isAwake = false
        return
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      stopScroll()
      observer.disconnect()
      window.removeEventListener('pointermove', onPointer)
      geometry.dispose()
      materials.forEach((material) => {
        material.map?.dispose()
        material.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
    // key résume les scènes : un nouveau tableau à chaque rendu ne doit pas relancer la scène WebGL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images, aspect, key])

  return (
    <section ref={section} className={`relative ${className ?? ''}`} style={{ height: `calc(${total} * var(--scroll-view, 100dvh))` }}>
      <div className="sticky top-0 h-[var(--scroll-view,100dvh)] overflow-hidden">
        <div ref={host} aria-hidden="true" className="absolute inset-0" />
        {scenes.map((item, index) => (
          <div
            key={index}
            ref={(layer) => {
              layers.current[index] = layer
            }}
            className={`pointer-events-none absolute inset-0 ${item.className ?? ''}`}
            style={{ opacity: index === 0 ? 1 : 0, visibility: index === 0 ? 'visible' : 'hidden' }}
          >
            {item.content}
          </div>
        ))}
      </div>
    </section>
  )
}
