import { useEffect, useRef } from 'react'
import * as THREE from 'three'

import { prefersReducedMotion } from '@/lib/animate-to'
import { vortexPose } from '@/lib/poster-vortex'

type PosterVortexProps = {
  images: string[]
  /** Nombre d'affiches en vol. */
  count?: number
  /** Durée d'un trajet du fond jusqu'à la caméra, en secondes. */
  period?: number
  aspect?: number
  className?: string
}

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

// Chaque couleur est lue un peu décalée dans le sens du mouvement, avec un flou de traîne : une affiche
// rapide se dédouble en rouge, vert et bleu.
const fragmentShader = `
precision highp float;
uniform sampler2D map;
uniform vec2 smear;
uniform float opacity;
varying vec2 vUv;
vec4 pick(vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  return texture2D(map, uv);
}
void main() {
  vec4 colour = vec4(0.0);
  for (int i = 0; i < 8; i++) {
    float t = float(i) / 7.0 - 0.5;
    vec2 at = vUv + smear * t;
    colour += vec4(pick(at - smear * 0.35).r, pick(at).g, pick(at + smear * 0.35).b, pick(at).a);
  }
  colour /= 8.0;
  gl_FragColor = vec4(colour.rgb, colour.a * opacity);
}
`

// Des affiches qui arrivent du fond en tourbillonnant autour de l'axe de la caméra et la dépassent, avec
// une traîne colorée qui grandit avec leur vitesse à l'écran. Le tourbillon suit un peu le pointeur.
export function PosterVortex({ images, count = 18, period = 9, aspect = 0.7, className }: PosterVortexProps) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = host.current
    if (!element || !images.length) return
    const reduced = prefersReducedMotion()
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'
    element.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100)
    camera.position.set(0, 0, 8)
    const loader = new THREE.TextureLoader()
    const textures = images.map((url) => {
      const texture = loader.load(url)
      texture.colorSpace = THREE.SRGBColorSpace
      return texture
    })
    const geometry = new THREE.PlaneGeometry(1.6, 1.6 / aspect)
    const cards = Array.from({ length: count }, (_, index) => {
      const material = new THREE.ShaderMaterial({
        uniforms: { map: { value: textures[index % textures.length] }, smear: { value: new THREE.Vector2() }, opacity: { value: 0 } },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
      const mesh = new THREE.Mesh(geometry, material)
      scene.add(mesh)
      return { mesh, material, screen: new THREE.Vector3(), hasScreen: false }
    })

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = element
      renderer.setSize(width, height, false)
      camera.aspect = width / Math.max(1, height)
      camera.updateProjectionMatrix()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    resize()

    const pointer = { x: 0, y: 0 }
    const onPointer = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    const projected = new THREE.Vector3()
    let cycle = 0.35
    let last = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const seconds = Math.min(0.1, (now - last) / 1000)
      last = now
      if (!reduced) cycle += seconds / period
      camera.position.x += (pointer.x * 0.6 - camera.position.x) * Math.min(1, seconds * 2)
      camera.position.y += (-pointer.y * 0.4 - camera.position.y) * Math.min(1, seconds * 2)
      camera.lookAt(0, 0, -10)
      cards.forEach((card, index) => {
        const pose = vortexPose(index, count, cycle)
        card.mesh.position.set(pose.x, pose.y, pose.z)
        card.mesh.rotation.set(0, pose.ry, pose.rz)
        card.material.uniforms.opacity!.value = pose.opacity
        projected.copy(card.mesh.position).project(camera)
        if (card.hasScreen && seconds > 0) {
          const dx = (projected.x - card.screen.x) / seconds
          const dy = (projected.y - card.screen.y) / seconds
          const strength = reduced ? 0 : 0.06
          ;(card.material.uniforms.smear!.value as THREE.Vector2).set(
            THREE.MathUtils.clamp(dx * strength, -0.25, 0.25),
            THREE.MathUtils.clamp(dy * strength, -0.25, 0.25),
          )
        }
        card.screen.copy(projected)
        card.hasScreen = projected.z < 1
      })
      renderer.render(scene, camera)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointer)
      cards.forEach((card) => card.material.dispose())
      textures.forEach((texture) => texture.dispose())
      geometry.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [images, count, period, aspect])

  return <div ref={host} aria-hidden="true" className={`relative ${className ?? ''}`} />
}
