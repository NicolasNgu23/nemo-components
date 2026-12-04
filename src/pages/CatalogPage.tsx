import { Link } from 'react-router'

import { PreviewCard } from '@/components/preview-card'
import SiteHeader from '@site/components/SiteHeader'
import { catalogue, items } from '@site/data/catalogue'
import { previews } from '@site/demos/previews'

export default function CatalogPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[1240px] px-5 pb-24 md:px-8">
        <h1 className="mt-16 max-w-[900px] text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] font-medium tracking-[-0.05em]">
          {catalogue.title}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-[620px] text-lg text-black/60">{catalogue.intro}</p>
        <ul className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Preview = previews[item.name]
            return (
              <li key={item.name}>
                <PreviewCard
                  title={item.title}
                  description={item.description}
                  tags={item.tags}
                  preview={Preview && <Preview />}
                  renderLink={(props) => <Link to={`/c/${item.name}`} {...props} />}
                />
              </li>
            )
          })}
        </ul>
      </main>
      <footer className="mx-auto max-w-[1240px] px-5 pb-10 text-sm text-black/50 md:px-8">
        {catalogue.footer}
      </footer>
    </>
  )
}
