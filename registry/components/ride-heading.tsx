import { useEffect, useRef } from 'react'

import { prefersReducedMotion } from '@/lib/animate-to'
import { riseStyle, springEase, springStep } from '@/lib/letter-reveal'
import { letterWindow, rideOffset } from '@/lib/ride-heading'
import { scrollParent, scrollViewport } from '@/lib/scroll-container'

type RideHeadingProps = {
  text: string
  /** Hauteur de défilement pendant laquelle le titre traverse l'écran. */
  height?: string
  className?: string
}

const ease = springEase(0.5, 0.85)

// Un titre sur une seule ligne, bien plus large que l'écran, qui le traverse de droite à gauche pendant
// qu'on scrolle. Chaque lettre monte à sa place au moment où elle entre dans le champ.
export function RideHeading({ text, height = '300vh', className }: RideHeadingProps) {
  const section = useRef<HTMLElement>(null)
  const line = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const root = section.current
    const heading = line.current
    if (!root || !heading) return
    const letters = Array.from(heading.querySelectorAll<HTMLElement>('[data-letter]'))
    const reduced = prefersReducedMotion()
    let state = { x: 0, v: 0 }
    let last = performance.now()
    let frame = 0
    const parent = scrollParent(root)

    const tick = (now: number) => {
      const seconds = Math.min(0.1, (now - last) / 1000)
      last = now
      const rect = root.getBoundingClientRect()
      const { top, height: view } = scrollViewport(parent)
      const target = Math.min(1, Math.max(0, -(rect.top - top) / Math.max(1, rect.height - view)))
      state = reduced ? { x: target, v: 0 } : springStep(state, target, seconds, 7)
      const progress = state.x
      const viewport = heading.parentElement?.clientWidth ?? window.innerWidth
      const width = heading.offsetWidth
      heading.style.transform = `translateX(${rideOffset(progress, viewport, width).toFixed(2)}px)`
      for (const letter of letters) {
        const [start, end] = letterWindow(letter.offsetLeft + letter.offsetWidth / 2, viewport, width)
        const local = reduced ? 1 : Math.min(1, Math.max(0, (progress - start) / (end - start)))
        const style = riseStyle(local, ease(local))
        letter.style.transform = `translateY(${style.y}%) scaleY(${style.scaleY})`
        letter.style.opacity = String(Math.max(0.001, style.opacity))
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [text])

  return (
    <section ref={section} className="relative" style={{ height }}>
      <div className="sticky top-0 flex h-[var(--scroll-view,100dvh)] items-center justify-center overflow-hidden">
        <h2 ref={line} aria-label={text} className={`whitespace-nowrap will-change-transform ${className ?? ''}`}>
          {Array.from(text).map((letter, index) => (
            <span key={index} aria-hidden="true" data-letter className="inline-block whitespace-pre opacity-0" style={{ transformOrigin: '50% 0%' }}>
              {letter}
            </span>
          ))}
        </h2>
      </div>
    </section>
  )
}
