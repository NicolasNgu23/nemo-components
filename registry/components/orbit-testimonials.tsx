import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, QuoteIcon, StarIcon } from 'lucide-react'

import { orbitAngle, orbitOpacity, ringOffset, wordDelay } from '@/lib/orbit-slot'

export type OrbitTestimonial = {
  name: string
  role: string
  quote: string
  result?: string
  color: string
  avatar?: string
  rating?: number
}

type OrbitTestimonialsProps = {
  items: readonly OrbitTestimonial[]
  initialIndex?: number
  labels?: { previous: string; next: string; readMore: string; readLess: string; verified: string }
  className?: string
}

const defaultLabels = {
  previous: 'Avis précédent',
  next: 'Avis suivant',
  readMore: 'Lire la suite',
  readLess: 'Réduire',
  verified: 'Client vérifié',
}

const arrowAngle = 17
const easing = 'ease-[cubic-bezier(0.22,1,0.36,1)]'

// Tout l'arc se règle en largeur de conteneur pour garder la même courbe quelle que soit la place.
const stageVars = {
  '--r': 'max(46cqw, 17rem)',
  '--top': 'clamp(3.25rem, 6cqw, 4.5rem)',
  '--avatar': 'clamp(4rem, 9cqw, 6.75rem)',
} as CSSProperties

function onArc(angle: number) {
  return `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(-1 * var(--r))) rotate(${-angle}deg)`
}

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
}

function Avatar({ item }: { item: OrbitTestimonial }) {
  if (item.avatar) {
    return (
      <img
        src={item.avatar}
        alt=""
        className="size-full rounded-full object-cover"
        draggable={false}
      />
    )
  }
  return (
    <span
      className="grid size-full place-items-center rounded-full text-[calc(var(--avatar)*0.3)] font-semibold text-white"
      style={{
        background: `linear-gradient(140deg, ${item.color}, color-mix(in oklab, ${item.color} 45%, #1a1a1a))`,
      }}
    >
      {initials(item.name)}
    </span>
  )
}

function Quote({ item, labels }: { item: OrbitTestimonial; labels: typeof defaultLabels }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const words = item.quote.split(' ')

  return (
    <>
      <p
        className={`text-[clamp(1.125rem,2.2cqw,1.6rem)] leading-[1.35] tracking-[-0.01em] text-neutral-900 ${
          isExpanded ? '' : 'line-clamp-4'
        }`}
      >
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span
              className="inline-block transition-[opacity,filter,translate] duration-500 ease-out motion-reduce:transition-none starting:translate-y-1 starting:opacity-0 starting:blur-[6px]"
              style={{ transitionDelay: `${wordDelay(index)}ms` }}
            >
              {word}
            </span>
            {index < words.length - 1 && ' '}
          </span>
        ))}
      </p>
      <button
        type="button"
        onClick={() => setIsExpanded((value) => !value)}
        className="mt-2 cursor-pointer text-sm font-medium transition-colors duration-500"
        style={{ color: item.color }}
      >
        {isExpanded ? labels.readLess : labels.readMore}
      </button>
    </>
  )
}

