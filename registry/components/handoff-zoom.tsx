import { useEffect, useRef, type ReactNode } from 'react'

import { prefersReducedMotion } from '@/lib/animate-to'
import { barStep, handoffSettings, screenScale, type BarState } from '@/lib/handoff-zoom'
import { scrollParent, scrollState } from '@/lib/scroll-container'

type HandoffZoomProps = {
  /** L'aperçu de ce qui s'ouvre, une capture de l'application par exemple. */
  children: ReactNode
  label?: string
  onOpen: () => void
  className?: string
}

const smooth = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

// La fin de page. Un aperçu attend aux deux tiers de sa taille et, quand on continue à scroller tout en
// bas, une capsule se remplit pendant que l'aperçu grossit un peu. Si on lâche, elle se vide. Pleine,
// l'aperçu s'agrandit jusqu'à remplir l'écran, puis onOpen est appelé.
export function HandoffZoom({ children, label = 'Continuez à scroller pour ouvrir', onOpen, className }: HandoffZoomProps) {
  const section = useRef<HTMLElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  const capsule = useRef<HTMLDivElement>(null)
  const openRef = useRef(onOpen)

  useEffect(() => {
    openRef.current = onOpen
  }, [onOpen])

  useEffect(() => {
    let bar: BarState = { want: 0, at: 0, v: 0, idle: 0 }
    let wheel = 0
    let last = performance.now()
    let frame = 0
    let openedAt: number | null = null
    let from = 0
    let touchY: number | null = null
    const parent = scrollParent(section.current)
    const atBottom = () => {
      const { at, limit } = scrollState(parent)
      return at >= limit - 2
    }

    const onWheel = (event: WheelEvent) => {
      if (atBottom() && event.deltaY > 0) wheel += event.deltaY
    }
    const onTouchStart = (event: TouchEvent) => (touchY = event.touches[0]?.clientY ?? null)
    const onTouchMove = (event: TouchEvent) => {
      const y = event.touches[0]?.clientY
      if (touchY === null || y === undefined) return
      if (atBottom() && touchY - y > 0) wheel += (touchY - y) * 2
      touchY = y
    }

    const paint = (open: number, filled: number) => {
      if (screen.current) {
        screen.current.style.transform = `scale(${screenScale(open)})`
        screen.current.style.borderRadius = `${20 * Math.sqrt(Math.max(0, 1 - open))}px`
      }
      if (fill.current) fill.current.style.transform = `scaleX(${Math.max(0, filled)})`
      if (capsule.current) capsule.current.style.transform = `translate(-50%, ${smooth(Math.max(0, (open - 0.75) / 0.25)) * 100}px)`
    }

    const tick = (now: number) => {
      const seconds = Math.min(0.1, (now - last) / 1000)
      last = now
      if (openedAt === null) {
        bar = prefersReducedMotion() ? { ...bar, want: Math.min(1, bar.want + wheel / handoffSettings.fills), at: bar.want } : barStep(bar, wheel, seconds)
        wheel = 0
        paint(bar.at * handoffSettings.preview, bar.want)
        if (bar.want >= 1) {
          openedAt = now
          from = bar.at * handoffSettings.preview
        }
      } else {
        const progress = Math.min(1, (now - openedAt) / 900)
        paint(from + (1 - from) * smooth(progress), 1)
        if (progress >= 1) {
          openRef.current()
          return
        }
      }
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [])

  return (
    <section ref={section} className={`relative h-[var(--scroll-view,100dvh)] overflow-hidden ${className ?? ''}`}>
      <div ref={screen} className="absolute inset-0 origin-center overflow-hidden" style={{ transform: `scale(${handoffSettings.rest})`, borderRadius: 20 }}>
        {children}
      </div>
      <div
        ref={capsule}
        className="absolute bottom-6 left-1/2 flex h-10 -translate-x-1/2 items-center gap-3 overflow-hidden rounded-full bg-white px-5 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-[0_4px_24px_rgb(0_0_0/0.12)]"
      >
        <span ref={fill} aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-neutral-200" />
        <span className="relative">{label} ↓</span>
      </div>
    </section>
  )
}
