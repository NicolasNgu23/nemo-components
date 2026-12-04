import { ArrowUpRightIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type LinkProps = { className: string; children: ReactNode }

type PreviewCardProps = {
  title: ReactNode
  description?: ReactNode
  tags?: string[]
  /** Un visuel, animé ou non, affiché dans le cadre blanc du haut. */
  preview?: ReactNode
  href?: string
  /** Pour passer par le lien du routeur (Link de React Router, de Next…) au lieu d'un simple <a>. */
  renderLink?: (props: LinkProps) => ReactNode
  className?: string
}

// Une carte de catalogue entièrement cliquable : le fond fonce au survol, la flèche glisse vers le haut à droite
// et la carte s'enfonce légèrement à l'appui.
export function PreviewCard({ title, description, tags, preview, href, renderLink, className }: PreviewCardProps) {
  const content = (
    <>
      <div>
        {preview && (
          <div aria-hidden="true" className="-mx-3 -mt-3 mb-7 aspect-[16/10] overflow-hidden rounded-2xl bg-white">
            {preview}
          </div>
        )}
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-medium tracking-[-0.03em]">{title}</h2>
          <ArrowUpRightIcon
            aria-hidden="true"
            className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
        {description && <p className="mt-3 line-clamp-2 text-black/60">{description}</p>}
      </div>
      {tags && tags.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded-full bg-white px-3 py-1 text-sm">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </>
  )

  const linkClassName = `group flex h-full cursor-pointer flex-col justify-between gap-10 rounded-3xl bg-[#f1f2f4] p-7 transition-[background-color,scale] duration-200 hover:bg-[#e8e9ec] active:scale-[0.99] motion-reduce:active:scale-100 ${className ?? ''}`

  if (renderLink) return renderLink({ className: linkClassName, children: content })
  return (
    <a href={href} className={linkClassName}>
      {content}
    </a>
  )
}
