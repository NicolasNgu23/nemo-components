import { useEffect, useRef, type CSSProperties } from 'react'

import { useInView } from '@/hooks/use-in-view'
import {
  aperturePath,
  apertureStroke,
  bloomDuration,
  bloomFrame,
  dotDiameter,
  nameClip,
  slideDistance,
  type BloomFrame,
} from '@/lib/bloom-timeline'

type BloomingLogoProps = {
  name: string
  // Largeur du symbole posé, toute longueur CSS. L’anneau de points en occupe le double.
  size?: string
  delay?: number
  isReplayed?: boolean
  className?: string
  nameClassName?: string
}

const finalFrame = bloomFrame(bloomDuration)
const hexagon = (width: number) =>
  Array.from({ length: 6 }, (_, corner) => {
    const angle = (corner * Math.PI) / 3
    const radius = width * 50
    return `${(radius * Math.sin(angle)).toFixed(2)},${(-radius * Math.cos(angle)).toFixed(2)}`
  }).join(' ')

// Six points s’allument en spirale et tournent en anneau, se referment en un hexagone qui éclot en symbole,
// puis le symbole glisse à gauche en découvrant le nom.
export function BloomingLogo({
  name,
  size = 'clamp(4rem, 11vw, 8.5rem)',
  delay = 400,
  isReplayed = false,
  className = 'text-[#f2f2f2]',
  nameClassName = 'font-semibold tracking-[-0.03em]',
}: BloomingLogoProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLSpanElement>(null)
  const dotsRef = useRef<SVGGElement>(null)
  const hexRef = useRef<SVGPolygonElement>(null)
  const apertureRef = useRef<SVGPathElement>(null)
  const isInView = useInView(rootRef, 0.4, isReplayed)

  useEffect(() => {
    const mark = markRef.current
    const label = nameRef.current
    const dots = dotsRef.current
    const hex = hexRef.current
    const aperture = apertureRef.current
    if (!mark || !label || !dots || !hex || !aperture) return

    const nameWidth = label.offsetWidth
    const gap = label.offsetLeft - mark.offsetLeft - mark.offsetWidth
    const distance = slideDistance(gap, nameWidth)

    const paint = (frame: BloomFrame) => {
      const offset = distance * (1 - frame.slide)
      mark.style.translate = `${offset}px 0`
      label.style.translate = `${-offset}px 0`
      label.style.clipPath = `inset(0 0 0 ${nameClip(frame.slide, gap, nameWidth)}px)`

      dots.style.display = frame.showDots ? '' : 'none'
      dots.querySelectorAll('circle').forEach((dot, index) => {
        const angle = ((frame.ringRotation - 60 * index) * Math.PI) / 180
        const radius = frame.ringRadius * 100
        dot.setAttribute('cx', (radius * Math.sin(angle)).toFixed(2))
        dot.setAttribute('cy', (-radius * Math.cos(angle)).toFixed(2))
        dot.setAttribute('r', ((dotDiameter * 50 * frame.dotScales[index]!) || 0).toFixed(2))
      })
      hex.setAttribute('points', hexagon(frame.hexWidth))
      aperture.style.display = frame.markScale > 0 ? '' : 'none'
      aperture.setAttribute('d', aperturePath(frame.apertureOpening))
      aperture.setAttribute('transform', `rotate(${frame.markRotation}) scale(${frame.markScale})`)
    }

    if (!isInView) {
      paint(bloomFrame(-1))
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paint(finalFrame)
      return
    }

    const start = performance.now() + delay
    let request = 0
    const tick = (now: number) => {
      const time = now - start
      paint(bloomFrame(time))
      if (time < bloomDuration) request = requestAnimationFrame(tick)
    }
    request = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(request)
  }, [isInView, delay])

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={name}
      className={`flex items-center justify-center ${className}`}
      style={{ '--mark': size } as CSSProperties}
    >
      <div ref={markRef} className="relative size-(--mark) shrink-0">
        <svg viewBox="-50 -50 100 100" overflow="visible" className="size-full" aria-hidden="true">
          <g ref={dotsRef} fill="currentColor" style={{ display: 'none' }}>
            {Array.from({ length: 6 }, (_, index) => (
              <circle key={index} r="0" />
            ))}
          </g>
          <polygon ref={hexRef} points={hexagon(0)} fill="currentColor" strokeLinejoin="round" />
          <path
            ref={apertureRef}
            d={aperturePath(finalFrame.apertureOpening)}
            fill="none"
            stroke="currentColor"
            strokeWidth={apertureStroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ display: 'none' }}
          />
        </svg>
      </div>
      <span
        ref={nameRef}
        aria-hidden="true"
        className={`ml-[calc(var(--mark)*0.1)] text-[calc(var(--mark)*0.66)] leading-none whitespace-nowrap [clip-path:inset(0_0_0_100%)] ${nameClassName}`}
      >
        {name}
      </span>
    </div>
  )
}
