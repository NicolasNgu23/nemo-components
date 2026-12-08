import { useEffect, useRef, type ReactNode } from 'react'

import { prefersReducedMotion } from '@/lib/animate-to'
import { itemOpacity } from '@/lib/category-picker'
import { springStep } from '@/lib/letter-reveal'

type StepScrollerProps = {
  steps: { title: string; text: string; extra?: ReactNode }[]
  value: number
  onChange: (index: number) => void
  className?: string
}

// Une liste d'étapes numérotées qui défile dans une fenêtre étroite pour garder l'étape choisie au centre.
// Les autres pâlissent selon leur distance et une règle graduée à gauche suit la position.
export function StepScroller({ steps, value, onChange, className }: StepScrollerProps) {
  const view = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const thumb = useRef<HTMLSpanElement>(null)
  const place = useRef({ x: value, v: 0 })

  useEffect(() => {
    const frameElement = view.current
    const listElement = list.current
    if (!frameElement || !listElement) return
    const items = Array.from(listElement.children) as HTMLElement[]
    const paint = () => {
      const at = place.current.x
      const base = Math.max(0, Math.min(items.length - 1, Math.floor(at)))
      const next = Math.min(items.length - 1, base + 1)
      const middle = (item: HTMLElement | undefined) => (item ? item.offsetTop + item.offsetHeight / 2 : 0)
      const center = middle(items[base]) + (middle(items[next]) - middle(items[base])) * (at - base)
      listElement.style.transform = `translateY(${(frameElement.clientHeight / 2 - center).toFixed(2)}px)`
      items.forEach((item, index) => {
        item.style.opacity = Math.max(0.15, itemOpacity(Math.abs(index - at) * 1.6)).toFixed(3)
      })
      if (thumb.current) {
        const travel = frameElement.clientHeight - thumb.current.offsetHeight
        thumb.current.style.transform = `translateY(${((at / Math.max(1, items.length - 1)) * travel).toFixed(2)}px)`
      }
    }
    if (prefersReducedMotion()) {
      place.current = { x: value, v: 0 }
      paint()
      return
    }
    let last = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const seconds = Math.min(0.1, (now - last) / 1000)
      last = now
      place.current = springStep(place.current, value, seconds, 9)
      const isSettled = Math.abs(place.current.x - value) < 1e-4 && Math.abs(place.current.v) < 1e-3
      if (isSettled) place.current = { x: value, v: 0 }
      paint()
      if (!isSettled) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, steps.length])

  return (
    <div className={`relative flex h-80 gap-5 ${className ?? ''}`}>
      <div aria-hidden="true" className="relative w-2.5 flex-none bg-[repeating-linear-gradient(to_bottom,#d4d4d8_0_1px,transparent_1px_11px)]">
        <span ref={thumb} className="absolute top-0 left-0 h-20 w-full bg-[repeating-linear-gradient(to_bottom,#3f3f46_0_1px,transparent_1px_11px)]" />
      </div>
      <div ref={view} className="relative flex-1 overflow-hidden [mask-image:linear-gradient(transparent,black_20%,black_80%,transparent)]">
        <ol ref={list} className="flex flex-col gap-6">
          {steps.map((step, index) => (
            <li key={step.title} aria-current={index === value || undefined}>
              <button type="button" onClick={() => onChange(index)} className="flex cursor-pointer flex-col items-start gap-2 text-left">
                <span className="rounded-full border border-neutral-300 px-2 py-0.5 text-xs font-medium">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-xl font-medium">{step.title}</span>
                <span className="max-w-60 text-sm text-neutral-500">{step.text}</span>
              </button>
              {step.extra}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
