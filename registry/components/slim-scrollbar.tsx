import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

import { scrollFromThumb, scrollThumb } from '@/lib/scroll-thumb'

type SlimScrollbarProps = {
  children: ReactNode
  label: string
  insetY?: number
  className?: string
  viewportClassName?: string
  thumbClassName?: string
}

// Un cadre qui défile avec sa propre barre, un trait de 2 px collé au bord droit. Le trait garde la taille de la
// part visible, suit le contenu sans retard et se tasse contre le bord quand le trackpad tire au-delà.
export function SlimScrollbar({
  children,
  label,
  insetY = 14,
  className = '',
  viewportClassName = '',
  thumbClassName = 'bg-[#0d3ef1] shadow-[0_0_4px_rgb(13_62_241/0.45)]',
}: SlimScrollbarProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const thumbRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    const thumb = thumbRef.current
    if (!viewport || !track || !thumb) return

    let frame = 0
    let baseSize = 0
    let drag: { pointerY: number; scrollTop: number } | null = null

    const measure = () => ({
      scrollTop: viewport.scrollTop,
      scrollHeight: viewport.scrollHeight,
      clientHeight: viewport.clientHeight,
      trackHeight: track.clientHeight,
    })

    const update = () => {
      frame = 0
      const box = measure()
      const { size, offset, isVisible } = scrollThumb(box)
      const atBottom = box.scrollTop > box.scrollHeight - box.clientHeight
      const fullSize = scrollThumb({ ...box, scrollTop: 0 }).size
      if (fullSize !== baseSize) {
        baseSize = fullSize
        thumb.style.height = `${fullSize}px`
      }
      thumb.style.opacity = isVisible ? '1' : '0'
      thumb.style.transformOrigin = atBottom ? 'bottom' : 'top'
      const squashed = baseSize ? size / baseSize : 1
      const top = atBottom ? offset + size - baseSize : offset
      thumb.style.transform = `translateY(${top}px) scaleY(${squashed})`
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    // Le trait laisse passer molette et clics : on le saisit en repérant le pointeur dans sa zone de 16 px.
    const onPointerDown = (event: PointerEvent) => {
      const zone = thumb.getBoundingClientRect()
      const isOnThumb =
        event.clientX >= zone.left &&
        event.clientX <= zone.right &&
        event.clientY >= zone.top &&
        event.clientY <= zone.bottom
      if (event.button !== 0 || !isOnThumb) return
      event.preventDefault()
      viewport.setPointerCapture(event.pointerId)
      drag = { pointerY: event.clientY, scrollTop: viewport.scrollTop }
    }
    const onPointerMove = (event: PointerEvent) => {
      if (!drag) return
      const box = measure()
      viewport.scrollTop =
        drag.scrollTop +
        scrollFromThumb(event.clientY - drag.pointerY, { ...box, thumbSize: baseSize })
    }
    const onPointerUp = () => {
      drag = null
    }

    const resizeObserver = new ResizeObserver(schedule)
    resizeObserver.observe(viewport)
    Array.from(viewport.children).forEach((child) => resizeObserver.observe(child))

    update()
    viewport.addEventListener('scroll', schedule, { passive: true })
    viewport.addEventListener('pointerdown', onPointerDown)
    viewport.addEventListener('pointermove', onPointerMove)
    viewport.addEventListener('pointerup', onPointerUp)
    viewport.addEventListener('pointercancel', onPointerUp)
    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      viewport.removeEventListener('scroll', schedule)
      viewport.removeEventListener('pointerdown', onPointerDown)
      viewport.removeEventListener('pointermove', onPointerMove)
      viewport.removeEventListener('pointerup', onPointerUp)
      viewport.removeEventListener('pointercancel', onPointerUp)
    }
  }, [])

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        ref={viewportRef}
        tabIndex={0}
        role="region"
        aria-label={label}
        className={`h-full overflow-y-auto outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${viewportClassName}`}
      >
        {children}
      </div>
      <div
        ref={trackRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-0 w-4"
        style={{ top: insetY, bottom: insetY }}
      >
        <div
          ref={thumbRef}
          className="absolute top-0 right-0 w-4 opacity-0"
        >
          <span className={`absolute inset-y-0 right-[5px] w-[2px] rounded-full ${thumbClassName}`} />
        </div>
      </div>
    </div>
  )
}
