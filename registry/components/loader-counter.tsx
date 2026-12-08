import { useEffect, useRef, useState, type ReactNode } from 'react'

import { animateTo, prefersReducedMotion } from '@/lib/animate-to'
import { countStep } from '@/lib/loader-counter'
import { easings } from '@/lib/motion-eases'

type LoaderCounterProps = {
  /** Avancement réel du chargement, de 0 à 1. */
  progress: number
  onDone?: () => void
  /** Ce qui s'affiche au-dessus du pourcentage, un logo par exemple. */
  children?: ReactNode
  className?: string
}

// Un écran de chargement dont le pourcentage rattrape le vrai chargement en douceur. Chaque chiffre qui
// change roule vers le haut en s'étirant pendant que le suivant arrive d'en dessous. À 100, l'écran
// s'efface.
export function LoaderCounter({ progress, onDone, children, className }: LoaderCounterProps) {
  const [display, setDisplay] = useState({ now: 0, before: 0 })
  const [isGone, setIsGone] = useState(false)
  const target = useRef(progress)
  const digits = useRef<HTMLSpanElement>(null)
  const count = display.now

  useEffect(() => {
    target.current = progress
  }, [progress])

  useEffect(() => {
    let current = 0
    let last = performance.now()
    let frame = 0
    const tick = (now: number) => {
      current = prefersReducedMotion() ? target.current : countStep(current, target.current, Math.min(0.1, (now - last) / 1000))
      last = now
      const next = Math.floor(current * 100)
      setDisplay((shown) => (shown.now === next ? shown : { now: next, before: shown.now }))
      if (current < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const text = String(display.now)
    const before = String(display.before).padStart(text.length, ' ')
    const columns = Array.from(digits.current?.children ?? [])
    if (prefersReducedMotion()) return
    let changed = 0
    columns.forEach((column, index) => {
      if (before[index] === text[index]) return
      const [leaving, coming] = Array.from(column.children)
      if (!leaving || !coming || coming.getAnimations().some((animation) => animation.playState === 'running')) return
      const delay = changed++ * 25
      leaving.animate(
        [{ transform: 'translateY(0) scaleY(1)' }, { transform: 'translateY(-135%) scaleY(1.3)' }],
        { duration: 450, delay, easing: easings.power3Out, fill: 'backwards' },
      )
      coming.animate(
        [{ transform: 'translateY(135%) scaleY(1.3)' }, { transform: 'translateY(0) scaleY(1)' }],
        { duration: 450, delay, easing: easings.power3Out, fill: 'backwards' },
      )
    })
  }, [display])

  useEffect(() => {
    if (count < 100 || !digits.current) return
    const screen = digits.current.closest('[data-loader]')
    if (!screen) return
    const fade = animateTo(screen, { opacity: 0 }, { duration: 300, delay: 200, easing: 'linear' })
    fade.finished.then(() => {
      setIsGone(true)
      onDone?.()
    }).catch(() => {})
  }, [count, onDone])

  if (isGone) return null
  const text = String(count)
  const before = String(display.before)

  return (
    <div
      data-loader
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={count}
      className={`fixed inset-0 z-[200] grid place-items-center bg-white ${className ?? ''}`}
    >
      <div className="flex flex-col items-center gap-8">
        {children}
        <span ref={digits} className="flex text-sm font-medium tabular-nums [clip-path:inset(-0.15em_-0.15em_-0.2em)]">
          {Array.from(text).map((digit, index) => (
            <span key={`${text.length}-${index}`} className="relative inline-block">
              <span aria-hidden="true" className="absolute inset-0 origin-[50%_100%] translate-y-[-135%]">
                {before.padStart(text.length, ' ')[index]}
              </span>
              <span className="inline-block origin-[50%_0%]">{digit}</span>
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}
