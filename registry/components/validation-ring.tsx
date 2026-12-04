import { useEffect, useRef } from 'react'

import { type RingStatus, ringDashOffset, ringTimings } from '@/lib/validation-ring'

type ValidationRingProps = {
  status: RingStatus
  size?: number
  /** Durée de la fermeture de l'anneau, en millisecondes. */
  closeDuration?: number
  colors?: { track?: string; loading?: string; success?: string; error?: string }
  label?: string
  className?: string
}

const RADIUS = 28
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const MARK_LENGTH = 40

// Un anneau qui tourne pendant l'attente. Au résultat il s'arrête là où il est et se referme lentement, puis la coche
// se trace dans la même couleur. Un refus passe au rouge avec une croix.
export function ValidationRing({
  status,
  size = 72,
  closeDuration = 880,
  colors,
  label,
  className,
}: ValidationRingProps) {
  const svg = useRef<SVGSVGElement>(null)
  const { close, markDelay, mark } = ringTimings(closeDuration)
  const palette = {
    track: colors?.track ?? '#e6edfb',
    loading: colors?.loading ?? '#2b59c3',
    success: colors?.success ?? colors?.loading ?? '#2b59c3',
    error: colors?.error ?? '#c62828',
  }
  const stroke = status === 'loading' ? palette.loading : status === 'success' ? palette.success : palette.error
  const isDone = status !== 'loading'

  useEffect(() => {
    if (status !== 'error' || !svg.current) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const shake = svg.current.animate(
      [0, -10, 10, -6, 6, -3, 0].map((x) => ({ transform: `translateX(${x}px)` })),
      { duration: 360, delay: markDelay, easing: 'ease-out' },
    )
    return () => shake.cancel()
  }, [status, markDelay])

  // Les deux tracés restent montés pour que celui du résultat se dessine au lieu d'apparaître d'un coup.
  const markStyle = (kind: RingStatus) => ({
    stroke,
    strokeDasharray: MARK_LENGTH,
    strokeDashoffset: status === kind ? 0 : MARK_LENGTH,
    opacity: status === kind ? 1 : 0,
    transition: status === kind ? `stroke-dashoffset ${mark}ms cubic-bezier(0.23, 1, 0.32, 1) ${markDelay}ms` : 'none',
  })

  return (
    <svg
      ref={svg}
      width={size}
      height={size}
      viewBox="0 0 72 72"
      role="img"
      aria-label={label ?? (status === 'loading' ? 'Chargement' : status === 'success' ? 'Validé' : 'Refusé')}
      className={`overflow-visible ${className ?? ''}`}
    >
      <circle cx="36" cy="36" r={RADIUS} fill="none" strokeWidth="5" style={{ stroke: palette.track }} />
      <circle
        cx="36"
        cy="36"
        r={RADIUS}
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        className="origin-center animate-spin [animation-duration:720ms] motion-reduce:[animation-duration:2400ms] motion-reduce:!transition-none"
        style={{
          stroke,
          strokeDasharray: CIRCUMFERENCE,
          strokeDashoffset: ringDashOffset(status, CIRCUMFERENCE),
          animationPlayState: isDone ? 'paused' : 'running',
          transition: `stroke-dashoffset ${close}ms cubic-bezier(0.65, 0, 0.35, 1), stroke ${Math.round(close / 2)}ms ease`,
        }}
      />
      <path
        d="M24 37l8 8 16-17"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="motion-reduce:!transition-none"
        style={markStyle('success')}
      />
      <path
        d="M27 27l18 18M45 27L27 45"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        className="motion-reduce:!transition-none"
        style={markStyle('error')}
      />
    </svg>
  )
}
