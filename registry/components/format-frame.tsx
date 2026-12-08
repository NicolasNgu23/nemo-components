import type { ReactNode } from 'react'

import { frameAspect, frameSize, type FrameSize } from '@/lib/format-scroll'

type FormatFrameProps = {
  /** Largeur sur hauteur, 9 / 16 pour un format vertical. */
  ratio?: number
  /** Taille déjà calculée, en fraction de la hauteur du cadre. Prend le pas sur ratio, pour piloter le cadre au défilement. */
  size?: FrameSize
  /** Sans transition, quand la taille suit déjà le défilement image par image. */
  isScrubbed?: boolean
  children?: ReactNode
  className?: string
}

const ease = 'duration-[600ms] ease-[cubic-bezier(0.645,0.045,0.355,1)] motion-reduce:transition-none'

// Un cadre central qui change de proportions, entouré de repères en pointillés (un carré et un paysage).
// Chaque format se cale exactement sur un repère, et les repères sont découpés autour de l'écran pour ne
// jamais passer dessus.
export function FormatFrame({ ratio = 9 / 16, size, isScrubbed = false, children, className }: FormatFrameProps) {
  const { width, height } = size ?? frameSize(ratio)
  const holeWidth = `${((width / frameAspect) * 100).toFixed(3)}%`
  const holeHeight = `${(height * 100).toFixed(3)}%`
  const moving = isScrubbed ? '' : ease
  const bands = [
    `inset(0 0 calc(50% + ${holeHeight} / 2) 0)`,
    `inset(calc(50% + ${holeHeight} / 2) 0 0 0)`,
    `inset(calc(50% - ${holeHeight} / 2) calc(50% + ${holeWidth} / 2) calc(50% - ${holeHeight} / 2) 0)`,
    `inset(calc(50% - ${holeHeight} / 2) 0 calc(50% - ${holeHeight} / 2) calc(50% + ${holeWidth} / 2))`,
  ]
  return (
    <div className={`relative aspect-[535.4/544] ${className ?? ''}`}>
      {['top', 'bottom', 'left', 'right'].map((side, index) => (
        <div key={side} aria-hidden="true" className={`absolute inset-0 transition-[clip-path] ${moving}`} style={{ clipPath: bands[index] }}>
          <span className="absolute top-1/2 left-1/2 aspect-square h-[80.84%] -translate-1/2 rounded-3xl border border-dashed border-current opacity-35" />
          <span className="absolute top-1/2 left-1/2 aspect-[535.4/301.16] h-[55.36%] -translate-1/2 rounded-3xl border border-dashed border-current opacity-35" />
        </div>
      ))}
      <div
        className={`absolute top-1/2 left-1/2 -translate-1/2 overflow-hidden rounded-[20px] transition-[width,height] ${moving}`}
        style={{ width: holeWidth, height: holeHeight }}
      >
        {children}
      </div>
    </div>
  )
}
