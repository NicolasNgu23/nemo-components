import { useEffect, useMemo, useRef, type ReactNode } from 'react'

import { prefersReducedMotion } from '@/lib/animate-to'
import { springCurve } from '@/lib/spring-curve'

export type DockItem = {
  label: string
  icon: ReactNode
  href?: string
  onClick?: () => void
}

type MacDockProps = {
  /** Les icônes, dans l'ordre. 'separator' pose un trait vertical entre deux groupes. */
  items: (DockItem | 'separator')[]
  tone?: 'light' | 'dark'
  className?: string
}

const lift = { stiffness: 400, damping: 17 }
const tip = { stiffness: 500, damping: 25 }

// Un dock flottant façon macOS. Il monte en fondu à l'arrivée. Au survol, une icône grossit de 20 % et
// monte de 8 px sur un ressort qui rebondit un peu, et son nom apparaît au-dessus. Au clic, elle se tasse.
export function MacDock({ items, tone = 'light', className }: MacDockProps) {
  const dock = useRef<HTMLDivElement>(null)
  const springs = useMemo(() => ({ lift: springCurve(lift), tip: springCurve(tip) }), [])
  const isDark = tone === 'dark'

  useEffect(() => {
    if (!dock.current || prefersReducedMotion()) return
    dock.current.animate(
      [
        { opacity: 0, transform: 'translateY(50px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 500, easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)' },
    )
  }, [])

  const surface = isDark
    ? 'bg-neutral-900/80 text-neutral-100 shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_8px_24px_-8px_rgb(0_0_0/0.5)]'
    : 'bg-white/80 text-neutral-900 shadow-[0_0_0_1px_rgb(15_23_42/0.06),0_8px_24px_-8px_rgb(15_23_42/0.16)]'

  return (
    <nav ref={dock} className={`inline-flex items-center gap-1 rounded-2xl px-4 py-3 backdrop-blur-lg ${surface} ${className ?? ''}`}>
      {items.map((item, index) =>
        item === 'separator' ? (
          <span key={`separator-${index}`} aria-hidden="true" className={`mx-2 h-8 w-px ${isDark ? 'bg-white/15' : 'bg-neutral-900/12'}`} />
        ) : (
          <DockButton key={item.label} item={item} isDark={isDark} springs={springs} />
        ),
      )}
    </nav>
  )
}

type Curve = { easing: string; duration: number }

function DockButton({ item, isDark, springs }: { item: DockItem; isDark: boolean; springs: { lift: Curve; tip: Curve } }) {
  const shape = `flex size-12 cursor-pointer items-center justify-center rounded-full transition-colors duration-150 ${
    isDark ? 'hover:bg-white/10' : 'hover:bg-neutral-900/5'
  } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current`
  const content = (
    <>
      {item.icon}
      <span className="sr-only">{item.label}</span>
    </>
  )
  return (
    <span className="group relative">
      {/* Le ressort de la courbe CSS rebondit comme le ressort d'origine, et reste interruptible. */}
      <span
        className="relative block transition-[translate,scale] group-hover:-translate-y-2 group-hover:scale-120 group-has-[:active]:scale-90 motion-reduce:transition-none"
        style={{ transitionDuration: `${springs.lift.duration}ms`, transitionTimingFunction: springs.lift.easing }}
      >
        {item.href ? (
          <a href={item.href} onClick={item.onClick} className={shape}>
            {content}
          </a>
        ) : (
          <button type="button" onClick={item.onClick} className={shape}>
            {content}
          </button>
        )}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-2.5 rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap opacity-0 shadow-[0_4px_12px_-4px_rgb(15_23_42/0.3)] [transition-property:opacity,translate] group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100 motion-reduce:transition-none ${
            isDark ? 'bg-neutral-100 text-neutral-900' : 'bg-neutral-900 text-white'
          }`}
          style={{ transitionDuration: `300ms, ${springs.tip.duration}ms`, transitionTimingFunction: `ease, ${springs.tip.easing}` }}
        >
          {item.label}
        </span>
      </span>
    </span>
  )
}
