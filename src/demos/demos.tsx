import { RotateCcwIcon } from 'lucide-react'
import { useState, type ComponentType } from 'react'

import { PreviewCard } from '@/components/preview-card'
import { StackLoop } from '@/components/stack-loop'
import { BloomingLogo } from '@/components/blooming-logo'
import { CelebrationScene } from '@site/demos/celebration-scene'
import { CurvedCarousel } from '@/components/curved-carousel'
import { LogoGrid } from '@/components/logo-grid'
import { OdometerCounter } from '@/components/odometer-counter'
import { OrbitTestimonials } from '@/components/orbit-testimonials'
import { orbitReviews } from '@site/data/orbit-reviews'
import { ProjectList } from '@/components/project-list'
import { RevealWords } from '@/components/reveal-words'
import { RisingWordmark } from '@/components/rising-wordmark'
import { ScrollAccordion } from '@/components/scroll-accordion'
import { ServiceList } from '@/components/service-list'
import { SlimScrollbar } from '@/components/slim-scrollbar'
import { StackedCards } from '@/components/stacked-cards'
import { StatSwap } from '@/components/stat-swap'
import { statSwapContent } from '@site/data/stat-swap'
import { GlassBadge } from '@site/demos/glass-badge'
import { TestimonialPile } from '@/components/testimonial-pile'
import { ValidationRingLoop } from '@site/demos/validation-ring-loop'
import { premotioDemos } from '@site/demos/premotio-demos'
import { dockDemos } from '@site/demos/dock-demos'
import { busyLabelDemos } from '@site/demos/busy-label-demos'

function StackedCardsDemo() {
  return (
    <div className="pb-24">
      <StackedCards
        items={[
          {
            title: 'Premier échange',
            text: 'Gratuit et sans engagement. Vos objectifs, vos délais, votre budget.',
          },
          {
            title: 'Maquette',
            text: 'La structure, les textes et le design, validés avant la moindre ligne de code.',
          },
          {
            title: 'Développement',
            text: 'Des points réguliers et des tests sur téléphone et ordinateur.',
          },
          {
            title: 'Mise en ligne et suivi',
            text: 'La mise en ligne, une prise en main simple, puis un suivi.',
          },
        ]}
      />
    </div>
  )
}

function RevealWordsDemo() {
  return (
    <div className="py-24">
      <RevealWords
        as="h2"
        text={'Nous imaginons.\nNous concevons.\nNous développons.'}
        className="text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] font-medium tracking-[-0.05em]"
      />
    </div>
  )
}

function RisingWordmarkDemo() {
  return (
    <div className="py-24">
      <RisingWordmark text="Nemo Studio" />
    </div>
  )
}

function ServiceListDemo() {
  return (
    <div className="py-16">
      <ServiceList
        items={[
          {
            title: 'Création de site',
            text: 'Un site sur mesure, de la maquette à la mise en ligne, pensé pour le téléphone et pour Google.',
            tags: ['Maquette', 'Développement', 'Référencement'],
          },
          {
            title: 'Refonte de site',
            text: 'Votre site actuel, plus rapide, plus clair et plus moderne, sans perdre ce qui marche déjà.',
            tags: ['Audit', 'Design', 'Vitesse'],
          },
          {
            title: 'Agents vocaux IA',
            text: 'Un agent qui décroche, répond, qualifie les demandes et prend les rendez-vous, jour et nuit.',
            tags: ['Appels', 'Rendez-vous', '24 h/24'],
          },
          {
            title: 'Automatisation des tâches',
            text: 'Vos outils reliés entre eux, agenda, emails, CRM ou caisse, pour en finir avec les saisies en double.',
            tags: ['Workflows', 'CRM', 'Agenda'],
          },
          {
            title: 'Hébergement et maintenance',
            text: 'Hébergement, mises à jour, sauvegardes et petites modifications, longtemps après la mise en ligne.',
            tags: ['Hébergement', 'Mises à jour', 'Support'],
          },
        ]}
      />
    </div>
  )
}

