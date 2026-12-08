import { ArrowUpIcon } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

import { useInView } from '@/hooks/use-in-view'
import { chatLength, chatSchedule, chatStateAt } from '@/lib/chat-playback'

type ChatTurn = { prompt: string; tool: string; detail: string; reply: string; thumb?: ReactNode }

type ChatPlaybackProps = {
  turns: ChatTurn[]
  title: ReactNode
  status?: string
  placeholder?: string
  isLooped?: boolean
  className?: string
}

const pop = 'transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.215,0.61,0.355,1)] motion-reduce:transition-none'

// Une conversation avec un agent qui se joue toute seule : le message se tape dans le champ avec un
// curseur qui clignote, part dans la conversation, l'outil appelé s'affiche puis la réponse. Les anciens
// échanges remontent et pâlissent. La lecture démarre à l'arrivée à l'écran et boucle.
export function ChatPlayback({
  turns,
  title,
  status = 'Connecté',
  placeholder = 'Décrivez une modification…',
  isLooped = true,
  className,
}: ChatPlaybackProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, 0.3)
  const schedule = useMemo(() => chatSchedule(turns), [turns])
  const [time, setTime] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const length = chatLength(schedule)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setTime(length))
      return () => cancelAnimationFrame(frame)
    }
    const startedAt = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const elapsed = now - startedAt
      setTime(isLooped ? elapsed % length : Math.min(elapsed, length))
      if (isLooped || elapsed < length) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isInView, schedule, isLooped])

  const state = chatStateAt(schedule, turns, time)
  const sentCount = state.turns.length

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`flex h-[26rem] w-[22rem] flex-col rounded-3xl bg-white p-3 text-sm text-neutral-950 shadow-[0_2px_8px_rgb(0_0_0/0.05),0_24px_64px_rgb(0_0_0/0.08)] ${className ?? ''}`}
    >
      <div className="flex items-center gap-2 px-2 py-1.5 font-medium">
        {title}
        <span className="ml-auto text-xs text-neutral-400">{status}</span>
      </div>
      <div className="relative flex flex-1 flex-col justify-end gap-3 overflow-hidden px-2 pb-3 [mask-image:linear-gradient(transparent,black_25%)]">
        <div className="mb-2 flex flex-col gap-1.5">
          <span className="h-2 w-2/3 rounded-full bg-neutral-100" />
          <span className="h-2 w-1/3 rounded-full bg-neutral-100" />
        </div>
        {turns.map((turn, index) => {
          const shown = state.turns[index]
          if (!shown) return null
          const isOld = index < sentCount - 1
          return (
            <div key={turn.prompt} className={`flex flex-col gap-2 transition-opacity duration-500 ${isOld ? 'opacity-45' : ''}`}>
              <span className="max-w-[85%] self-end rounded-2xl bg-neutral-950 px-3 py-2 text-white">{turn.prompt}</span>
              <div className={`flex items-center gap-2 ${pop} ${shown.isToolShown ? 'opacity-100' : 'translate-y-2 opacity-0'}`}>
                {turn.thumb}
                <span className="flex flex-col text-xs">
                  <span className="text-neutral-500">{turn.tool}</span>
                  <span className="text-neutral-400">{turn.detail}</span>
                </span>
              </div>
              <span className={`${pop} ${shown.isReplied ? 'opacity-100' : 'translate-y-2 opacity-0'}`}>{turn.reply}</span>
            </div>
          )
        })}
      </div>
      <div className="flex h-11 items-center gap-1 rounded-2xl border border-neutral-200 pr-1.5 pl-3">
        {state.draft && <span className="truncate">{state.draft}</span>}
        <span className="h-5 w-0.5 flex-none animate-[chat-caret_1.06s_step-end_infinite] bg-neutral-950 motion-reduce:animate-none" />
        {!state.draft && <span className="truncate text-neutral-400">{placeholder}</span>}
        <span className="ml-auto grid size-7 flex-none place-items-center rounded-full bg-neutral-950 text-white">
          <ArrowUpIcon className="size-4" />
        </span>
      </div>
      <style>{'@keyframes chat-caret{50%{opacity:0}}'}</style>
    </div>
  )
}
