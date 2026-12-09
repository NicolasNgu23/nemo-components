import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

import { animateTo, prefersReducedMotion } from '@/lib/animate-to'
import { arcPosition, closeDelay, openDelay } from '@/lib/circular-dock'
import { springCurve } from '@/lib/spring-curve'

export type DockMenuItem = {
  label: string
  icon: ReactNode
  onSelect?: () => void
}

type CircularDockMenuProps = {
  items: DockMenuItem[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Raideur et amortissement du ressort d'ouverture. */
  stiffness?: number
  damping?: number
  /** Taille de l'arc, 1 pour 500 px au plus loin. */
  scale?: number
  className?: string
}

const hidden = (rotate: number, scale: number) => ({
  transform: `translate(0px, 0px) rotate(${rotate}deg) scale(${scale})`,
  opacity: '0',
  filter: 'blur(10px)',
})

// Un gros bouton rond dont le plus se change en croix. À l'ouverture, les options jaillissent du bouton
// sur un ressort et se rangent en arc vers le haut à gauche, la plus proche d'abord, en passant du flou au
// net. À la fermeture, elles y retournent vite, la première d'abord. Un clic dehors, Échap ou un choix referment.
export function CircularDockMenu({
  items,
  open,
  defaultOpen = false,
  onOpenChange,
  stiffness = 420,
  damping = 32,
  scale = 1,
  className,
}: CircularDockMenuProps) {
  const [inner, setInner] = useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : inner
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const nodes = useRef<(HTMLDivElement | null)[]>([])
  const bars = useRef<(HTMLSpanElement | null)[]>([])
  const spring = useMemo(() => springCurve({ stiffness, damping, mass: 0.8 }), [stiffness, damping])
  const isFirst = useRef(true)

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setInner(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange],
  )

  useEffect(() => {
    const reduced = prefersReducedMotion()
    const instant = reduced || isFirst.current
    isFirst.current = false
    nodes.current.forEach((node, index) => {
      if (!node) return
      const { x, y, rotate } = arcPosition(index, items.length, scale)
      if (isOpen) {
        node.style.visibility = 'visible'
        const shown = { transform: `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(1)`, opacity: '1', filter: 'blur(0px)' }
        if (instant) return Object.assign(node.style, shown)
        if (getComputedStyle(node).opacity === '0') Object.assign(node.style, hidden(8, 0.56))
        animateTo(node, shown, { duration: spring.duration, easing: spring.easing, delay: openDelay(index, items.length) })
        return
      }
      if (instant) {
        Object.assign(node.style, hidden(10, 0.48))
        node.style.visibility = 'hidden'
        return
      }
      animateTo(node, hidden(10, 0.48), { duration: 200, easing: 'ease-in-out', delay: closeDelay(index) }).finished.then(
        () => {
          if (node.style.opacity === '0') node.style.visibility = 'hidden'
        },
        () => {},
      )
    })
    bars.current.forEach((bar, index) => {
      if (!bar) return
      const angle = isOpen ? [45, -45][index] : [0, 90][index]
      const target = { transform: `translateY(-50%) rotate(${angle}deg)` }
      if (instant) Object.assign(bar.style, target)
      else animateTo(bar, target, { duration: spring.duration, easing: spring.easing })
    })
  }, [isOpen, items.length, scale, spring])

  useEffect(() => {
    if (!isOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, setOpen])

  const press = 'transition-[scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none'
  const surface = 'bg-white text-neutral-900 shadow-[0_0_0_1px_rgb(15_23_42/0.06),0_8px_24px_-8px_rgb(15_23_42/0.18)]'
  const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900'

  return (
    <div ref={root} className={`relative h-[440px] w-full max-w-[520px] ${className ?? ''}`}>
      {items.map((item, index) => (
        <div
          key={item.label}
          ref={(node) => {
            nodes.current[index] = node
          }}
          className="invisible absolute bottom-12 left-1/2 z-10 opacity-0 hover:z-20"
        >
          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            onClick={() => {
              item.onSelect?.()
              setOpen(false)
              trigger.current?.focus()
            }}
            className={`flex h-14 -translate-x-1/2 cursor-pointer items-center gap-3 rounded-full px-5 text-base font-medium whitespace-nowrap hover:scale-105 active:scale-96 ${press} ${surface} ${focus}`}
          >
            <span aria-hidden="true" className="text-neutral-500 [&_svg]:size-5 [&_svg]:stroke-[1.5]">
              {item.icon}
            </span>
            {item.label}
          </button>
        </div>
      ))}
      <button
        ref={trigger}
        type="button"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        onClick={() => setOpen(!isOpen)}
        className={`absolute bottom-12 left-1/2 z-20 flex size-24 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full hover:scale-104 active:scale-94 ${press} ${surface} ${focus}`}
      >
        <span aria-hidden="true" className="relative block size-9">
          {[0, 90].map((angle, index) => (
            <span
              key={angle}
              ref={(bar) => {
                bars.current[index] = bar
              }}
              className="absolute top-1/2 left-0 h-1 w-full rounded-full bg-current"
              style={{ transform: `translateY(-50%) rotate(${angle}deg)` }}
            />
          ))}
        </span>
      </button>
    </div>
  )
}
