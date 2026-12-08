import { useEffect, useLayoutEffect, useRef, useState } from 'react'

import { useInView } from '@/hooks/use-in-view'
import { groupLines, lineDelay } from '@/lib/reveal-lines'

type RevealLinesProps = {
  text: string
  as?: 'p' | 'span' | 'div'
  className?: string
  isReplayed?: boolean
}

// Un paragraphe qui sort de sous chacune de ses lignes, l'une juste après l'autre. Les lignes sont
// recalculées quand la largeur change, pour suivre la mise en page réelle.
export function RevealLines({ text, as: Tag = 'p', className, isReplayed = false }: RevealLinesProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const isInView = useInView(ref, 0.3, isReplayed)
  const words = text.split(' ')
  const [lines, setLines] = useState<number[][] | null>(null)
  // Les lignes doivent être peintes une fois en bas avant de pouvoir monter, sinon la transition est sautée
  // quand l'élément est déjà à l'écran au montage (un rejeu par exemple).
  const [armedFor, setArmedFor] = useState<number[][] | null>(null)
  const isShown = isInView && lines !== null && armedFor === lines

  useEffect(() => {
    if (!lines) return
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setArmedFor(lines))
    })
    return () => cancelAnimationFrame(frame)
  }, [lines])

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const measure = () => {
      const probes = Array.from(element.querySelectorAll<HTMLElement>('[data-probe]'))
      if (!probes.length) return
      setLines(groupLines(probes.map((probe) => probe.offsetTop)))
    }
    let width = element.offsetWidth
    const observer = new ResizeObserver(() => {
      if (element.offsetWidth === width) return
      width = element.offsetWidth
      setLines(null)
    })
    measure()
    observer.observe(element)
    return () => observer.disconnect()
  }, [text])

  useLayoutEffect(() => {
    if (lines !== null || !ref.current) return
    const probes = Array.from(ref.current.querySelectorAll<HTMLElement>('[data-probe]'))
    if (probes.length) setLines(groupLines(probes.map((probe) => probe.offsetTop)))
  }, [lines])

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {lines === null
        ? words.map((word, index) => (
            <span key={index} data-probe>
              {word}
              {index < words.length - 1 && ' '}
            </span>
          ))
        : lines.map((line, lineIndex) => (
            <span key={lineIndex} aria-hidden="true" className="block [clip-path:inset(0_-0.15em_-0.2em)]">
              <span
                className={`block transition-[translate] duration-[800ms] ease-[cubic-bezier(0.215,0.61,0.355,1)] motion-reduce:translate-y-0 motion-reduce:transition-none ${
                  isShown ? 'translate-y-0' : 'translate-y-[120%]'
                }`}
                style={{ transitionDelay: `${lineDelay(lineIndex)}ms` }}
              >
                {line.map((index) => words[index]).join(' ')}
              </span>
            </span>
          ))}
    </Tag>
  )
}
