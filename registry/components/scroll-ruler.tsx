import { useEffect, useRef } from 'react'

import { prefersReducedMotion } from '@/lib/animate-to'
import { power3Out } from '@/lib/motion-eases'
import {
  rulerDefaults,
  rulerTicks,
  scrollFromPointer,
  swell,
  thumbLength,
  thumbMiddle,
} from '@/lib/scroll-ruler'
import { onAnyScroll, scrollParent, scrollState, scrollToPosition } from '@/lib/scroll-container'

type ScrollRulerProps = {
  /** Couleur des traits au repos et de ceux sous le repère. */
  colors?: [string, string]
  /** page : collée au bord de l'écran. box : collée au bord droit de la boîte qui défile autour d'elle. */
  position?: 'page' | 'box'
  className?: string
}

const grows = 300
const stays = 1000

function rgb(color: string) {
  const hex = color.replace('#', '')
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex
  return [0, 2, 4].map((at) => parseInt(full.slice(at, at + 2), 16) || 0)
}

const defaultColors: [string, string] = ['#d4d4d8', '#71717a']

// Une règle graduée collée au bord droit de l'écran qui sert de barre de défilement. Quand on scrolle, les
// traits sous la position courante s'allongent et foncent, puis tout se range une seconde après. On peut
// la saisir pour se déplacer dans la page.
export function ScrollRuler({ colors = defaultColors, position = 'page', className }: ScrollRulerProps) {
  const [restColor, activeColor] = colors
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = root.current
    const surface = canvas.current
    if (!element || !surface) return
    const [rest, active] = [rgb(restColor), rgb(activeColor)]
    const reduced = prefersReducedMotion()
    let grown = 0
    let target = 0
    let tweenFrom = 0
    let tweenStart = 0
    let hideAt = 0
    let isHovered = false
    let grab: number | null = null
    let frame = 0

    const parent = scrollParent(element)
    const read = () => {
      const { at, view, limit } = scrollState(parent)
      const height = element.clientHeight
      const length = thumbLength(height, view, limit, rulerDefaults.least)
      return { height, length, limit, middle: thumbMiddle(limit > 0 ? at / limit : 0, height, length) }
    }

    const setTarget = (value: number) => {
      if (value === target) return
      tweenFrom = grown
      target = value
      tweenStart = performance.now()
    }

    const show = () => {
      setTarget(1)
      hideAt = performance.now() + stays
    }

    const draw = (now: number) => {
      if (now > hideAt && !isHovered && grab === null) setTarget(0)
      const progress = reduced ? 1 : Math.min(1, (now - tweenStart) / grows)
      const eased = target ? power3Out(progress) : progress ** 3
      grown = tweenFrom + (target - tweenFrom) * eased

      const width = element.clientWidth
      const { height, length, middle } = read()
      const ratio = window.devicePixelRatio || 1
      const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)]
      if (surface.width !== w || surface.height !== h) [surface.width, surface.height] = [w, h]
      const context = surface.getContext('2d')
      if (context) {
        context.setTransform(ratio, 0, 0, ratio, 0, 0)
        context.clearRect(0, 0, width, height)
        const { count, first } = rulerTicks(height, rulerDefaults.pitch)
        for (let index = 0; index < count; index++) {
          const y = Math.round((first + index * rulerDefaults.pitch) * ratio) / ratio
          const amount = swell(y + 0.5 - middle, length, rulerDefaults.ramp)
          const size = grown * (rulerDefaults.rest + (rulerDefaults.full - rulerDefaults.rest) * amount)
          const lengthPx = (width * size) / rulerDefaults.full
          if (lengthPx <= 0) continue
          const mix = rest.map((channel, at) => Math.round(channel + (active[at]! - channel) * amount))
          context.fillStyle = `rgb(${mix.join(',')})`
          context.fillRect(width - lengthPx, y, lengthPx, 1)
        }
      }
      frame = requestAnimationFrame(draw)
    }

    const moveTo = (clientY: number) => {
      const { height, length, limit } = read()
      const y = clientY - element.getBoundingClientRect().top
      scrollToPosition(parent, scrollFromPointer(y, height, length, grab ?? 0) * limit)
    }
    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return
      event.preventDefault()
      const { length, middle } = read()
      const y = event.clientY - element.getBoundingClientRect().top
      grab = Math.abs(y - middle) <= length / 2 ? y - middle : 0
      element.setPointerCapture(event.pointerId)
      show()
      moveTo(event.clientY)
    }
    const onMove = (event: PointerEvent) => grab !== null && moveTo(event.clientY)
    const onUp = () => {
      grab = null
      show()
    }
    const onEnter = () => {
      isHovered = true
      show()
    }
    const onLeave = () => {
      isHovered = false
      show()
    }

    const stopScroll = onAnyScroll(show)
    element.addEventListener('pointerdown', onDown)
    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerup', onUp)
    element.addEventListener('pointerenter', onEnter)
    element.addEventListener('pointerleave', onLeave)
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      stopScroll()
      element.removeEventListener('pointerdown', onDown)
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerup', onUp)
      element.removeEventListener('pointerenter', onEnter)
      element.removeEventListener('pointerleave', onLeave)
    }
  }, [restColor, activeColor])

  const ruler = 'w-3.5 cursor-grab touch-none active:cursor-grabbing'
  if (position === 'box') {
    // Une boîte n'a pas de position fixed à elle : une couche sticky de hauteur nulle garde la règle en haut
    // de la partie visible, sans pousser le contenu.
    return (
      <div className={`sticky top-0 z-50 h-0 ${className ?? ''}`}>
        <div ref={root} aria-hidden="true" className={`absolute top-0 right-0 h-[var(--scroll-view,100dvh)] ${ruler}`}>
          <canvas ref={canvas} className="block h-full w-full" />
        </div>
      </div>
    )
  }
  return (
    <div ref={root} aria-hidden="true" className={`fixed top-0 right-0 z-50 h-dvh ${ruler} ${className ?? ''}`}>
      <canvas ref={canvas} className="block h-full w-full" />
    </div>
  )
}
