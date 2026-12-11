import { Trash2Icon } from 'lucide-react'
import { useEffect, useState, type ComponentType } from 'react'

import { BusyLabel } from '@/components/busy-label'

const ACTION_MS = 2400

const buttons = [
  {
    idle: 'Supprimer',
    busy: 'Suppression',
    className: 'bg-[#c62828] text-white hover:bg-[#b02020]',
    icon: true,
  },
  {
    idle: 'Enregistrer',
    busy: 'Enregistrement',
    className: 'bg-[#111] text-white hover:bg-black',
    icon: false,
  },
  {
    idle: 'Annuler la commande',
    busy: 'Annulation',
    className: 'border border-black/15 bg-white text-black hover:bg-black/[0.04]',
    icon: false,
  },
]

function DemoButton({ idle, busy, className, icon }: (typeof buttons)[number]) {
  const [isBusy, setIsBusy] = useState(false)

  useEffect(() => {
    if (!isBusy) return
    const timer = setTimeout(() => setIsBusy(false), ACTION_MS)
    return () => clearTimeout(timer)
  }, [isBusy])

  return (
    <button
      type="button"
      disabled={isBusy}
      onClick={() => setIsBusy(true)}
      className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors disabled:cursor-default ${className}`}
    >
      {icon && <Trash2Icon className="size-4" strokeWidth={1.5} />}
      <BusyLabel isBusy={isBusy} idle={idle} busy={busy} />
    </button>
  )
}

function BusyLabelDemo() {
  return (
    <div className="flex flex-col items-center gap-6 py-20">
      <div className="flex flex-wrap justify-center gap-3">
        {buttons.map((button) => (
          <DemoButton key={button.idle} {...button} />
        ))}
      </div>
      <p className="text-sm text-black/60">Cliquez sur un bouton pour lancer l’action.</p>
    </div>
  )
}

function BusyLabelPreview() {
  return (
    <div className="grid h-full place-items-center">
      <span className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#c62828] px-5 text-[15px] font-medium text-white">
        <Trash2Icon className="size-4" strokeWidth={1.5} />
        <BusyLabel isBusy idle="Supprimer" busy="Suppression" />
      </span>
    </div>
  )
}

export const busyLabelDemos: Record<string, ComponentType> = {
  'busy-label': BusyLabelDemo,
}

export const busyLabelPreviews: Record<string, ComponentType> = {
  'busy-label': BusyLabelPreview,
}
