import { useRef, type ReactNode } from 'react'

import { useInView } from '@/hooks/use-in-view'
import { pillMotion } from '@/lib/bobbing-pills'

type BobbingPillsProps = {
  items: { label: string; icon?: ReactNode; x: string; y: string }[]
  /** Amplitude du flottement, en pixels de part et d'autre. */
  bob?: number
  className?: string
}

// Des pastilles posées de travers qui flottent doucement, chacune à son rythme. Elles apparaissent en
// grandissant l'une après l'autre quand elles arrivent à l'écran.
export function BobbingPills({ items, bob = 5, className }: BobbingPillsProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, 0.3)

  return (
    <div ref={ref} className={`relative ${className ?? ''}`}>
      {items.map((item, index) => {
        const motion = pillMotion(index)
        return (
          <span
            key={item.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: item.x, top: item.y }}
          >
            <span
              className="block animate-[bobbing-pill_ease-in-out_infinite_alternate] motion-reduce:animate-none"
              style={{
                animationDuration: `${motion.duration}ms`,
                animationDelay: `${motion.delay}ms`,
                ['--bob' as string]: `${bob}px`,
              }}
            >
              <span
                className={`flex items-center gap-2 rounded-full bg-white px-5 py-3 font-medium whitespace-nowrap text-neutral-950 shadow-[0_2px_6px_rgb(0_0_0/0.06),0_12px_32px_rgb(0_0_0/0.08)] transition-[opacity,scale] duration-[600ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
                  isInView ? 'scale-100 opacity-100' : 'scale-[0.6] opacity-0'
                }`}
                style={{ rotate: `${motion.turn}deg`, transitionDelay: `${index * 120}ms` }}
              >
                {item.icon}
                {item.label}
              </span>
            </span>
          </span>
        )
      })}
      <style>{'@keyframes bobbing-pill{from{translate:0 calc(var(--bob)*-1)}to{translate:0 var(--bob)}}'}</style>
    </div>
  )
}
