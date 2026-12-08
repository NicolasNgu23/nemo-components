import { useEffect, useRef } from 'react'
import * as THREE from 'three'

import { prefersReducedMotion } from '@/lib/animate-to'
import { coverScale, modeWeights, type DistortMode } from '@/lib/distort-image'

type DistortImageProps = {
  src: string
  mode: DistortMode
  /** Intensité, 1 pour 100 %. Jusqu'à 3. */
  amount: number
  className?: string
}

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

const fragmentShader = `
precision highp float;
uniform sampler2D map;
uniform vec2 cover;
uniform vec2 centre;
uniform vec3 weights;
uniform float amount;
uniform float time;
varying vec2 vUv;

vec4 pick(vec2 uv) {
  return texture2D(map, clamp((uv - 0.5) * cover + 0.5, 0.0, 1.0));
}

void main() {
  vec2 d = vUv - centre;
  float r = length(d);
  // Courbe : l'image gonfle depuis le point, comme vue à travers une loupe d'eau.
  vec2 bent = centre + d * (1.0 - weights.z * amount * 0.35 * (1.0 - smoothstep(0.0, 0.9, r)));
  vec2 uv = mix(vUv, bent, weights.z);

  // Prisme : chaque couleur est lue un peu plus loin du point que la précédente.
  vec2 split = d * weights.y * amount * 0.045;
  vec4 colour = vec4(pick(uv - split).r, pick(uv).g, pick(uv + split).b, pick(uv).a);

  // Éclat : l'image est étirée en rayons qui partent du point, plus clairs au centre.
  if (weights.x > 0.001) {
    vec4 rays = vec4(0.0);
    float reach = weights.x * amount * 0.16;
    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    for (int i = 0; i < 24; i++) {
      float t = (float(i) + grain) / 24.0;
      rays += pick(uv - d * reach * t);
    }
    rays /= 24.0;
    float glow = weights.x * amount * 0.06 * exp(-r * 6.0);
    colour = mix(colour, rays, min(1.0, weights.x)) + vec4(vec3(glow), 0.0);
  }
  gl_FragColor = colour;
}
`

// Une image passée dans un shader. Éclat l'étire en rayons depuis un point, Prisme sépare ses couleurs,
// Courbe la gonfle comme une loupe. Le point suit le pointeur et le changement d'effet se fait en fondu.
export function DistortImage({ src, mode, amount, className }: DistortImageProps) {
  const host = useRef<HTMLDivElement>(null)
  const target = useRef({ mode, amount })

  useEffect(() => {
    target.current = { mode, amount }
  }, [mode, amount])

  useEffect(() => {
    const element = host.current
    if (!element) return
    const reduced = prefersReducedMotion()
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'
    element.appendChild(renderer.domElement)

    let imageAspect = 1
    const texture = new THREE.TextureLoader().load(src, (loaded) => {
      const image = loaded.image as HTMLImageElement
      imageAspect = image.width / Math.max(1, image.height)
      resize()
    })
    texture.colorSpace = THREE.SRGBColorSpace
    const uniforms = {
      map: { value: texture },
      cover: { value: new THREE.Vector2(1, 1) },
      centre: { value: new THREE.Vector2(0.5, 0.5) },
      weights: { value: new THREE.Vector3(...modeWeights(target.current.mode)) },
      amount: { value: target.current.amount },
      time: { value: 0 },
    }
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true })
    const geometry = new THREE.PlaneGeometry(2, 2)
    const scene = new THREE.Scene()
    scene.add(new THREE.Mesh(geometry, material))
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    function resize() {
      if (!element) return
      const { clientWidth: width, clientHeight: height } = element
      renderer.setSize(width, height, false)
      const [x, y] = coverScale(imageAspect, width / Math.max(1, height))
      uniforms.cover.value.set(x, y)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    resize()

    const pointer = new THREE.Vector2(0.5, 0.5)
    const onPointer = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      pointer.set((event.clientX - rect.left) / rect.width, 1 - (event.clientY - rect.top) / rect.height)
      pointer.clampScalar(0, 1)
    }
    const onLeave = () => pointer.set(0.5, 0.5)
    element.addEventListener('pointermove', onPointer)
    element.addEventListener('pointerleave', onLeave)

    let last = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const seconds = Math.min(0.1, (now - last) / 1000)
      last = now
      const follow = reduced ? 1 : Math.min(1, seconds * 6)
      const [fx, fy, fz] = modeWeights(target.current.mode)
      const weights = uniforms.weights.value
      weights.set(weights.x + (fx - weights.x) * follow, weights.y + (fy - weights.y) * follow, weights.z + (fz - weights.z) * follow)
      uniforms.amount.value += (target.current.amount - uniforms.amount.value) * follow
      uniforms.centre.value.lerp(pointer, reduced ? 1 : Math.min(1, seconds * 4))
      uniforms.time.value = now / 1000
      renderer.render(scene, camera)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      element.removeEventListener('pointermove', onPointer)
      element.removeEventListener('pointerleave', onLeave)
      texture.dispose()
      material.dispose()
      geometry.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [src])

  return <div ref={host} className={`relative ${className ?? ''}`} />
}