function Rings({ hue }: { hue: number }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `radial-gradient(circle at 60% 120%, hsl(${hue} 90% 60% / 0.55) 0 18%, hsl(${hue} 90% 60% / 0.32) 18% 30%, hsl(${hue} 90% 60% / 0.18) 30% 44%, hsl(${hue} 90% 60% / 0.08) 44% 60%, transparent 60%)`,
      }}
    />
  )
}

function ScrollAccordionDemo() {
  return (
    <div className="mx-auto max-w-[1000px] py-16">
      <ScrollAccordion
        activeColor="#1735f9"
        items={[
          {
            title: 'Création de site',
            text: 'Un site sur mesure, de la maquette à la mise en ligne, pensé pour le téléphone et pour Google.',
            href: '#',
            visual: <Rings hue={200} />,
          },
          {
            title: 'Refonte de site',
            text: 'Votre site actuel, plus rapide, plus clair et plus moderne, sans perdre ce qui marche déjà.',
            href: '#',
            visual: <Rings hue={250} />,
          },
          {
            title: 'Agents vocaux IA',
            text: 'Un agent qui décroche, répond, qualifie les demandes et prend les rendez-vous, jour et nuit.',
            href: '#',
            visual: <Rings hue={180} />,
          },
          {
            title: 'Automatisation des tâches',
            text: 'Vos outils reliés entre eux, agenda, emails, CRM ou caisse, pour en finir avec les saisies en double.',
            href: '#',
            visual: <Rings hue={220} />,
          },
          {
            title: 'Hébergement et maintenance',
            text: 'Hébergement, mises à jour, sauvegardes et petites modifications, longtemps après la mise en ligne.',
            href: '#',
            visual: <Rings hue={260} />,
          },
        ]}
      />
    </div>
  )
}

const demoLogos = [
  'Café Brume',
  'Onde',
  'Atelier Verre',
  'Nord & Fils',
  'Maison Lumen',
  'Studio Hêtre',
  'Pivot',
  'Les Halles 9',
  'Rivage',
  'Ferme Ardent',
  'Opale',
  'Bureau Sable',
].map((name) => ({ name }))

function LogoGridDemo() {
  return (
    <div className="pt-[60vh] pb-[40vh]">
      <LogoGrid
        title="Ils nous font confiance"
        logos={demoLogos}
        className="mx-auto max-w-[1008px] px-6"
      />
    </div>
  )
}

const demoTestimonials = [
  {
    quote:
      'Pendant trois mois, l’équipe n’a travaillé que sur notre site. On avait l’impression d’avoir un développeur à nous.',
    author: 'Claire Martin, Maison Lumen',
  },
  {
    quote:
      'La réservation en ligne a remplacé la moitié de nos appels. Le site est rapide et nos clients le trouvent tout de suite.',
    author: 'Karim Benali, Café Brume',
  },
  {
    quote:
      'Ils ont compris notre métier avant de proposer quoi que ce soit. L’outil d’IA nous fait gagner une heure par jour.',
    author: 'Sophie Laurent, Onde',
  },
  {
    quote:
      'Des échanges simples, des délais tenus et un résultat au-delà de ce qu’on imaginait au premier rendez-vous.',
    author: 'Julien Morel, Atelier Verre',
  },
  {
    quote:
      'Le nouveau site nous ressemble enfin. Les demandes de devis arrivent maintenant chaque semaine.',
    author: 'Inès Garnier, Nord & Fils',
  },
].map((item) => ({
  quote: item.quote,
  author: <span className="text-sm font-semibold">{item.author}</span>,
}))

function TestimonialPileDemo() {
  return (
    <div className="px-6 pt-[40vh] pb-[30vh]">
      <TestimonialPile title="Ils nous font confiance" items={demoTestimonials} />
    </div>
  )
}

const demoProjects = [
  { title: 'Olive Chicken', client: 'Restaurant', year: '2026', hue: 140 },
  { title: 'Nemo Job', client: 'Application', year: '2026', hue: 230 },
  { title: 'Café Brume', client: 'Site vitrine', year: '2025', hue: 30 },
  { title: 'Atelier Verre', client: 'Boutique en ligne', year: '2025', hue: 190 },
  { title: 'Nord & Fils', client: 'Refonte', year: '2025', hue: 0 },
  { title: 'Onde', client: 'Agent vocal IA', year: '2024', hue: 270 },
].map((item) => ({
  title: item.title,
  client: item.client,
  year: item.year,
  href: '#',
  media: (
    <div
      style={{
        background: `linear-gradient(135deg, hsl(${item.hue} 60% 35%), hsl(${item.hue + 40} 70% 12%))`,
      }}
    >
      <Rings hue={item.hue} />
    </div>
  ),
}))

