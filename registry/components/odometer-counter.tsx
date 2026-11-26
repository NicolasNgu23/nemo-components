import { useCallback, useEffect, useRef } from 'react'

import { useInView } from '@/hooks/use-in-view'
import { columnBlur, digitOffset, easeOutExpo, rollPosition } from '@/lib/odometer'

type OdometerCounterProps = {
  value: number
  from?: number
  duration?: number
  separator?: string
  prefix?: string
  suffix?: string
  motionBlur?: boolean
  maxBlur?: number
  isReplayed?: boolean
  className?: string
}

type Slot = { kind: 'digit'; place: number } | { kind: 'separator' }

function slotsFor(digitCount: number, separator: string) {
  const slots: Slot[] = []
  for (let place = digitCount - 1; place >= 0; place--) {
    slots.push({ kind: 'digit', place })
    if (separator && place > 0 && place % 3 === 0) slots.push({ kind: 'separator' })
  }
  return slots
}

// Un nombre qui monte jusqu'à sa valeur sur des rouleaux de chiffres. Chaque colonne se floute selon sa
// vitesse, les unités beaucoup, les milliers à peine.
export function OdometerCounter({
  value,
  from = 0,
  duration = 2600,
  separator = ',',
  prefix = '',
  suffix = '',
  motionBlur = true,
  maxBlur = 5,
  isReplayed = false,
  className,
}: OdometerCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const columns = useRef(new Map<number, HTMLSpanElement>())
  const isInView = useInView(ref, 0.3, isReplayed)
  const target = Math.round(Math.abs(value))
  const slots = slotsFor(String(target).length, separator)

  const paint = useCallback(
    (current: number, velocity: number) => {
      columns.current.forEach((column, place) => {
        const position = rollPosition(current, place)
        const rows = column.querySelectorAll<HTMLElement>('[data-digit]')
        rows.forEach((row, digit) => {
          row.style.transform = `translateY(${digitOffset(digit, position) * 100}%)`
        })
        const blur = motionBlur ? columnBlur(velocity, place, maxBlur) : 0
        column.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : ''
      })
    },
    [motionBlur, maxBlur],
  )

  useEffect(() => {
    if (!isInView) {
      paint(from, 0)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paint(target, 0)
      return
    }

    let frame = 0
    let start: number | undefined
    let previousTime = 0
    let previousValue = from
    const tick = (now: number) => {
      start ??= now
      const progress = Math.min(1, (now - start) / duration)
      const current = from + (target - from) * easeOutExpo(progress)
      const elapsed = Math.max(1, now - previousTime) / 1000
      paint(current, previousTime ? (current - previousValue) / elapsed : 0)
      previousTime = now
      previousValue = current
      if (progress < 1) frame = requestAnimationFrame(tick)
      else paint(target, 0)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isInView, from, target, duration, paint])

  return (
    <span
      ref={ref}
      role="img"
      aria-label={`${prefix}${target.toLocaleString('en-US').replaceAll(',', separator)}${suffix}`}
      className={`inline-flex leading-none tabular-nums ${className ?? ''}`}
    >
      {prefix && <span aria-hidden>{prefix}</span>}
      {slots.map((slot, index) =>
        slot.kind === 'separator' ? (
          <span key={index} aria-hidden>
            {separator}
          </span>
        ) : (
          <span
            key={index}
            aria-hidden
            ref={(node) => {
              if (node) columns.current.set(slot.place, node)
              else columns.current.delete(slot.place)
            }}
            className="relative inline-block overflow-hidden will-change-[filter]"
          >
            <span className="invisible">0</span>
            {Array.from({ length: 10 }, (_, digit) => (
              <span
                key={digit}
                data-digit
                className="absolute inset-0 text-center will-change-transform"
                style={{ transform: `translateY(${digitOffset(digit, 0) * 100}%)` }}
              >
                {digit}
              </span>
            ))}
          </span>
        ),
      )}
      {suffix && <span aria-hidden>{suffix}</span>}
    </span>
  )
}
