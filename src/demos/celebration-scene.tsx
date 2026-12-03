import { ArchiveIcon, FileTextIcon, PartyPopperIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

import { CelebrationLoader } from '@/components/celebration-loader'
import { demoProgress } from '@/lib/celebration-loader'

// Des visuels maison pour la démo : un dossier qui se range, puis un cotillon.
function FilingIllustration() {
  return (
    <div className="relative grid size-44 place-items-center rounded-[28%] bg-[#e8f0ff]">
      <FileTextIcon
        aria-hidden="true"
        className="absolute top-5 size-12 animate-bounce text-[#9bb7f2] motion-reduce:animate-none"
        strokeWidth={1.6}
      />
      <ArchiveIcon aria-hidden="true" className="mt-12 size-20 text-[#3d72e4]" strokeWidth={1.6} />
    </div>
  )
}

function PartyIllustration() {
  return (
    <div className="grid size-44 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffeec4,#f7c85f_70%)] shadow-[0_24px_40px_-18px_rgba(200,140,40,0.6)]">
      <PartyPopperIcon aria-hidden="true" className="size-20 text-[#6f5fe0]" strokeWidth={1.6} />
    </div>
  )
}

// La démo rejoue la progression mesurée sur la référence : barre vide, mi-course, plein, puis on recommence.
export function CelebrationScene({ stageClassName }: { stageClassName?: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      setProgress(demoProgress(now - start))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <CelebrationLoader
      progress={progress}
      loading={<FilingIllustration />}
      loaded={<PartyIllustration />}
      stageClassName={stageClassName}
    />
  )
}