function ProjectListDemo() {
  return (
    <div className="bg-[#0b0b0d] px-6 py-[30vh] text-white">
      <ProjectList items={demoProjects} className="mx-auto max-w-[920px]" />
    </div>
  )
}

// Visuel de démo en SVG : un dégradé et des cercles, pour que chaque projet ait son image.
function posterImage(hue: number) {
  const rings = [0.55, 0.32, 0.18, 0.08]
    .map(
      (alpha, index) =>
        `<circle cx="960" cy="1150" r="${260 + index * 170}" fill="none" stroke="hsl(${hue} 90% 65%)" stroke-opacity="${alpha}" stroke-width="90"/>`,
    )
    .join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 55% 32%)"/><stop offset="1" stop-color="hsl(${hue + 50} 70% 10%)"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#g)"/>${rings}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const demoFeatured = [
  {
    title: 'Olive Chicken',
    tag: 'Restaurant',
    description: 'Commande en ligne et réservations pour un restaurant de poulet frit coréen.',
    hue: 140,
    tone: '#3f6b2a',
  },
  {
    title: 'Nemo Job',
    tag: 'Application',
    description: 'Une veille d’offres d’emploi qui adapte le CV à chaque annonce.',
    hue: 220,
    tone: '#2c5c9a',
  },
  {
    title: 'Café Brume',
    tag: 'Site vitrine',
    description: 'Un site rapide qui donne envie de pousser la porte.',
    hue: 25,
    tone: '#8a4a22',
  },
  {
    title: 'Atelier Verre',
    tag: 'Boutique',
    description: 'Une boutique en ligne pour des pièces soufflées à la main.',
    hue: 185,
    tone: '#1f6a6a',
  },
  {
    title: 'Onde',
    tag: 'Agent IA',
    description: 'Un agent vocal qui prend les rendez-vous à toute heure.',
    hue: 280,
    tone: '#5a3a8a',
  },
].map((item) => ({
  title: item.title,
  tag: item.tag,
  badge: 'À la une',
  description: item.description,
  href: '#',
  cta: 'Voir le projet',
  tone: item.tone,
  image: posterImage(item.hue),
}))

function CurvedCarouselDemo() {
  return <CurvedCarousel items={demoFeatured} />
}

