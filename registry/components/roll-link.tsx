import { useRef, type ComponentPropsWithoutRef } from 'react'

import { animateTo, prefersReducedMotion } from '@/lib/animate-to'
import { easings } from '@/lib/motion-eases'

type RollLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'children'> & {
  children: string
}

const away = 'translateY(-135%) scaleY(1.3)'
const below = 'translateY(135%) scaleY(1.3)'
const rest = 'translateY(0) scaleY(1)'
const stagger = 25

// Un lien dont les lettres partent vers le haut en s'étirant au survol, pendant qu'une copie monte de
// dessous avec un léger rebond. À la sortie, le mouvement se rejoue dans l'autre sens.
export function RollLink({ children, className, onPointerEnter, onPointerLeave, ...props }: RollLinkProps) {
  const now = useRef<HTMLSpanElement>(null)
  const next = useRef<HTMLSpanElement>(null)
  const letters = Array.from(children)

  const roll = (isOver: boolean) => {
    const leaving = Array.from((isOver ? now : next).current?.children ?? [])
    const coming = Array.from((isOver ? next : now).current?.children ?? [])
    const reduced = prefersReducedMotion()
    leaving.forEach((letter, index) =>
      animateTo(letter, { transform: isOver ? away : below }, {
        duration: reduced ? 0 : 450,
        delay: reduced ? 0 : index * stagger,
        easing: easings.power3Out,
      }),
    )
    coming.forEach((letter, index) =>
      animateTo(letter, { transform: rest }, {
        duration: reduced ? 0 : 700,
        delay: reduced ? 0 : index * stagger,
        easing: easings.backOut17,
      }),
    )
  }

  const layer = (ref: typeof now, origin: string, start: string) => (
    <span ref={ref} aria-hidden="true" className="absolute inset-0 whitespace-pre">
      {letters.map((letter, index) => (
        <span key={index} className="inline-block" style={{ transformOrigin: origin, transform: start }}>
          {letter}
        </span>
      ))}
    </span>
  )

  return (
    <a
      {...props}
      className={`inline-flex whitespace-nowrap ${className ?? ''}`}
      onPointerEnter={(event) => {
        roll(true)
        onPointerEnter?.(event)
      }}
      onPointerLeave={(event) => {
        roll(false)
        onPointerLeave?.(event)
      }}
      onFocus={() => roll(true)}
      onBlur={() => roll(false)}
    >
      <span className="relative inline-block">
        <span className="text-transparent">{children}</span>
        <span className="absolute inset-0 [clip-path:inset(-0.15em_-0.15em_-0.2em)]">
          {layer(now, '50% 100%', rest)}
          {layer(next, '50% 0%', below)}
        </span>
      </span>
    </a>
  )
}
