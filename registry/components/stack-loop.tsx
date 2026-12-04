import { useLayoutEffect, useRef, type ReactNode } from 'react'

import { stackLoopDuration, stackLoopFrames, stackLoopRest } from '@/lib/stack-loop'

type StackLoopProps = {
  /** Le contenu de chaque carte, de la première posée à la dernière. */
  items: ReactNode[]
  /** Une barre de tirets qui montre l'étape de chaque carte. */
  progress?: boolean
  /** Décalage vertical de chaque carte sous la précédente, en pixels. */
  offset?: number
  /** Ce que perd une carte à chaque carte posée sur elle. */
  scaleStep?: number
  className?: string
  cardClassName?: string
}

const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

// Des cartes qui montent l'une après l'autre et se posent en pile, celle du dessous rétrécissant d'un cran, puis
// toute la pile s'efface et la boucle recommence. Fait pour un aperçu ou un visuel d'en-tête.
export function StackLoop({
  items,
  progress = true,
  offset = 10,
  scaleStep = 0.04,
  className,
  cardClassName,
}: StackLoopProps) {
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const count = items.length
  const rest = stackLoopRest(count, { offset, scaleStep })

  // Avant le premier affichage, sinon la pile posée apparaît une image avant de disparaître.
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const duration = stackLoopDuration(count)
    const animations = stackLoopFrames(count, { offset, scaleStep }).map((frames, index) =>
      cards.current[index]?.animate(
        frames.map((frame) => ({ ...frame, easing: EASING })),
        { duration, iterations: Infinity },
      ),
    )
    return () => animations.forEach((animation) => animation?.cancel())
  }, [count, offset, scaleStep])

  return (
    <div className={`relative h-full w-full ${className ?? ''}`}>
      {items.map((item, index) => (
        <div
          key={index}
          ref={(node) => {
            cards.current[index] = node
          }}
          className={`absolute inset-x-[12%] top-[16%] flex h-[56%] origin-top items-start justify-between rounded-xl border border-black/10 bg-white p-3 ${cardClassName ?? ''}`}
          style={{ ...rest[index], zIndex: index }}
        >
          <span className="text-2xl leading-none font-light tracking-[-0.04em]">{item}</span>
          {progress && (
            <span className="flex gap-1 pt-1" aria-hidden="true">
              {items.map((_, dash) => (
                <span key={dash} className={`h-px w-3 bg-current ${dash <= index ? '' : 'opacity-15'}`} />
              ))}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