function OdometerCounterDemo() {
  const stats = [
    { value: 48, prefix: '', suffix: '', label: 'Projets livrés' },
    { value: 3120, prefix: '', suffix: '+', label: 'Avis positifs' },
    { value: 125000, prefix: '', suffix: '\u00a0€', label: 'Chiffre généré' },
  ]
  return (
    <div className="grid gap-12 py-24 text-center sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label}>
          <OdometerCounter
            value={stat.value}
            prefix={stat.prefix}
            suffix={stat.suffix}
            separator={stat.value >= 10000 ? '\u202f' : ','}
            className="text-5xl font-semibold tracking-[-0.01em]"
          />
          <p className="mt-3 text-sm opacity-70">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}

const scrollSections = ['Découverte', 'Maquette', 'Mise en ligne']

function SlimScrollbarDemo() {
  return (
    <div className="py-16">
      <SlimScrollbar
        label="Les étapes du projet"
        className="mx-auto aspect-[12/7] w-full max-w-[1200px] rounded-[24px] bg-[#ccccca]"
      >
        {scrollSections.map((title, index) => (
          <section
            key={title}
            className={`grid aspect-[12/7] place-items-center text-[clamp(2.5rem,8vw,6.5rem)] leading-none tracking-[-0.02em] text-[#0b3ee9] ${index > 0 ? 'border-t border-[#0b3ee9]/40' : ''}`}
          >
            <h3>{title}</h3>
          </section>
        ))}
      </SlimScrollbar>
    </div>
  )
}

function OrbitTestimonialsDemo() {
  return <OrbitTestimonials items={orbitReviews} />
}

function BloomingLogoDemo() {
  const [round, setRound] = useState(0)
  return (
    <div className="relative grid aspect-[16/9] place-items-center overflow-hidden rounded-[24px] bg-[#090909] @container">
      <BloomingLogo key={round} name="Nemo Studio" size="10.625cqw" isReplayed />
      <button
        type="button"
        onClick={() => setRound((value) => value + 1)}
        className="absolute right-4 bottom-4 flex cursor-pointer items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/80 transition-colors hover:bg-white/20"
      >
        <RotateCcwIcon className="size-4" aria-hidden="true" />
        Rejouer
      </button>
    </div>
  )
}

function StatSwapDemo() {
  return (
    <div className="-mx-5 py-0 md:-mx-12">
      <StatSwap
        {...statSwapContent}
        className="bg-[linear-gradient(180deg,#0b2230_0%,#14485a_100%)] text-white"
      >
        <GlassBadge />
      </StatSwap>
    </div>
  )
}

function CelebrationLoaderDemo() {
  return (
    <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-[24px] bg-white px-6 shadow-[0_1px_0_rgb(0_0_0/0.04)]">
      <CelebrationScene />
    </div>
  )
}

function ValidationRingDemo() {
  return (
    <div className="grid gap-10 py-16 sm:grid-cols-2">
      {(['success', 'error'] as const).map((result) => (
        <div key={result} className="flex flex-col items-center gap-4">
          <ValidationRingLoop result={result} size={96} />
          <p className="text-sm text-black/60">
            {result === 'success' ? 'Paiement accepté' : 'Paiement refusé'}
          </p>
        </div>
      ))}
    </div>
  )
}

function PreviewCardDemo() {
  return (
    <ul className="grid gap-4 py-10 md:grid-cols-2">
      <li>
        <PreviewCard
          href="#"
          title="Accompagnement"
          description="Quatre étapes, du premier échange à la mise en ligne. Survolez puis appuyez sur la carte."
          tags={['Méthode', 'Étapes']}
          preview={<StackLoop items={['01', '02', '03', '04']} />}
        />
      </li>
      <li>
        <PreviewCard
          href="#"
          title="Sans aperçu"
          description="Le cadre du haut disparaît quand rien ne lui est donné, la carte garde ses effets."
          tags={['Texte seul']}
        />
      </li>
    </ul>
  )
}

function StackLoopDemo() {
  return (
    <div className="grid gap-4 py-10 sm:grid-cols-2">
      <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#f1f2f4]">
        <StackLoop items={['01', '02', '03']} />
      </div>
      <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#0b0b0d]">
        <StackLoop
          items={['Brief', 'Maquette', 'Code', 'En ligne']}
          offset={8}
          scaleStep={0.05}
          cardClassName="!border-white/10 !bg-[#1a1a1f] text-white [&>span:first-child]:text-lg"
        />
      </div>
    </div>
  )
}

export const demos: Record<string, ComponentType> = {
  'stacked-cards': StackedCardsDemo,
  'reveal-words': RevealWordsDemo,
  'rising-wordmark': RisingWordmarkDemo,
  'service-list': ServiceListDemo,
  'scroll-accordion': ScrollAccordionDemo,
  'logo-grid': LogoGridDemo,
  'testimonial-pile': TestimonialPileDemo,
  'project-list': ProjectListDemo,
  'curved-carousel': CurvedCarouselDemo,
  'odometer-counter': OdometerCounterDemo,
  'orbit-testimonials': OrbitTestimonialsDemo,
  'slim-scrollbar': SlimScrollbarDemo,
  'blooming-logo': BloomingLogoDemo,
  'stat-swap': StatSwapDemo,
  'celebration-loader': CelebrationLoaderDemo,
  'validation-ring': ValidationRingDemo,
  'preview-card': PreviewCardDemo,
  'stack-loop': StackLoopDemo,
  ...premotioDemos,
  ...dockDemos,
  ...busyLabelDemos,
}
