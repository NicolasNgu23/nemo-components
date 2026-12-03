import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'

import {
  celebrationTiming,
  confettiPieces,
  dotKeyframes,
  letterDelays,
  type ConfettiShape,
} from '@/lib/celebration-loader'

type CelebrationLoaderProps = {
  // Entre 0 et 1. À 1 la fête démarre, en repassant sous 1 la scène repart au début.
  progress: number
  loading: ReactNode
  loaded: ReactNode
  loadingLabel?: string
  loadedLabel?: string
  ariaLabel?: string
  confettiColors?: { gem: string; sliver: string; star: string }
  confettiCount?: number
  className?: string
  labelClassName?: string
  stageClassName?: string
}

type View = 'loading' | 'loaded'

const ease = {
  out: 'cubic-bezier(0.23, 1, 0.32, 1)',
  in: 'cubic-bezier(0.55, 0, 1, 0.45)',
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  wipe: 'cubic-bezier(0.33, 1, 0.68, 1)',
}

const clipShapes: Record<ConfettiShape, string> = {
  star: 'polygon(50% 0%, 63% 34%, 98% 36%, 71% 58%, 80% 93%, 50% 73%, 20% 93%, 29% 58%, 2% 36%, 37% 34%)',
  gem: 'polygon(28% 4%, 72% 4%, 100% 50%, 72% 96%, 28% 96%, 0% 50%)',
  sliver: 'polygon(0% 0%, 100% 38%, 22% 100%)',
}

const shrunk = { transform: 'scale(0.2)', filter: 'blur(12px)', opacity: 0 }
const settled = { transform: 'scale(1)', filter: 'blur(0px)', opacity: 1 }
const letterDown = { transform: 'translateY(45%) scale(0)', opacity: 0 }
const letterUp = { transform: 'translateY(0) scale(1)', opacity: 1 }

