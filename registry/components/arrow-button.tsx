import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react'

import { animateTo, prefersReducedMotion } from '@/lib/animate-to'
import { skinShape } from '@/lib/arrow-button'
import { easings, elasticOut } from '@/lib/motion-eases'

type ArrowButtonProps = ComponentPropsWithoutRef<'button'> & {
  /** Étirement maximal de la peau, en pixels. */
  pull?: number
  skinClassName?: string
}

const hold = 180
const fly = 140
const spring = 750
const slide = 320

// Un bouton en pilule. Au survol, la flèche de droite tire la peau du bouton qui s'étire puis revient en
// ressort, la flèche s'envole et une nouvelle flèche entre à gauche du texte. À la sortie, c'est l'inverse.
export function ArrowButton({
  children,
  className,
  skinClassName = 'bg-neutral-950',
  pull = 10,
  onPointerEnter,
  onPointerLeave,
  ...props
}: ArrowButtonProps) {
  const root = useRef<HTMLButtonElement>(null)
  const skin = useRef<HTMLSpanElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const arrowStart = useRef<HTMLSpanElement>(null)
  const arrowEnd = useRef<HTMLSpanElement>(null)
  const state = useRef({ pull: { start: 0, end: 0 }, frame: 0, timer: 0, side: 'rest' as 'rest' | 'over' })

  const paint = () => {
    const button = root.current
    const element = skin.current
    if (!button || !element) return
    const shape = skinShape(state.current.pull, button.offsetHeight)
    element.style.left = `${-shape.left}px`
    element.style.right = `${-shape.right}px`
    element.style.transform = `scaleY(${shape.scaleY})`
    element.style.borderRadius = `${shape.tipStart}px ${shape.tipEnd}px ${shape.tipEnd}px ${shape.tipStart}px / ${button.offsetHeight / 2}px`
  }

  const tweenPull = (key: 'start' | 'end', to: number, duration: number, ease: (t: number) => number) => {
    cancelAnimationFrame(state.current.frame)
    const from = state.current.pull[key]
    const startedAt = performance.now()
    const step = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration)
      state.current.pull[key] = from + (to - from) * ease(progress)
      paint()
      if (progress < 1) state.current.frame = requestAnimationFrame(step)
    }
    state.current.frame = requestAnimationFrame(step)
  }

  const go = (side: 'rest' | 'over') => {
    if (side === state.current.side) return
    state.current.side = side
    const content = label.current?.parentElement
    const pulling = side === 'over' ? arrowEnd.current : arrowStart.current
    const entering = side === 'over' ? arrowStart.current : arrowEnd.current
    const button = root.current
    if (!content || !pulling || !entering || !label.current || !button) return
    const way = side === 'over' ? 1 : -1
    const gap = parseFloat(getComputedStyle(content).columnGap) || 0
    const shift = arrowEnd.current!.offsetWidth + gap

    if (prefersReducedMotion()) {
      label.current.style.transform = `translateX(${side === 'over' ? shift : 0}px)`
      arrowStart.current!.style.opacity = side === 'over' ? '1' : '0'
      arrowEnd.current!.style.opacity = side === 'over' ? '0' : '1'
      return
    }

    const key = side === 'over' ? 'end' : 'start'
    const edge =
      side === 'over'
        ? button.offsetWidth - content.offsetLeft - content.offsetWidth
        : content.offsetLeft
    const reach = edge + pull - pulling.offsetWidth / 2
    clearTimeout(state.current.timer)

    animateTo(pulling, { transform: `translateX(${way * reach}px)`, opacity: 1 }, { duration: hold, easing: easings.power2In })
    tweenPull(key, pull, hold, (t) => t * t)
    state.current.timer = window.setTimeout(() => {
      tweenPull(key, 0, spring, (t) => elasticOut(t, 1, 0.32))
      animateTo(pulling, { transform: `translateX(${way * (reach + pulling.offsetWidth + gap)}px)`, opacity: 0 }, { duration: fly, easing: easings.power1Out })
      animateTo(label.current!, { transform: `translateX(${side === 'over' ? shift : 0}px)` }, { duration: slide, easing: easings.power3Out })
      entering.getAnimations().forEach((animation) => animation.cancel())
      entering.style.transform = `translateX(${-way * shift}px)`
      entering.style.opacity = '0'
      animateTo(entering, { transform: 'translateX(0px)', opacity: 1 }, { duration: slide, easing: easings.power3Out })
    }, hold)
  }

  useEffect(() => {
    const current = state.current
    return () => {
      cancelAnimationFrame(current.frame)
      clearTimeout(current.timer)
    }
  }, [])

  return (
    <button
      ref={root}
      type="button"
      {...props}
      className={`relative isolate inline-flex h-11 cursor-pointer items-center rounded-full px-5 text-sm font-medium whitespace-nowrap text-white ${className ?? ''}`}
      onPointerEnter={(event) => {
        go('over')
        onPointerEnter?.(event)
      }}
      onPointerLeave={(event) => {
        go('rest')
        onPointerLeave?.(event)
      }}
    >
      <span ref={skin} aria-hidden="true" className={`absolute inset-y-0 right-0 left-0 -z-10 rounded-full ${skinClassName}`} />
      <span className="relative inline-flex items-center gap-2.5">
        <span ref={arrowStart} aria-hidden="true" className="absolute left-0 opacity-0">
          →
        </span>
        <span ref={label} className="inline-block">
          {children}
        </span>
        <span ref={arrowEnd} aria-hidden="true" className="inline-block">
          →
        </span>
      </span>
    </button>
  )
}
