import { useRef, useState, type PointerEvent } from 'react'
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'

import { arcDegrees, cardOffset, snapPosition, stripAngles } from '@/lib/carousel-ring'

export type CurvedCarouselItem = {
  title: string
  description: string
  badge?: string
  tag?: string
  href?: string
  cta?: string
  image: string
  thumbnail?: string
  tone: string
}

type CurvedCarouselProps = {
  items: readonly CurvedCarouselItem[]
  label?: string
  className?: string
}

const stepDeg = 40
// La carte active avance vers la caméra pour passer devant ses voisines, qui restent sur le cylindre.
const activeLiftCqw = 6
const settle = 'duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
const radiusCqw = 70
const cardWidthCqw = 66
const cardHeightCqw = cardWidthCqw / 1.6
const strips = 20
const stripWidthCqw = cardWidthCqw / strips
// Mesuré sur l'original : la barre de la vignette se remplit 5 s, après la seconde que prend la rotation.
const autoplayDelayMs = 1000
const autoplayFillMs = 5000

type Drag = { x: number; start: number; lastX: number; lastT: number; velocity: number }

// Les cartes épousent l'intérieur d'un cylindre, la caméra au centre : chaque visuel est découpé en
// bandes verticales posées une à une sur le cercle, ce qui le bombe sans WebGL. Le carrousel avance
// seul toutes les 6 s, et s'arrête pendant un glisser ou quand le clavier est dedans.
export function CurvedCarousel({
  items,
  label = 'Projets à la une',
  className,
}: CurvedCarouselProps) {
  const count = items.length
  const [position, setPosition] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [hasFocusInside, setHasFocusInside] = useState(false)
  const drag = useRef<Drag | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  const active = ((Math.round(position) % count) + count) % count
  const current = items[active]!

  const goTo = (index: number) =>
    setPosition((p) => Math.round(p) + cardOffset(index, Math.round(p), count))
  const step = (direction: 1 | -1) => setPosition((p) => Math.round(p) + direction)

  const cardsPerPixel = () => 2 / (stage.current?.clientWidth ?? 1000)

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      x: event.clientX,
      start: Math.round(position),
      lastX: event.clientX,
      lastT: event.timeStamp,
      velocity: 0,
    }
    setIsDragging(true)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    const dt = Math.max(event.timeStamp - d.lastT, 1)
    d.velocity = ((d.lastX - event.clientX) * cardsPerPixel() * 1000) / dt
    d.lastX = event.clientX
    d.lastT = event.timeStamp
    setPosition(d.start + (d.x - event.clientX) * cardsPerPixel())
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    drag.current = null
    setIsDragging(false)
    setPosition(snapPosition(d.start, (d.x - event.clientX) * cardsPerPixel(), d.velocity))
  }

  const isPaused = isDragging || hasFocusInside
  const progressStyle = {
    animation: `curved-carousel-progress ${autoplayFillMs}ms linear ${autoplayDelayMs}ms both`,
    animationPlayState: isPaused ? 'paused' : 'running',
  }

  return (
    <section
      aria-roledescription="carrousel"
      aria-label={label}
      className="relative isolate h-[clamp(34rem,62.5vw,56rem)] overflow-hidden text-white transition-colors duration-700"
      style={{ backgroundColor: current.tone }}
      onFocus={() => setHasFocusInside(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocusInside(false)
      }}
    >
      <style href="curved-carousel" precedence="default">
        {
          '@keyframes curved-carousel-in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}@keyframes curved-carousel-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}'
        }
      </style>
      <div
        className={`absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_100%,rgb(255_255_255/0.18),transparent_60%)] ${className ?? ''}`}
      />
      <div
        ref={stage}
        className={`absolute inset-0 touch-pan-y select-none [container-type:size] [perspective:70cqw] ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateZ(-3deg)_translateZ(62cqw)]">
          {items.map((item, index) => {
            const offset = cardOffset(index, position, count)
            const radius = radiusCqw - Math.max(0, 1 - Math.abs(offset)) * activeLiftCqw
            const angles = stripAngles(offset * stepDeg, arcDegrees(cardWidthCqw, radius), strips)
            return angles.map((angle, strip) => (
              <div
                key={`${item.title}-${strip}`}
                aria-hidden="true"
                className={`absolute top-[14%] left-[calc(50%-1.68cqw)] h-[41.25cqw] w-[3.36cqw] [backface-visibility:hidden] motion-reduce:transition-none ${
                  isDragging
                    ? 'transition-[opacity] duration-300'
                    : `transition-[transform,opacity] ${settle}`
                }`}
                style={{
                  transform: `rotateY(${-angle}deg) translateZ(${-radius}cqw)`,
                  opacity: Math.abs(offset) <= 1.5 ? 1 : 0,
                  backgroundImage: `url("${item.image}")`,
                  backgroundSize: `${cardWidthCqw}cqw ${cardHeightCqw}cqw`,
                  backgroundPosition: `${-strip * stripWidthCqw}cqw 0`,
                }}
              />
            ))
          })}
        </div>
      </div>

      <span
        key={`timer-${position}`}
        aria-hidden="true"
        className="pointer-events-none absolute size-0 opacity-0 motion-reduce:hidden"
        style={progressStyle}
        onAnimationEnd={() => step(1)}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-8 px-[clamp(1.5rem,10vw,9.5rem)] pb-[clamp(2rem,4vw,3.5rem)] max-md:pb-24">
        <div
          key={active}
          aria-live="polite"
          className="pointer-events-auto max-w-[min(30rem,80%)] animate-[curved-carousel-in_600ms_cubic-bezier(0.16,1,0.3,1)] motion-reduce:animate-none"
        >
          {(current.badge || current.tag) && (
            <p className="flex items-center gap-3 text-sm">
              {current.badge && (
                <span className="font-bold whitespace-nowrap uppercase">{current.badge}</span>
              )}
              {current.tag && (
                <span className="rounded-[4px] bg-white/20 px-2 py-1 text-[11px] tracking-[0.12em] uppercase">
                  {current.tag}
                </span>
              )}
            </p>
          )}
          <h2 className="mt-3 text-[clamp(2.75rem,7.5vw,7.5rem)] leading-[0.9] font-bold tracking-[-0.03em] uppercase">
            {current.title}
          </h2>
          <p className="mt-4 text-[13px] leading-[1.35] uppercase">{current.description}</p>
          {current.href && (
            <a
              href={current.href}
              className="mt-6 inline-flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-white px-8 md:px-14 text-[13px] tracking-[0.1em] text-black uppercase transition-transform duration-150 active:scale-[0.97]"
            >
              {current.cta ?? 'Découvrir'}
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </a>
          )}
        </div>
        <div className="pointer-events-auto flex flex-col items-end gap-4 max-md:hidden">
          <div className="flex gap-3">
            {items.map((item, index) => (
              <button
                key={item.title}
                type="button"
                aria-label={`Voir ${item.title}`}
                aria-current={index === active}
                onClick={() => goTo(index)}
                className={`relative size-12 cursor-pointer overflow-hidden rounded-[8px] border-2 bg-cover bg-center transition-[border-color,opacity] duration-300 ${
                  index === active
                    ? 'border-white'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
                style={{ backgroundImage: `url("${item.thumbnail ?? item.image}")` }}
              >
                {index === active && (
                  <span
                    key={position}
                    aria-hidden="true"
                    className="absolute bottom-1.5 left-1.5 h-[2px] w-[calc(100%-0.75rem)] origin-left bg-white motion-reduce:hidden"
                    style={progressStyle}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute right-[clamp(1rem,2.5vw,2.25rem)] max-md:bottom-8 max-md:flex-row-reverse md:top-1/2 flex md:-translate-y-1/2 flex-col gap-4">
        {(
          [
            ['Projet suivant', 1, ChevronRightIcon],
            ['Projet précédent', -1, ChevronLeftIcon],
          ] as const
        ).map(([name, direction, Icon]) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            onClick={() => step(direction)}
            className="grid size-12 md:size-16 cursor-pointer place-items-center rounded-full border border-white/70 bg-black/20 backdrop-blur-sm transition-[scale,background-color] duration-150 hover:bg-black/40 active:scale-[0.95]"
          >
            <Icon aria-hidden="true" className="size-5" />
          </button>
        ))}
      </div>
    </section>
  )
}