// Une scène de chargement en deux temps. Pendant le chargement, une illustration, un libellé dont les points
// s'éteignent et se rallument, et une barre bleue qui avance par paliers. À 100 %, un balayage vert recouvre la
// barre, l'illustration rétrécit dans un flou, celle de la réussite surgit avec des confettis et le libellé
// change lettre par lettre. Quand la progression retombe, tout se replie et la scène recommence.
export function CelebrationLoader({
  progress,
  loading,
  loaded,
  loadingLabel = 'Chargement',
  loadedLabel = 'Terminé',
  ariaLabel = 'Progression du chargement',
  confettiColors = { gem: '#8b7cf3', sliver: '#f4b4e6', star: '#f7c85f' },
  confettiCount = 14,
  className = '',
  labelClassName = 'text-[#2b3060]',
  stageClassName = 'h-[17rem]',
}: CelebrationLoaderProps) {
  const ratio = Math.min(1, Math.max(0, progress))
  const isComplete = ratio >= 1
  const [view, setView] = useState<View>('loading')
  const stageRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)
  const isLeavingRef = useRef(false)
  const pieces = useMemo(() => confettiPieces(confettiCount), [confettiCount])
  const text = view === 'loading' ? loadingLabel : loadedLabel

  const animations = useRef(new Set<Animation>())
  const play = (element: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
    const animation = element.animate(frames, { fill: 'both', ...options })
    animations.current.add(animation)
    animation.finished
      .then(() => {
        if (options.iterations === Infinity) return
        if (element.isConnected) animation.commitStyles()
        animation.cancel()
      })
      .catch(() => {})
      .finally(() => animations.current.delete(animation))
    return animation
  }

  useEffect(() => {
    const running = animations.current
    return () => running.forEach((animation) => animation.cancel())
  }, [])

  useLayoutEffect(() => {
    if (doneRef.current) doneRef.current.style.clipPath = 'inset(0 100% 0 0)'
  }, [])

  // La barre bleue suit la progression tant que la scène de chargement est affichée.
  useLayoutEffect(() => {
    const fill = fillRef.current
    if (!fill || view !== 'loading' || isLeavingRef.current) return
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    fill.style.transition = `width ${isReduced ? 200 : celebrationTiming.fill}ms ${ease.inOut}`
    fill.style.width = `${ratio * 100}%`
  }, [ratio, view])

  // Entrée de la scène affichée : illustration, lettres, points ou confettis.
  useLayoutEffect(() => {
    const stage = stageRef.current
    const label = labelRef.current
    if (!stage || !label) return
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const illustration = stage.querySelector('[data-illustration]')
    const letters = Array.from(label.querySelectorAll('[data-letter]'))
    const dots = Array.from(label.querySelectorAll('[data-dot]'))
    const confetti = Array.from(stage.querySelectorAll('[data-confetti]'))
    const loops: Animation[] = []

    if (isReduced) {
      ;[illustration, ...letters, ...dots, ...confetti].forEach((element) => {
        if (element) play(element, [{ opacity: 0 }, { opacity: 1 }], { duration: 150 })
      })
      return
    }

    const isLoaded = view === 'loaded'
    if (illustration) {
      play(
        illustration,
        isLoaded
          ? [
              { transform: 'scale(0.3)', filter: 'blur(8px)', opacity: 0 },
              { transform: 'scale(1.06)', filter: 'blur(0px)', opacity: 1, offset: 0.7 },
              settled,
            ]
          : [shrunk, settled],
        { duration: isLoaded ? 400 : 450, easing: ease.out },
      )
    }

    const stagger = isLoaded ? 45 : celebrationTiming.letterStagger
    const start = isLoaded ? 150 : 50
    const delays = letterDelays(letters.length, stagger)
    letters.forEach((letter, index) => {
      play(letter, [letterDown, letterUp], {
        duration: 200,
        delay: start + (delays[index] ?? 0),
        easing: ease.out,
      })
    })

    const dotsStart = start + letters.length * stagger
    dots.forEach((dot, index) => {
      play(dot, [letterDown, letterUp], {
        duration: 200,
        delay: dotsStart,
        easing: ease.out,
      }).finished.then(
        () => {
          if (!dot.isConnected) return
          loops.push(
            play(dot, dotKeyframes(index), {
              duration: celebrationTiming.dotsCycle,
              delay: 900,
              iterations: Infinity,
            }),
          )
        },
        () => {},
      )
    })

    confetti.forEach((piece, index) => {
      const delay = pieces[index]?.delay ?? 0
      play(
        piece,
        [
          { transform: 'scale(0) rotate(-60deg)', opacity: 0 },
          { transform: 'scale(1.15) rotate(8deg)', opacity: 1, offset: 0.65 },
          { transform: 'scale(1) rotate(0deg)', opacity: 1 },
        ],
        { duration: 380, delay: 200 + delay, easing: ease.out },
      )
      const drift = piece.firstElementChild
      if (drift) {
        loops.push(
          play(
            drift,
            [
              { transform: 'translate(0, 0) rotate(0deg)' },
              {
                transform: `translate(${index % 2 ? 4 : -4}px, -7px) rotate(${index % 2 ? 14 : -14}deg)`,
              },
            ],
            {
              duration: 1500 + index * 90,
              direction: 'alternate',
              iterations: Infinity,
              easing: 'ease-in-out',
            },
          ),
        )
      }
    })

    return () => loops.forEach((animation) => animation.cancel())
    // `pieces` change seulement avec `confettiCount`, qui remonte la scène.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view])

  // Passage à la réussite, puis retour au début quand la progression retombe.
  useEffect(() => {
    const stage = stageRef.current
    const label = labelRef.current
    const fill = fillRef.current
    const done = doneRef.current
    if (!stage || !label || !fill || !done) return
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timers: number[] = []
    const later = (callback: () => void, delay: number) =>
      timers.push(window.setTimeout(callback, delay))
    const illustration = stage.querySelector('[data-illustration]')
    const letters = Array.from(label.querySelectorAll('[data-letter], [data-dot]'))
    const confetti = Array.from(stage.querySelectorAll('[data-confetti]'))

    const leaveScene = (letterStagger: number, illustrationDuration: number) => {
      if (isReduced) {
        ;[illustration, ...letters, ...confetti].forEach((element) => {
          if (element) play(element, [{ opacity: 1 }, { opacity: 0 }], { duration: 150 })
        })
        return
      }
      const delays = letterDelays(letters.length, letterStagger, true)
      letters.forEach((letter, index) => {
        play(letter, [letterUp, letterDown], {
          duration: 150,
          delay: delays[index] ?? 0,
          easing: ease.in,
        })
      })
      ;[illustration, ...confetti].forEach((element) => {
        if (element)
          play(element, [settled, shrunk], { duration: illustrationDuration, easing: ease.in })
      })
    }

    if (isComplete && view === 'loading') {
      later(
        () => {
          play(done, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], {
            duration: isReduced ? 150 : 550,
            easing: ease.wipe,
          })
          leaveScene(20, 140)
          later(() => setView('loaded'), isReduced ? 200 : 160)
        },
        isReduced ? 200 : celebrationTiming.fill,
      )
    }

    if (!isComplete && view === 'loaded') {
      isLeavingRef.current = true
      fill.style.transition = 'none'
      fill.style.width = '0%'
      play(done, [{ clipPath: 'inset(0 0 0 0%)' }, { clipPath: 'inset(0 0 0 100%)' }], {
        duration: isReduced ? 150 : 450,
        easing: 'linear',
      })
      leaveScene(60, 350)
      later(
        () => {
          done.style.clipPath = 'inset(0 100% 0 0)'
          isLeavingRef.current = false
          setView('loading')
        },
        isReduced ? 200 : 500,
      )
    }

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [isComplete, view])

  return (
    <div className={`flex w-full flex-col items-center ${className}`}>
      <div ref={stageRef} className={`relative grid w-full place-items-center ${stageClassName}`}>
        <div key={view} data-illustration className="grid place-items-center">
          {view === 'loading' ? loading : loaded}
        </div>
        {view === 'loaded' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 aspect-square -translate-x-1/2"
          >
            {pieces.map((piece) => (
              <span
                key={`${piece.x}-${piece.y}`}
                data-confetti
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${50 + piece.x}%`, top: `${50 + piece.y}%` }}
              >
                <span
                  className="block"
                  style={{
                    width: `${piece.size}rem`,
                    height: `${piece.size}rem`,
                    rotate: `${piece.rotate}deg`,
                    backgroundColor: confettiColors[piece.shape],
                    clipPath: clipShapes[piece.shape],
                  }}
                />
              </span>
            ))}
          </div>
        )}
      </div>

      <div
        key={view}
        ref={labelRef}
        aria-hidden="true"
        className={`mt-6 flex h-9 items-end text-2xl leading-none font-semibold tracking-[-0.01em] whitespace-pre ${labelClassName}`}
      >
        {Array.from(text).map((letter, index) => (
          <span key={`${letter}-${index}`} data-letter className="inline-block origin-bottom">
            {letter}
          </span>
        ))}
        {view === 'loading' && (
          <span className="ml-1 inline-flex">
            {[0, 1, 2].map((dot) => (
              <span key={dot} data-dot className="inline-block origin-bottom">
                .
              </span>
            ))}
          </span>
        )}
      </div>
      <span role="status" className="sr-only">
        {view === 'loaded' ? loadedLabel : ''}
      </span>

      <div
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(ratio * 100)}
        className="mt-5 h-[2.125rem] w-[min(21.5rem,100%)] rounded-full bg-white p-1.5 shadow-[0_8px_28px_-6px_rgba(70,120,240,0.4)]"
      >
        <div className="relative h-full overflow-hidden rounded-full">
          <div
            ref={fillRef}
            className="h-full bg-[linear-gradient(90deg,#3d72e4_0%,#6aa7f0_60%,#9bd8f9_100%)]"
            style={{ width: '0%' }}
          />
          <div ref={doneRef} className="absolute inset-0 bg-[#2ef592]" />
        </div>
      </div>
    </div>
  )
}
