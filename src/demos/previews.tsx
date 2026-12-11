import { useEffect, useState } from 'react'
import type { ComponentType } from 'react'

import { PreviewCard } from '@/components/preview-card'
import { StackLoop } from '@/components/stack-loop'
import { BloomingLogo } from '@/components/blooming-logo'
import { CelebrationScene } from '@site/demos/celebration-scene'
import { RevealWords } from '@/components/reveal-words'
import { RisingWordmark } from '@/components/rising-wordmark'
import { ScrollAccordion } from '@/components/scroll-accordion'
import { StatSwap } from '@/components/stat-swap'
import { statSwapLength } from '@/lib/stat-swap'
import { statSwapContent } from '@site/data/stat-swap'
import { GlassBadge } from '@site/demos/glass-badge'
import { CurvedCarousel } from '@/components/curved-carousel'
import { LogoGrid } from '@/components/logo-grid'
import { OdometerCounter } from '@/components/odometer-counter'
import { OrbitTestimonials } from '@/components/orbit-testimonials'
import { orbitReviews } from '@site/data/orbit-reviews'
import { ProjectList } from '@/components/project-list'
import { ServiceList } from '@/components/service-list'
import { SlimScrollbar } from '@/components/slim-scrollbar'
import { TestimonialPile } from '@/components/testimonial-pile'
import { ValidationRingLoop } from '@site/demos/validation-ring-loop'
import { premotioPreviews } from '@site/demos/premotio-demos'
import { dockPreviews } from '@site/demos/dock-demos'
import { busyLabelPreviews } from '@site/demos/busy-label-demos'

function StackedCardsPreview() {
  return <StackLoop items={['01', '02', '03']} />
}

function StackLoopPreview() {
  return <StackLoop items={['A', 'B', 'C', 'D']} offset={8} />
}

// La carte elle-même, réduite, avec sa propre pile en aperçu.
function PreviewCardPreview() {
  return (
    <div className="grid h-full place-items-center overflow-hidden pt-6">
      <div className="w-[300px] [zoom:0.55]">
        <PreviewCard
          title="Votre composant"
          description="Un aperçu animé, un titre et quelques étiquettes."
          tags={['Carte', 'Lien']}
          preview={<StackLoop items={['01', '02', '03']} />}
        />
      </div>
    </div>
  )
}

function RevealWordsPreview() {
  return (
    <div className="grid h-full place-items-center px-6">
      <RevealWords
        text={'Nous imaginons.\nNous concevons.'}
        className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[0.95] font-medium tracking-[-0.05em]"
      />
    </div>
  )
}

function RisingWordmarkPreview() {
  return (
    <div className="grid h-full items-center px-6">
      <RisingWordmark text="Nemo Studio" />
    </div>
  )
}

function ServiceListPreview() {
  return (
    <div className="grid h-full items-center px-4">
      <div className="w-[250%] origin-left [zoom:0.4]">
        <ServiceList
          items={[
            {
              title: 'Création de site',
              text: 'Un site sur mesure, pensé pour le téléphone.',
              tags: ['Maquette', 'Design'],
            },
            {
              title: 'Agents vocaux IA',
              text: 'Un agent qui décroche et prend les rendez-vous.',
              tags: ['Appels', '24 h/24'],
            },
            {
              title: 'Automatisation',
              text: 'Vos outils reliés entre eux.',
              tags: ['CRM', 'Agenda'],
            },
          ]}
        />
      </div>
    </div>
  )
}

// Le vrai composant, réduit : ses cartes s'ouvrent selon leur position dans l'écran, donc aussi quand la carte
// du catalogue remonte pendant le défilement.
function ScrollAccordionPreview() {
  return (
    <div className="h-full overflow-hidden px-4 pt-4">
      <div className="w-[300%] origin-top-left [zoom:0.33]">
        <ScrollAccordion
          activeColor="#1735f9"
          items={[
            { title: 'Création de site', text: 'Un site sur mesure, pensé pour le téléphone.' },
            { title: 'Agents vocaux IA', text: 'Un agent qui décroche et prend les rendez-vous.' },
            { title: 'Automatisation', text: 'Vos outils reliés entre eux.' },
          ]}
        />
      </div>
    </div>
  )
}

function LogoGridPreview() {
  return (
    <div className="h-full overflow-hidden px-6 pt-6">
      <div className="w-[250%] origin-top-left [zoom:0.4]">
        <LogoGrid
          title="Ils nous font confiance"
          logos={[
            'Café Brume',
            'Onde',
            'Atelier Verre',
            'Nord & Fils',
            'Maison Lumen',
            'Pivot',
            'Rivage',
            'Opale',
          ].map((name) => ({ name }))}
        />
      </div>
    </div>
  )
}

// Le vrai composant, réduit : survoler la carte du catalogue range le tas.
function TestimonialPilePreview() {
  return (
    <div className="h-full overflow-hidden px-4 pt-6">
      <div className="w-[300%] origin-top-left [zoom:0.33]">
        <TestimonialPile
          title="Ils nous font confiance"
          items={[
            'Un site qui nous ressemble enfin.',
            'Une heure gagnée chaque jour.',
            'Des délais tenus.',
            'Les devis arrivent chaque semaine.',
            'Un vrai partenaire.',
          ].map((quote) => ({ quote, author: <span className="font-semibold">Exemple</span> }))}
        />
      </div>
    </div>
  )
}

