import { useCallback, useEffect, useLayoutEffect, useRef, type KeyboardEvent } from 'react'

import { prefersReducedMotion } from '@/lib/animate-to'
import { edgeAt, edgeTimings } from '@/lib/pill-switch'
import { power3Out } from '@/lib/motion-eases'

type PillSwitchProps = {
  options: { label: string; badge?: string }[]
  value: number
  onChange: (index: number) => void
  label: string
  /** Place de la pastille entre deux options (1,5 = à mi-chemin entre la 2e et la 3e), pour la piloter au défilement. */
  position?: number
  className?: string
}

// Un sélecteur dont la pastille sombre glisse sous l'option choisie en s'étirant. Le texte passe en blanc
// pile sous la pastille, parce qu'une copie claire des options est découpée à sa forme.
export function PillSwitch({ options, value, onChange, label, position, className }: PillSwitchProps) {
  const root = useRef<HTMLDivElement>(null)
  const pill = useRef<HTMLSpanElement>(null)
  const light = useRef<HTMLDivElement>(null)
  const edges = useRef({ left: value, right: value })
  const frames = useRef<number[]>([])

  const paint = useCallback(() => {
    const element = root.current
    if (!element || !pill.current || !light.current) return
    const items = Array.from(element.querySelectorAll<HTMLElement>('[data-option]'))
    const boxes = items.map((item) => ({ left: item.offsetLeft, right: item.offsetLeft + item.offsetWidth }))
    const first = items[0]
    if (!first) return
    const left = edgeAt(boxes, edges.current.left, 'left')
    const right = edgeAt(boxes, edges.current.right, 'right')
    pill.current.style.left = `${left}px`
    pill.current.style.width = `${right - left}px`
    const bottom = element.offsetHeight - first.offsetTop - first.offsetHeight
    light.current.style.clipPath = `inset(${first.offsetTop}px ${element.offsetWidth - right}px ${bottom}px ${left}px round 999px)`
  }, [])

  useLayoutEffect(() => {
    paint()
    const observer = new ResizeObserver(paint)
    if (root.current) observer.observe(root.current)
    return () => observer.disconnect()
  }, [paint])

  useLayoutEffect(() => {
    if (position === undefined) return
    frames.current.forEach(cancelAnimationFrame)
    edges.current = { left: position, right: position }
    paint()
  }, [position, paint])

  useEffect(() => {
    if (position !== undefined) return
    frames.current.forEach(cancelAnimationFrame)
    const from = { ...edges.current }
    if (prefersReducedMotion()) {
      edges.current = { left: value, right: value }
      paint()
      return
    }
    const timings = edgeTimings((from.left + from.right) / 2, value)
    const startedAt = performance.now()
    const step = (now: number) => {
      let isDone = true
      for (const side of ['left', 'right'] as const) {
        const { delay, duration } = timings[side]
        const progress = Math.min(1, Math.max(0, (now - startedAt - delay) / duration))
        if (progress < 1) isDone = false
        edges.current[side] = from[side] + (value - from[side]) * power3Out(progress)
      }
      paint()
      if (!isDone) frames.current = [requestAnimationFrame(step)]
    }
    frames.current = [requestAnimationFrame(step)]
    return () => frames.current.forEach(cancelAnimationFrame)
  }, [value, position, paint])

  const onKeyDown = (event: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    const step = keys[event.key]
    if (step === undefined) return
    event.preventDefault()
    const next = (value + step + options.length) % options.length
    onChange(next)
    root.current?.querySelectorAll<HTMLElement>('[data-option]')[next]?.focus()
  }

  const optionClass = 'relative flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap'

  return (
    <div
      ref={root}
      role="radiogroup"
      aria-label={label}
      className={`relative inline-flex rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.06),0_4px_16px_rgb(0_0_0/0.06)] ${className ?? ''}`}
    >
      <span ref={pill} aria-hidden="true" className="absolute top-1 bottom-1 rounded-full bg-neutral-950" />
      <div className="flex gap-0.5 p-1">
        {options.map((option, index) => (
          <button
            key={option.label}
            type="button"
            role="radio"
            data-option
            aria-checked={index === value}
            tabIndex={index === value ? 0 : -1}
            onClick={() => onChange(index)}
            onKeyDown={onKeyDown}
            className={`${optionClass} cursor-pointer text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950`}
          >
            <span className="opacity-55">{option.label}</span>
            {option.badge && (
              <span className="rounded-full bg-neutral-950 px-2 py-0.5 text-white">{option.badge}</span>
            )}
          </button>
        ))}
      </div>
      <div ref={light} aria-hidden="true" className="pointer-events-none absolute inset-0 flex gap-0.5 p-1">
        {options.map((option) => (
          <span key={option.label} className={`${optionClass} text-white`}>
            <span>{option.label}</span>
            {option.badge && <span className="rounded-full bg-white px-2 py-0.5 text-neutral-950">{option.badge}</span>}
          </span>
        ))}
      </div>
    </div>
  )
}
