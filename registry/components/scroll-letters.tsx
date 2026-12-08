import { useEffect, useMemo, useRef } from 'react'

import { prefersReducedMotion } from '@/lib/animate-to'
import { letterTimeline, riseStyle, scatterStyle, springEase, springStep } from '@/lib/letter-reveal'
import { scrollParent, scrollViewport } from '@/lib/scroll-container'

type ScrollLettersProps = {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  /** rise : les lettres montent l'une après l'autre. scatter : elles apparaissent dans le désordre. */
  variant?: 'rise' | 'scatter'
  /** scroll : l'animation suit le défilement. view : elle se joue seule à l'arrivée à l'écran. */
  trigger?: 'scroll' | 'view'
  /** Part de la hauteur d'écran à parcourir pour tout révéler, en mode scroll. */
  distance?: number
  className?: string
}

const ease = springEase(0.5, 0.85)

// Un titre révélé lettre par lettre. Chaque lettre monte de sous sa ligne en s'écrasant puis rebondit
// légèrement en place, ou grandit dans un ordre tiré au hasard. En mode scroll, l'animation est accrochée
// au défilement avec un ressort qui lui donne un léger retard, comme si elle rattrapait la page.
export function ScrollLetters({
  text,
  as: Tag = 'h2',
  variant = 'rise',
  trigger = 'scroll',
  distance = 0.6,
  className,
}: ScrollLettersProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const lines = useMemo(() => text.split('\n').map((line) => line.split(' ')), [text])
  const count = useMemo(() => text.replace(/\s/g, '').length, [text])

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const letters = Array.from(element.querySelectorAll<HTMLElement>('[data-letter]'))
    const timeline = letterTimeline(letters.length, variant)

    const paint = (seconds: number) => {
      letters.forEach((letter, index) => {
        const slot = timeline.letters[index]!
        const progress = Math.min(1, Math.max(0, (seconds - slot.start) / slot.duration))
        const eased = ease(progress)
        if (variant === 'rise') {
          const style = riseStyle(progress, eased)
          letter.style.transform = `translateY(${style.y}%) scaleY(${style.scaleY})`
          letter.style.opacity = String(Math.max(0.001, style.opacity))
        } else {
          const style = scatterStyle(progress, eased)
          letter.style.transform = `scale(${style.scale})`
          letter.style.opacity = String(Math.max(0.001, style.opacity))
        }
      })
    }

    if (prefersReducedMotion()) {
      paint(timeline.length + 2)
      return
    }

    const total = timeline.letters.reduce((end, slot) => Math.max(end, slot.start + slot.duration), 0)
    let frame = 0
    let last = performance.now()

    if (trigger === 'view') {
      paint(0)
      let startedAt = 0
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        startedAt = performance.now()
        const tick = (now: number) => {
          const seconds = (now - startedAt) / 1000
          paint(seconds)
          if (seconds < total) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      }, { threshold: 0.3 })
      observer.observe(element)
      return () => {
        observer.disconnect()
        cancelAnimationFrame(frame)
      }
    }

    const parent = scrollParent(element)
    let state = { x: 0, v: 0 }
    const tick = (now: number) => {
      const seconds = Math.min(0.1, (now - last) / 1000)
      last = now
      const viewport = scrollViewport(parent)
      const top = element.getBoundingClientRect().top - viewport.top
      const target = Math.min(1, Math.max(0, (viewport.height - top) / (viewport.height * distance)))
      state = springStep(state, target, seconds, 3)
      if (Math.abs(state.x - target) < 1e-5 && Math.abs(state.v) < 1e-4) state = { x: target, v: 0 }
      paint(Math.min(state.x, 1) * total)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [variant, trigger, distance, count])

  let letterIndex = 0
  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\n/g, ' ')}>
      {lines.map((words, lineIndex) => (
        <span key={lineIndex} aria-hidden="true" className="block">
          {words.map((word, wordIndex) => (
            <span key={wordIndex}>
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((letter) => (
                  <span
                    key={letterIndex++}
                    data-letter
                    className="inline-block opacity-0"
                    style={{ transformOrigin: variant === 'rise' ? '50% 0%' : '50% 50%' }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
              {wordIndex < words.length - 1 && ' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