function ProjectListPreview() {
  return (
    <div className="h-full overflow-hidden bg-[#0b0b0d] px-5 pt-6 text-white">
      <div className="w-[200%] origin-top-left [zoom:0.5]">
        <ProjectList
          items={[
            { title: 'Olive Chicken', client: 'Restaurant', year: '2026' },
            { title: 'Nemo Job', client: 'Application', year: '2026' },
            { title: 'Café Brume', client: 'Site vitrine', year: '2025' },
            { title: 'Atelier Verre', client: 'Boutique', year: '2025' },
          ]}
        />
      </div>
    </div>
  )
}

function CurvedCarouselPreview() {
  return (
    <div className="h-full overflow-hidden">
      <div className="w-[300%] origin-top-left [zoom:0.333]">
        <CurvedCarousel
          items={[140, 220, 25, 185, 280].map((hue, index) => ({
            title: ['Olive Chicken', 'Nemo Job', 'Café Brume', 'Atelier Verre', 'Onde'][index]!,
            description: 'Exemple',
            tone: `hsl(${hue} 40% 32%)`,
            image: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 10"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${hue} 55% 32%)"/><stop offset="1" stop-color="hsl(${hue + 50} 70% 10%)"/></linearGradient></defs><rect width="16" height="10" fill="url(#g)"/></svg>`)}`,
          }))}
        />
      </div>
    </div>
  )
}

function OdometerCounterPreview() {
  return (
    <div className="grid h-full place-items-center px-6 text-center">
      <div>
        <OdometerCounter
          value={3120}
          suffix="+"
          isReplayed
          className="text-5xl font-semibold tracking-[-0.01em]"
        />
        <p className="mt-2 text-sm opacity-70">Avis positifs</p>
      </div>
    </div>
  )
}

function SlimScrollbarPreview() {
  return (
    <div className="grid h-full place-items-center p-6">
      <SlimScrollbar
        label="Aperçu de la barre de défilement"
        insetY={8}
        className="aspect-[12/7] w-full rounded-xl bg-[#ccccca]"
      >
        {['01', '02', '03'].map((number, index) => (
          <section
            key={number}
            className={`grid aspect-[12/7] place-items-center text-4xl text-[#0b3ee9] ${index > 0 ? 'border-t border-[#0b3ee9]/40' : ''}`}
          >
            {number}
          </section>
        ))}
      </SlimScrollbar>
    </div>
  )
}

function OrbitTestimonialsPreview() {
  return <OrbitTestimonials items={orbitReviews} className="h-full rounded-none" />
}

function BloomingLogoPreview() {
  return (
    <div className="grid h-full place-items-center bg-[#090909] @container">
      <BloomingLogo name="Nemo Studio" size="12cqw" isReplayed />
    </div>
  )
}

// La scène pilotée par une horloge au lieu du défilement : elle rejoue son aller en boucle depuis le premier groupe affiché, à 1,2 écran par seconde.
function StatSwapPreview() {
  const [progress, setProgress] = useState(1.5)
  useEffect(() => {
    const length = statSwapLength(statSwapContent.sets.length)
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      setProgress((1.5 + ((now - start) / 1000) * 1.2) % length)
      frame = requestAnimationFrame(tick)
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])
  return (
    <div className="h-full overflow-hidden">
      <div className="h-[333%] w-[333%] origin-top-left [zoom:0.3]">
        <StatSwap
          {...statSwapContent}
          progress={progress}
          className="bg-[linear-gradient(180deg,#0b2230_0%,#14485a_100%)] text-white"
        >
          <GlassBadge />
        </StatSwap>
      </div>
    </div>
  )
}

function CelebrationLoaderPreview() {
  return (
    <div className="grid h-full place-items-center overflow-hidden bg-white">
      <div className="w-[200%] origin-center [zoom:0.5]">
        <CelebrationScene stageClassName="h-[15rem]" />
      </div>
    </div>
  )
}

function ValidationRingPreview() {
  return (
    <div className="grid h-full place-items-center">
      <ValidationRingLoop size={88} />
    </div>
  )
}

export const previews: Record<string, ComponentType> = {
  'stacked-cards': StackedCardsPreview,
  'reveal-words': RevealWordsPreview,
  'rising-wordmark': RisingWordmarkPreview,
  'service-list': ServiceListPreview,
  'scroll-accordion': ScrollAccordionPreview,
  'logo-grid': LogoGridPreview,
  'testimonial-pile': TestimonialPilePreview,
  'project-list': ProjectListPreview,
  'curved-carousel': CurvedCarouselPreview,
  'odometer-counter': OdometerCounterPreview,
  'orbit-testimonials': OrbitTestimonialsPreview,
  'slim-scrollbar': SlimScrollbarPreview,
  'blooming-logo': BloomingLogoPreview,
  'stat-swap': StatSwapPreview,
  'celebration-loader': CelebrationLoaderPreview,
  'validation-ring': ValidationRingPreview,
  'preview-card': PreviewCardPreview,
  'stack-loop': StackLoopPreview,
  ...premotioPreviews,
  ...dockPreviews,
  ...busyLabelPreviews,
}
