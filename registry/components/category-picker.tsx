import { useEffect, useRef } from 'react'

import { prefersReducedMotion } from '@/lib/animate-to'
import { itemOpacity, letterShift } from '@/lib/category-picker'
import { springStep } from '@/lib/letter-reveal'

type CategoryPickerProps = {
  items: string[]
  value: number
  onChange: (index: number) => void
  className?: string
}

// Une liste de grands mots. Une flèche glisse jusqu'à celui qu'on choisit, ses lettres s'écartent en vague
// pour lui faire de la place, et les autres s'effacent selon leur distance. Le tout suit un ressort.
export function CategoryPicker({ items, value, onChange, className }: CategoryPickerProps) {
  const list = useRef<HTMLUListElement>(null)
  const arrow = useRef<HTMLSpanElement>(null)
  const place = useRef({ x: value, v: 0 })

  useEffect(() => {
    const element = list.current
    if (!element) return
    const rows = Array.from(element.querySelectorAll<HTMLElement>('[data-row]'))
    const paint = () => {
      const at = place.current.x
      const room = arrow.current?.offsetWidth ?? 0
      rows.forEach((row, index) => {
        const distance = Math.abs(index - at)
        row.style.opacity = itemOpacity(distance).toFixed(3)
        const letters = Array.from(row.querySelectorAll<HTMLElement>('[data-letter]'))
        letters.forEach((letter, letterIndex) => {
          const shift = letterShift(distance, letterIndex, letters.length, room)
          letter.style.transform = shift ? `translateX(${shift.toFixed(2)}px)` : ''
        })
      })
      const base = Math.max(0, Math.min(rows.length - 1, Math.floor(at)))
      const next = Math.min(rows.length - 1, base + 1)
      const top = (rows[base]?.offsetTop ?? 0) + ((rows[next]?.offsetTop ?? 0) - (rows[base]?.offsetTop ?? 0)) * (at - base)
      if (arrow.current) arrow.current.style.transform = `translateY(${top}px)`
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
  }, [value, items.length])

  return (
    <div className={`relative ${className ?? ''}`}>
      <span ref={arrow} aria-hidden="true" className="absolute top-0 left-0 leading-[inherit]">
        →
      </span>
      <ul ref={list} className="relative">
        {items.map((item, index) => (
          <li key={item} data-row>
            <button
              type="button"
              aria-current={index === value || undefined}
              onClick={() => onChange(index)}
              className="cursor-pointer text-left whitespace-nowrap"
            >
              <span className="sr-only">{item}</span>
              <span aria-hidden="true">
                {Array.from(item).map((letter, letterIndex) => (
                  <span key={letterIndex} data-letter className="inline-block whitespace-pre">
                    {letter}
                  </span>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
