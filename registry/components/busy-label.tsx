type BusyLabelProps = {
  isBusy: boolean
  idle: string
  busy: string
  className?: string
}

const KEYFRAMES =
  '@keyframes busy-label-fall{0%{transform:translateY(-8px);opacity:0}24%,72%{transform:translateY(0);opacity:1}88%,100%{transform:translateY(0);opacity:0}}@keyframes busy-label-blink{0%,100%{opacity:.3}40%{opacity:1}}'

const DOT_DELAYS = [
  '[animation-delay:0s]',
  '[animation-delay:140ms] motion-reduce:[animation-delay:200ms]',
  '[animation-delay:280ms] motion-reduce:[animation-delay:400ms]',
]

// Les deux libellés, points compris, restent empilés dans la même case : le bouton garde la largeur du plus long et rien ne saute autour.
export function BusyLabel({ isBusy, idle, busy, className }: BusyLabelProps) {
  return (
    <span className={`inline-grid min-w-0 place-items-center ${className ?? ''}`}>
      <style href="busy-label" precedence="default">
        {KEYFRAMES}
      </style>
      <span aria-hidden={isBusy} className={`col-start-1 row-start-1 truncate ${isBusy ? 'invisible' : ''}`}>
        {idle}
      </span>
      <span
        aria-hidden={!isBusy}
        className={`col-start-1 row-start-1 inline-flex items-end ${isBusy ? '' : 'invisible'}`}
      >
        {busy}
        <span aria-hidden className="ml-px inline-flex h-5 items-end gap-0.5 pb-[5px]">
          {DOT_DELAYS.map((delay) => (
            <i
              key={delay}
              className={`size-[3px] rounded-full bg-current opacity-0 ${isBusy ? `animate-[busy-label-fall_1.4s_cubic-bezier(0.23,1,0.32,1)_infinite] motion-reduce:animate-[busy-label-blink_1.2s_ease_infinite] ${delay}` : ''}`}
            />
          ))}
        </span>
      </span>
    </span>
  )
}
