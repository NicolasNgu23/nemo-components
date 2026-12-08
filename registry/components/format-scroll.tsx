import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import { FormatFrame } from '@/components/format-frame'
import { PillSwitch } from '@/components/pill-switch'
import { prefersReducedMotion } from '@/lib/animate-to'
import { blendSize, formatState, formatTimeline, frameSize, rowMotion } from '@/lib/format-scroll'
import { riseStyle, springEase, springStep } from '@/lib/letter-reveal'
import { onAnyScroll, scrollParent, scrollViewport } from '@/lib/scroll-container'

type FormatScrollProps = {
  /** Le titre, une ligne par saut de ligne. */
  title: string
  formats: { label: string; ratio: number }[]
  /** Les formats visités au défilement, dans l'ordre, par leur place dans formats. */
  sequence: number[]
  /** D'autres réglages affichés à côté, fixes (qualité, images par seconde…). */
  extras?: { label: string; options: string[]; value: number }[]
  note?: string
  texts?: string[]
  /** Ce qui s'affiche dans l'écran, une vidéo ou une scène par exemple. */
  children?: ReactNode
  className?: string
}

const ease = springEase(0.5, 0.85)
const clamp = (value: number) => Math.min(1, Math.max(0, value))
const noop = () => {}

// Une section collée à l'écran pendant qu'on scrolle. Le titre monte lettre par lettre, les réglages
// arrivent rangée par rangée, puis l'écran passe d'un format à l'autre au rythme du défilement, en
// marquant une pause sur chacun. La pastille du sélecteur glisse en même temps que l'écran change de
// forme. À la fin, tout repart : le titre redescend, les réglages montent, l'écran rétrécit en s'effaçant.
export function FormatScroll({ title, formats, sequence, extras = [], note, texts = [], children, className }: FormatScrollProps) {
  const section = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const rows = useRef<(HTMLDivElement | null)[]>([])
  const lines = useRef<HTMLDivElement>(null)
  const timeline = useMemo(() => formatTimeline(sequence.length), [sequence.length])
  const [place, setPlace] = useState(0)
  const titleLines = useMemo(() => title.split('\n'), [title])
  const sizes = useMemo(() => sequence.map((index) => frameSize(formats[index]?.ratio ?? 1)), [sequence, formats])

  useEffect(() => {
    const root = section.current
    if (!root) return
    const letters = Array.from(heading.current?.querySelectorAll<HTMLElement>('[data-letter]') ?? [])
    const parent = scrollParent(root)
    const reduced = prefersReducedMotion()
    let state = { x: 0, v: 0 }
    let last = performance.now()
    let frameId = 0
    let shown = -1

    const goal = () => {
      const viewport = scrollViewport(parent)
      return Math.max(0, -(root.getBoundingClientRect().top - viewport.top) / Math.max(1, viewport.height))
    }

    const paint = (distance: number) => {
      const { enter, exit, position } = formatState(distance, timeline)
      letters.forEach((letter, index) => {
        const start = (index / Math.max(1, letters.length)) * 0.3
        const coming = clamp((enter - start) / 0.55)
        const going = clamp((exit - start * 0.5) / 0.6)
        const local = going > 0 ? 1 - going : coming
        const style = riseStyle(local, ease(local))
        letter.style.transform = `translateY(${style.y.toFixed(2)}%) scaleY(${style.scaleY.toFixed(4)})`
        letter.style.opacity = Math.max(0.001, style.opacity).toFixed(3)
      })
      rows.current.forEach((row, index) => {
        if (!row) return
        const motion = rowMotion(enter, exit, index)
        row.style.opacity = motion.opacity.toFixed(3)
        row.style.transform = `translateY(${motion.y.toFixed(2)}%)`
      })
      if (lines.current) {
        const shift = (1 - clamp((enter - 0.6) / 0.3)) + clamp(exit / 0.5)
        lines.current.style.setProperty('--line-shift', `${(Math.min(1, shift) * 120).toFixed(1)}%`)
      }
      if (frame.current) {
        const visible = clamp(enter / 0.9) * (1 - exit)
        frame.current.style.opacity = visible.toFixed(3)
        frame.current.style.transform = `scale(${(1 - 0.2 * exit).toFixed(4)})`
      }
      const rounded = Math.round(position * 1000) / 1000
      if (rounded !== shown) {
        shown = rounded
        setPlace(rounded)
      }
    }

    const tick = (now: number) => {
      const seconds = Math.min(0.1, (now - last) / 1000)
      last = now
      const target = goal()
      state = reduced ? { x: target, v: 0 } : springStep(state, target, seconds, 6)
      paint(state.x)
      const isResting = Math.abs(state.x - target) < 1e-4 && Math.abs(state.v) < 1e-3
      frameId = isResting ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => {
      if (frameId) return
      last = performance.now()
      frameId = requestAnimationFrame(tick)
    }
    state = { x: goal(), v: 0 }
    paint(state.x)
    const stopScroll = onAnyScroll(wake)
    return () => {
      cancelAnimationFrame(frameId)
      stopScroll()
    }
  }, [timeline, title])

  const step = Math.min(sequence.length - 1, Math.floor(place))
  const size = blendSize(sizes[step] ?? sizes[0]!, sizes[step + 1] ?? sizes[step] ?? sizes[0]!, place - step)
  const from = sequence[step] ?? 0
  const to = sequence[step + 1] ?? from
  const pill = from + (to - from) * (place - step)
  const current = sequence[Math.round(place)] ?? 0
  let letterIndex = 0

  return (
    <section ref={section} className={`relative ${className ?? ''}`} style={{ height: `calc(${timeline.total + 1} * var(--scroll-view, 100dvh))` }}>
      <div className="sticky top-0 grid h-[var(--scroll-view,100dvh)] items-center gap-10 overflow-hidden px-6 md:grid-cols-[1fr_minmax(0,0.8fr)] md:px-12">
        <div className="flex flex-col gap-10">
          <h2 ref={heading} aria-label={title.replace(/\n/g, ' ')} className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.05em]">
            {titleLines.map((line, lineIndex) => (
              <span key={lineIndex} aria-hidden="true" className="block">
                {line.split(' ').map((word, wordIndex, words) => (
                  <span key={wordIndex}>
                    <span className="inline-block whitespace-nowrap">
                      {Array.from(word).map((letter) => (
                        <span key={letterIndex++} data-letter className="inline-block opacity-0" style={{ transformOrigin: '50% 0%' }}>
                          {letter}
                        </span>
                      ))}
                    </span>
                    {wordIndex < words.length - 1 && ' '}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <div className="flex flex-col items-start gap-2.5">
            <div
              ref={(row) => {
                rows.current[0] = row
              }}
              inert
              className="opacity-0"
            >
              <PillSwitch label="Format" options={formats.map(({ label }) => ({ label }))} value={current} position={pill} onChange={noop} />
            </div>
            {(extras.length > 0 || note) && (
              <div
                ref={(row) => {
                  rows.current[1] = row
                }}
                inert
                className="flex flex-wrap items-center gap-2.5 opacity-0"
              >
                {extras.map((extra) => (
                  <PillSwitch key={extra.label} label={extra.label} options={extra.options.map((label) => ({ label }))} value={extra.value} onChange={noop} />
                ))}
                {note && <span className="ml-1 text-sm font-medium whitespace-nowrap opacity-55">{note}</span>}
              </div>
            )}
          </div>
          {texts.length > 0 && (
            <div ref={lines} className="grid gap-x-10 gap-y-2.5 text-sm font-semibold sm:grid-cols-2" style={{ '--line-shift': '120%' } as CSSProperties}>
              {texts.map((text) => (
                <p key={text} className="overflow-clip">
                  <span className="block translate-y-(--line-shift)">{text}</span>
                </p>
              ))}
            </div>
          )}
        </div>
        <div ref={frame} className="opacity-0">
          <FormatFrame size={size} isScrubbed className="mx-auto w-full max-w-[min(535px,calc((var(--scroll-view,100dvh)-4.5rem)*0.984))]">
            {children}
          </FormatFrame>
        </div>
      </div>
    </section>
  )
}
