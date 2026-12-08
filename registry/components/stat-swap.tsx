import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

import { statSwapFrame, statSwapLength } from '@/lib/stat-swap'
import { onAnyScroll, scrollParent, scrollViewport } from '@/lib/scroll-container'

export type SwapStat = { label: string; value: string }

type StatSwapProps = {
  eyebrow: string
  heading: readonly string[]
  sets: readonly (readonly SwapStat[])[]
  children?: ReactNode
  dotColor?: string
  progress?: number
  className?: string
  headingClassName?: string
}

const toY = (percent: number) => `translateY(${percent.toFixed(3)}%)`

// Une scène collée en haut de l'écran pendant le défilement. Le titre monte ligne à ligne, puis des groupes de
// chiffres se relaient à droite : trait qui se dessine, intitulé puis valeur qui sortent de sous leur ligne, et
// fondu croisé vers le groupe suivant. Tout suit le défilement, à l'aller comme au retour. `progress` (en hauteurs
// d'écran) pilote la scène à la main, sans défilement.
export function StatSwap({
  eyebrow,
  heading,
  sets,
  children,
  dotColor = '#f55d5d',
  progress,
  className = 'bg-[#0f1c24] text-white',
  headingClassName = 'font-serif',
}: StatSwapProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const isControlled = progress !== undefined
  const setSizes = sets.map((set) => set.length)
  const sizesKey = setSizes.join(',')
  const length = statSwapLength(sets.length)

  useEffect(() => {
    const panel = panelRef.current
    const section = sectionRef.current
    if (!panel) return
    const headingLines = Array.from(panel.querySelectorAll<HTMLElement>('[data-heading-line]'))
    const setNodes = Array.from(panel.querySelectorAll<HTMLElement>('[data-stat-set]'))
    const sizes = sizesKey.split(',').map(Number)
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const paint = (u: number) => {
      const frame = statSwapFrame(u, headingLines.length, sizes)
      headingLines.forEach((line, index) => {
        line.style.transform = toY(isReduced ? 0 : (frame.heading[index] ?? 0))
      })
      setNodes.forEach((node, setIndex) => {
        const state = frame.sets[setIndex]
        if (!state) return
        node.style.opacity = state.opacity.toFixed(4)
        node.style.visibility = state.opacity === 0 ? 'hidden' : 'inherit'
        node.querySelectorAll<HTMLElement>('[data-stat]').forEach((stat, statIndex) => {
          const values = state.stats[statIndex]
          if (!values) return
          const [line, label, value] = [
            '[data-stat-line]',
            '[data-stat-label]',
            '[data-stat-value]',
          ].map((selector) => stat.querySelector<HTMLElement>(selector))
          if (line) line.style.transform = `scaleX(${isReduced ? 1 : values.line.toFixed(4)})`
          if (label) label.style.transform = toY(isReduced ? 0 : values.label)
          if (value) value.style.transform = toY(isReduced ? 0 : values.value)
        })
      })
    }

    if (isControlled) {
      paint(progress)
      return
    }
    if (!section) return
    let frame = 0
    const update = () => {
      frame = 0
      const viewport = scrollViewport(scrollParent(section))
      paint(-(section.getBoundingClientRect().top - viewport.top) / viewport.height)
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    const stopScroll = onAnyScroll(onScroll)
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      stopScroll()
      window.removeEventListener('resize', onScroll)
    }
  }, [isControlled, progress, sizesKey])

  const panel = (
    <div
      ref={panelRef}
      className={`w-full overflow-hidden ${isControlled ? 'relative h-full' : 'sticky top-0 h-[var(--scroll-view,100svh)]'} ${className}`}
    >
      {children && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          {children}
        </div>
      )}

      <div className="absolute inset-x-5 top-24 md:inset-x-auto md:top-1/2 md:right-8 md:w-80 md:-translate-y-1/2">
        <div className="relative min-h-[16.875rem]">
          {sets.map((set, setIndex) => (
            <dl
              key={set.map((stat) => stat.label).join('|')}
              data-stat-set
              aria-hidden={setIndex > 0 ? true : undefined}
              className="absolute inset-x-0 top-0"
              style={{
                opacity: setIndex === 0 ? 1 : 0,
                visibility: setIndex === 0 ? 'inherit' : 'hidden',
              }}
            >
              {set.map((stat) => (
                <div key={stat.label} data-stat className="pb-6">
                  <div
                    data-stat-line
                    aria-hidden="true"
                    className="mb-4 h-px origin-left bg-current/15"
                    style={{ transform: 'scaleX(0)' }}
                  />
                  <dt className="mb-2 overflow-clip text-base leading-[1.44] opacity-60">
                    <span data-stat-label className="block" style={{ transform: toY(110) }}>
                      {stat.label}
                    </span>
                  </dt>
                  <dd className="overflow-clip text-[1.75rem] leading-[1.24] font-medium tracking-[-0.01em]">
                    <span data-stat-value className="block" style={{ transform: toY(110) }}>
                      {stat.value}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          ))}
        </div>
      </div>

      <div className="absolute bottom-5 left-5 md:bottom-8 md:left-8">
        <p className="mb-5 overflow-clip text-sm leading-[1.5] font-medium tracking-[0.01em] uppercase">
          <span data-heading-line className="block" style={{ transform: toY(110) }}>
            <span
              aria-hidden="true"
              className="mr-2 inline-block size-2 rounded-full align-middle"
              style={{ backgroundColor: dotColor }}
            />
            {eyebrow}
          </span>
        </p>
        <h3
          aria-label={heading.join(' ')}
          className={`text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] font-normal tracking-[-0.04em] ${headingClassName}`}
        >
          {heading.map((line) => (
            <span key={line} aria-hidden="true" className="block overflow-clip">
              <span data-heading-line className="block" style={{ transform: toY(110) }}>
                {line}
              </span>
            </span>
          ))}
        </h3>
      </div>
    </div>
  )

  if (isControlled) return panel
  return (
    <section ref={sectionRef} className="relative" style={{ height: `calc(${length + 1} * var(--scroll-view, 100svh))` }}>
      {panel}
    </section>
  )
}