// Des avis posés sur un grand arc. L'avis actif trône en haut, chaque changement fait tourner tout
// l'arc d'un cran, la couleur de l'avis teinte le halo, le badge et le trait entre les flèches.
export function OrbitTestimonials({
  items,
  initialIndex = 0,
  labels = defaultLabels,
  className,
}: OrbitTestimonialsProps) {
  const count = items.length
  const [view, setView] = useState({ active: initialIndex, previous: initialIndex })
  const current = items[view.active]
  if (!current) return null

  const goTo = (index: number) =>
    setView((state) => ({ active: (index + count) % count, previous: state.active }))
  const step = (direction: number) => goTo(view.active + direction)

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'ArrowRight') step(1)
  }

  const stars = Math.round(current.rating ?? 5)

  return (
    <section
      aria-roledescription="carrousel"
      onKeyDown={onKeyDown}
      className={`relative isolate overflow-hidden rounded-[2rem] bg-[#fdfcf8] px-6 pb-16 [container-type:inline-size] ${className ?? ''}`}
      style={{ ...stageVars, minHeight: 'calc(var(--top) + var(--r) * 0.9)' }}
    >
      {items.map((item, index) => (
        <div
          key={`glow-${index}`}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46cqw] min-h-80 transition-opacity duration-700 ease-out motion-reduce:transition-none"
          style={{
            opacity: index === view.active ? 1 : 0,
            background: `radial-gradient(ellipse 34cqw 30cqw at 50% 18%, color-mix(in oklab, ${item.color} 28%, transparent), transparent 70%)`,
          }}
        />
      ))}

      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 size-[calc(var(--r)*2)] -translate-x-1/2 rounded-full border border-dashed border-neutral-300/70"
          style={{
            top: 'var(--top)',
            maskImage: 'linear-gradient(to bottom, #000 25%, transparent 45%)',
          }}
        />
        <div
          className="absolute left-1/2 size-[calc(var(--r)*2)] -translate-x-1/2 rounded-full border-2 transition-colors duration-500"
          style={{
            top: 'var(--top)',
            borderColor: current.color,
            maskImage: `conic-gradient(from ${-arrowAngle}deg, #000 0deg ${arrowAngle * 2}deg, transparent ${arrowAngle * 2}deg)`,
          }}
        />
        <div
          className="absolute left-1/2 size-[calc(var(--avatar)+0.9rem)] rounded-full border border-white/80 bg-white/40 shadow-[0_0_0_1px_rgb(0_0_0/0.06)] backdrop-blur-sm"
          style={{ top: 'calc(var(--top) + var(--r))', transform: onArc(0) }}
        />
      </div>

      <div className="absolute left-1/2 z-10" style={{ top: 'calc(var(--top) + var(--r))' }}>
        {items.map((item, index) => {
          const offset = ringOffset(index, view.active, count)
          const jumped = Math.abs(offset - ringOffset(index, view.previous, count)) > count / 2
          const isActive = offset === 0
          return (
            <button
              key={`${item.name}-${index}`}
              type="button"
              tabIndex={orbitOpacity(offset) === 0 ? -1 : 0}
              aria-label={item.name}
              aria-current={isActive || undefined}
              onClick={() => goTo(index)}
              className={`group absolute top-0 left-0 size-(--avatar) cursor-pointer rounded-full opacity-(--o) duration-500 ${easing} motion-reduce:transition-none ${
                jumped ? 'transition-none' : 'transition-[transform,opacity]'
              } ${Math.abs(offset) > 1 ? 'max-sm:opacity-0' : ''}`}
              style={
                {
                  '--o': orbitOpacity(offset),
                  transform: onArc(orbitAngle(offset)),
                  zIndex: isActive ? 2 : 1,
                  pointerEvents: orbitOpacity(offset) === 0 ? 'none' : undefined,
                } as CSSProperties
              }
            >
              <span
                className={`block size-full rounded-full shadow-[0_6px_20px_rgb(0_0_0/0.12)] ring-white transition-[scale] duration-500 ${easing} motion-reduce:transition-none ${
                  isActive ? 'scale-100 ring-4' : 'scale-[0.56] ring-2 group-hover:scale-[0.62]'
                }`}
              >
                <Avatar item={item} />
              </span>
              {!isActive && (
                <span className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 translate-y-1 rounded-full bg-neutral-900 px-2 py-0.5 text-[0.7rem] whitespace-nowrap text-white opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.name}
                </span>
              )}
            </button>
          )
        })}

        {[-1, 1].map((direction) => (
          <button
            key={direction}
            type="button"
            aria-label={direction < 0 ? labels.previous : labels.next}
            onClick={() => step(direction)}
            className="group absolute top-0 left-0 size-8 cursor-pointer"
            style={{ transform: onArc(direction * arrowAngle) }}
          >
            <span
              className="grid size-full place-items-center rounded-full border bg-white text-neutral-700 shadow-sm transition-[border-color,scale] duration-300 group-hover:scale-110 group-active:scale-95"
              style={{ borderColor: current.color }}
            >
              {direction < 0 ? (
                <ChevronLeftIcon className="size-4" />
              ) : (
                <ChevronRightIcon className="size-4" />
              )}
            </span>
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        className="relative z-0 mx-auto flex max-w-[min(32rem,62cqw)] flex-col items-center text-center max-sm:max-w-full"
        style={{ paddingTop: 'calc(var(--top) + var(--avatar) / 2 + 1.25rem)' }}
      >
        <span className="rounded-full border border-neutral-200 bg-white px-2.5 py-0.5 text-xs text-neutral-500 tabular-nums">
          {String(view.active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>

        <div key={view.active} className="mt-4 flex w-full flex-col items-center">
          <div className="relative flex w-full items-center justify-center gap-3">
            <QuoteIcon
              aria-hidden
              className="absolute top-[-0.2rem] left-[-0.5rem] size-12 -scale-x-100 fill-current stroke-none opacity-20 max-sm:hidden"
              style={{ color: current.color }}
            />
            {current.result && (
              <span
                className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-white"
                style={{ background: current.color }}
              >
                {current.result}
              </span>
            )}
            <span className="flex gap-0.5" aria-label={`${stars} sur 5`}>
              {Array.from({ length: 5 }, (_, index) => (
                <StarIcon
                  key={index}
                  aria-hidden
                  className={`size-3.5 stroke-none ${index < stars ? 'fill-amber-400' : 'fill-neutral-200'}`}
                />
              ))}
            </span>
          </div>

          <div className="mt-4">
            <Quote item={current} labels={labels} />
          </div>

          <p className="mt-4 font-medium text-neutral-900 transition-opacity duration-500 starting:opacity-0">
            {current.name}
          </p>
          <p className="text-sm text-neutral-500 transition-opacity delay-100 duration-500 starting:opacity-0">
            {current.role}
          </p>
          <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-2 py-0.5 text-xs text-neutral-500 transition-opacity delay-150 duration-500 starting:opacity-0">
            <CheckIcon aria-hidden className="size-3" style={{ color: current.color }} />
            {labels.verified}
          </span>
        </div>
      </div>
    </section>
  )
}
