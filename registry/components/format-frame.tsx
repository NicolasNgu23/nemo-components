import type { ReactNode } from 'react'

type FormatFrameProps = {
  /** Largeur sur hauteur, 9 / 16 pour un format vertical. */
  ratio: number
  children?: ReactNode
  className?: string
}

const ease = 'duration-[600ms] ease-[cubic-bezier(0.645,0.045,0.355,1)] motion-reduce:transition-none'

// Un cadre central qui change de proportions en douceur, entouré de repères en pointillés (un carré et un
// paysage). Les repères s'arrêtent au bord du cadre, comme découpés autour de lui.
export function FormatFrame({ ratio, children, className }: FormatFrameProps) {
  const isTall = ratio < 1
  const width = isTall ? `${ratio * 70}%` : '70%'
  const height = isTall ? '70%' : `${70 / ratio}%`
  const bands = [
    `inset(0 0 calc(50% + ${height} / 2) 0)`,
    `inset(calc(50% + ${height} / 2) 0 0 0)`,
    `inset(calc(50% - ${height} / 2) calc(50% + ${width} / 2) calc(50% - ${height} / 2) 0)`,
    `inset(calc(50% - ${height} / 2) 0 calc(50% - ${height} / 2) calc(50% + ${width} / 2))`,
  ]
  return (
    <div className={`relative aspect-square ${className ?? ''}`}>
      {bands.map((band) => (
        <div key={band} aria-hidden="true" className={`absolute inset-0 transition-[clip-path] ${ease}`} style={{ clipPath: band }}>
          <span className="absolute top-1/2 left-1/2 aspect-square h-[80.84%] -translate-1/2 rounded-3xl border border-dashed border-current opacity-35" />
          <span className="absolute top-1/2 left-1/2 aspect-[535/301] h-[55.36%] -translate-1/2 rounded-3xl border border-dashed border-current opacity-35" />
        </div>
      ))}
      <div
        className={`absolute top-1/2 left-1/2 -translate-1/2 overflow-hidden rounded-2xl transition-[width,height] ${ease}`}
        style={{ width: `calc(${width} * 0.86)`, height: `calc(${height} * 0.86)` }}
      >
        {children}
      </div>
    </div>
  )
}
