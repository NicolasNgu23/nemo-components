import { RotateCcwIcon, SparklesIcon } from 'lucide-react'
import { useMemo, useState, type ComponentType, type ReactNode } from 'react'

import { ArrowButton } from '@/components/arrow-button'
import { BobbingPills } from '@/components/bobbing-pills'
import { CategoryPicker } from '@/components/category-picker'
import { ChatPlayback } from '@/components/chat-playback'
import { DistortImage } from '@/components/distort-image'
import { FormatFrame } from '@/components/format-frame'
import { FormatScroll } from '@/components/format-scroll'
import { HandoffZoom } from '@/components/handoff-zoom'
import { LoaderCounter } from '@/components/loader-counter'
import { MarqueeWord } from '@/components/marquee-word'
import { PillSwitch } from '@/components/pill-switch'
import { PosterMorph } from '@/components/poster-morph'
import { PosterVortex } from '@/components/poster-vortex'
import { RevealLines } from '@/components/reveal-lines'
import { RideHeading } from '@/components/ride-heading'
import { RollLink } from '@/components/roll-link'
import { ScrollLetters } from '@/components/scroll-letters'
import { ScrollRuler } from '@/components/scroll-ruler'
import { ScrollStory, type StoryScene } from '@/components/scroll-story'
import { StepScroller } from '@/components/step-scroller'
import type { DistortMode } from '@/lib/distort-image'
import type { PosterLayoutName } from '@/lib/poster-layouts'
import { demoPosters, demoScene } from '@site/demos/posters'

const title = 'text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.05em]'
const services = ['Sites vitrines', 'Boutiques', 'Réservations', 'Automatisations', 'Agents vocaux', 'Référencement']
const formats = [
  { label: '9:16', ratio: 9 / 16 },
  { label: '4:5', ratio: 4 / 5 },
  { label: '1:1', ratio: 1 },
  { label: '16:9', ratio: 16 / 9 },
]
const gradient = 'h-full w-full bg-[linear-gradient(135deg,#1735f9,#7c8bff_55%,#f1f2f4)]'

function Replay({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex cursor-pointer items-center gap-2 text-sm text-black/60 hover:text-ink">
      <RotateCcwIcon className="size-4" />
      Rejouer
    </button>
  )
}

function MarqueeWordDemo() {
  return (
    <div className={`py-24 ${title}`}>
      Votre site, enfin <MarqueeWord word="vivant" />
    </div>
  )
}

function RideHeadingDemo() {
  return (
    <div className="-mx-5 md:-mx-12">
      <div className="h-[40vh]" />
      <RideHeading text="Un site sur mesure. Pas un (modèle) de plus." height="240vh" className="text-[clamp(3rem,12vw,10rem)] font-medium tracking-[-0.05em]" />
      <div className="h-[40vh]" />
    </div>
  )
}

function ScrollLettersDemo() {
  return (
    <div className="flex flex-col gap-[50vh] pt-[60vh] pb-[40vh]">
      <ScrollLetters text={'Nous comprenons\nvotre métier'} className={title} />
      <ScrollLetters text={'puis nous lui donnons\nune vitrine'} variant="scatter" className={title} />
    </div>
  )
}

function RevealLinesDemo() {
  const [key, setKey] = useState(0)
  return (
    <div className="flex flex-col items-start gap-8 py-24">
      <RevealLines
        key={key}
        text="On commence par écouter. Votre métier, vos clients, ce qui vous rend différent. Ensuite seulement, on dessine un site qui vous ressemble et qui donne envie de pousser la porte."
        className="max-w-[520px] text-2xl leading-snug font-medium"
      />
      <Replay onClick={() => setKey((value) => value + 1)} />
    </div>
  )
}

function RollLinkDemo() {
  return (
    <nav className="flex flex-wrap gap-8 py-24 text-2xl font-medium">
      {['Services', 'Réalisations', 'Méthode', 'Contact'].map((label) => (
        <RollLink key={label} href="#">
          {label}
        </RollLink>
      ))}
    </nav>
  )
}

function ArrowButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6 py-24">
      <ArrowButton>Démarrer un projet</ArrowButton>
      <ArrowButton skinClassName="bg-accent">Voir nos services</ArrowButton>
    </div>
  )
}

function PillSwitchDemo() {
  const [effect, setEffect] = useState(1)
  const [billing, setBilling] = useState(0)
  return (
    <div className="flex flex-col items-start gap-6 bg-muted p-10">
      <PillSwitch label="Effet" options={[{ label: 'Aucun' }, { label: 'Éclat' }, { label: 'Prisme' }, { label: 'Courbe' }]} value={effect} onChange={setEffect} />
      <PillSwitch label="Facturation" options={[{ label: 'Mensuel' }, { label: 'Annuel', badge: '−20 %' }]} value={billing} onChange={setBilling} />
    </div>
  )
}

function ScrollRulerDemo() {
  return (
    <div>
      <ScrollRuler position="box" className="-mr-5 md:-mr-12" />
      <p className="max-w-[460px] py-10 text-lg text-black/60">
        La règle est collée au bord droit de cet encadré. Scrollez pour la voir s’allonger, ou saisissez-la pour vous déplacer.
      </p>
      <div className="h-[240vh]" />
    </div>
  )
}

function CategoryPickerDemo() {
  const [value, setValue] = useState(0)
  return (
    <div className="py-16">
      <CategoryPicker items={services} value={value} onChange={setValue} className={title} />
    </div>
  )
}

const steps = [
  { title: 'Premier échange', text: 'Gratuit et sans engagement. Vos objectifs, vos délais, votre budget.' },
  { title: 'Maquette', text: 'La structure, les textes et le design, validés avant la moindre ligne de code.' },
  { title: 'Développement', text: 'Des points réguliers et des tests sur téléphone et ordinateur.' },
  { title: 'Mise en ligne', text: 'Le site en ligne, une prise en main simple, puis un suivi.' },
]

function StepScrollerDemo() {
  const [value, setValue] = useState(0)
  return (
    <div className="py-16">
      <StepScroller steps={steps} value={value} onChange={setValue} />
    </div>
  )
}

const pills = [
  { label: 'Claude', x: '20%', y: '35%', icon: <SparklesIcon className="size-4" /> },
  { label: 'ChatGPT', x: '50%', y: '62%', icon: <SparklesIcon className="size-4" /> },
  { label: 'Cursor', x: '78%', y: '38%', icon: <SparklesIcon className="size-4" /> },
]

function BobbingPillsDemo() {
  return <BobbingPills items={pills} className="h-72 bg-muted" />
}

const chatTurns = [
  { prompt: 'Ajoute nos horaires d’ouverture.', tool: 'site / modifier_page', detail: 'Accueil, bloc horaires', reply: 'Horaires ajoutés en bas de l’accueil.' },
  { prompt: 'Mets la carte du midi en avant.', tool: 'site / modifier_page', detail: 'Accueil, bandeau', reply: 'La carte du midi ouvre la page.' },
  { prompt: 'Envoie-moi un aperçu.', tool: 'site / partager', detail: 'Lien d’aperçu, 7 jours', reply: 'Lien envoyé par e-mail.' },
].map((turn, index) => ({
  ...turn,
  thumb: <span className="size-8 flex-none rounded-lg" style={{ background: ['#1735f9', '#f97316', '#10b981'][index] }} />,
}))

function ChatPlaybackDemo() {
  return (
    <div className="grid place-items-center bg-muted py-16">
      <ChatPlayback
        turns={chatTurns}
        title={
          <>
            <span className="size-5 rounded-md bg-accent" />
            Nemo Studio
          </>
        }
      />
    </div>
  )
}

function FormatFrameDemo() {
  const [value, setValue] = useState(0)
  return (
    <div className="flex flex-col items-center gap-8 py-10">
      <FormatFrame ratio={formats[value]!.ratio} className="w-full max-w-[480px]">
        <div className={gradient} />
      </FormatFrame>
      <PillSwitch label="Format" options={formats.map(({ label }) => ({ label }))} value={value} onChange={setValue} />
    </div>
  )
}

function LoaderCounterDemo() {
  const [run, setRun] = useState(0)
  const [progress, setProgress] = useState(0)
  const start = () => {
    setRun((value) => value + 1)
    setProgress(0)
    ;[0.35, 0.6, 0.85, 1].forEach((value, index) => setTimeout(() => setProgress(value), 400 + index * 500))
  }
  return (
    <div className="flex flex-col items-start gap-6 py-16">
      <button type="button" onClick={start} className="cursor-pointer rounded-full bg-ink px-5 py-3 text-sm font-medium text-white">
        Lancer le chargement
      </button>
      {run > 0 && (
        <LoaderCounter key={run} progress={progress}>
          <span className="size-12 rounded-2xl bg-accent" />
        </LoaderCounter>
      )}
    </div>
  )
}

function HandoffZoomDemo() {
  const [key, setKey] = useState(0)
  return (
    <div className="-mx-5 md:-mx-12">
      <p className="px-5 py-10 text-sm text-black/50 md:px-12">Descendez tout en bas, puis continuez à scroller.</p>
      <div className="h-[60vh]" />
      <HandoffZoom key={key} onOpen={() => setTimeout(() => setKey((value) => value + 1), 800)} className="bg-ink">
        <div className="grid h-full place-items-center bg-muted">
          <span className={title}>Votre espace</span>
        </div>
      </HandoffZoom>
    </div>
  )
}


const layouts: { label: string; name: PosterLayoutName }[] = [
  { label: 'Carrousel', name: 'carousel' },
  { label: 'Anneau', name: 'ring' },
  { label: 'Grille', name: 'grid' },
  { label: 'Mur', name: 'wall' },
  { label: 'Tambour', name: 'roll' },
  { label: 'Champ', name: 'field' },
]

function PosterMorphDemo() {
  const [value, setValue] = useState(0)
  const images = useMemo(() => demoPosters(16), [])
  return (
    <div className="grid items-center gap-6 py-10 md:grid-cols-[auto_1fr]">
      <CategoryPicker items={layouts.map(({ label }) => label)} value={value} onChange={setValue} className="text-[clamp(2rem,4vw,3.5rem)] leading-[1] font-medium tracking-[-0.05em]" />
      <PosterMorph images={images} layout={layouts[value]!.name} className="h-[520px]" />
    </div>
  )
}

function PosterVortexDemo() {
  const images = useMemo(() => demoPosters(12), [])
  return (
    <div className="relative -mx-5 h-[80vh] overflow-hidden md:-mx-8">
      <PosterVortex images={images} className="absolute inset-0" />
      <p className={`pointer-events-none relative px-5 pt-16 md:px-8 ${title}`}>
        Votre site,
        <br />
        enfin <MarqueeWord word="vivant" />
      </p>
    </div>
  )
}

const modes: { label: string; mode: DistortMode }[] = [
  { label: 'Aucun', mode: 'off' },
  { label: 'Éclat', mode: 'flare' },
  { label: 'Prisme', mode: 'prism' },
  { label: 'Courbe', mode: 'bend' },
]

function DistortImageDemo() {
  const [value, setValue] = useState(2)
  const [amount, setAmount] = useState(150)
  const image = useMemo(() => demoScene(), [])
  return (
    <div className="relative overflow-hidden rounded-3xl bg-ink">
      <DistortImage src={image} mode={modes[value]!.mode} amount={amount / 100} className="h-[560px]" />
      <div className="absolute bottom-6 left-6 flex flex-wrap items-center gap-3">
        <PillSwitch label="Effet" options={modes.map(({ label }) => ({ label }))} value={value} onChange={setValue} />
        <label className="flex h-11 items-center gap-3 rounded-full bg-white px-4 text-sm font-medium">
          Intensité
          <input type="range" min={0} max={300} value={amount} onChange={(event) => setAmount(Number(event.target.value))} className="w-28 cursor-pointer accent-ink" />
          <span className="w-12 text-right whitespace-nowrap tabular-nums">{amount} %</span>
        </label>
      </div>
    </div>
  )
}

const storyTitle = 'text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.05em]'
const storyScenes: StoryScene[] = [
  {
    layout: 'carousel',
    length: 1.2,
    place: { y: 0.4, scale: 1.25 },
    content: (
      <div className="flex h-full flex-col justify-end p-8 md:p-12">
        <p className={storyTitle}>Un site qui se raconte</p>
        <p className="mt-4 max-w-[360px] text-black/60">Scrollez, tout suit le même fil.</p>
      </div>
    ),
  },
  {
    layout: 'wall',
    place: { x: -2.2, scale: 0.85 },
    content: (
      <div className="ml-auto flex h-full max-w-[46%] flex-col justify-center p-8 md:p-12">
        <p className={storyTitle}>Tout part de votre histoire</p>
        <p className="mt-4 text-black/60">On écoute d’abord, on dessine ensuite.</p>
      </div>
    ),
  },
  {
    layout: 'trail',
    place: { y: -0.9 },
    content: (
      <div className="p-8 md:p-12">
        <p className={storyTitle}>Chaque étape s’enchaîne</p>
      </div>
    ),
  },
  {
    layout: 'ring',
    place: { x: 2, scale: 0.8 },
    content: (
      <div className="flex h-full max-w-[50%] flex-col justify-center p-8 md:p-12">
        <p className={storyTitle}>Rien n’est laissé au hasard</p>
        <p className="mt-4 text-black/60">Chaque détail bouge pour une raison.</p>
      </div>
    ),
  },
  {
    layout: 'stack',
    length: 1.3,
    place: { y: 0.3, scale: 1.4 },
    content: (
      <div className="flex h-full items-end justify-center p-8 md:p-12">
        <p className={storyTitle}>Puis on livre.</p>
      </div>
    ),
  },
]

function ScrollStoryDemo() {
  const images = useMemo(() => demoPosters(16), [])
  return (
    <div className="-mx-5 md:-mx-12">
      <ScrollStory images={images} scenes={storyScenes} />
    </div>
  )
}

const exportFormats = [
  { label: '3:4', ratio: 3 / 4 },
  { label: '4:5', ratio: 4 / 5 },
  { label: '9:16', ratio: 9 / 16 },
  { label: '1:1', ratio: 1 },
  { label: '4:3', ratio: 4 / 3 },
  { label: '16:9', ratio: 16 / 9 },
]

function FormatScrollDemo() {
  const images = useMemo(() => demoPosters(14), [])
  return (
    <div className="-mx-5 md:-mx-12">
      <div className="h-[30vh]" />
      <FormatScroll
        title={'Un seul visuel.\nTous les formats.'}
        formats={exportFormats}
        sequence={[2, 3, 5]}
        extras={[
          { label: 'Qualité', options: ['720p', '1080p', '2K', '4K'], value: 3 },
          { label: 'Images par seconde', options: ['24', '25', '30', '60'], value: 3 },
        ]}
        note="MP4 ou WebM"
        texts={['Pensé pour là où on vous regarde, réseaux, vitrines, lancements.', 'Exporté prêt à publier, jusqu’en 4K à 60 images par seconde.']}
      >
        <div className="h-full w-full bg-ink">
          <PosterMorph images={images} layout="carousel" className="h-full w-full" />
        </div>
      </FormatScroll>
    </div>
  )
}

export const premotioDemos: Record<string, ComponentType> = {
  'marquee-word': MarqueeWordDemo,
  'ride-heading': RideHeadingDemo,
  'scroll-letters': ScrollLettersDemo,
  'reveal-lines': RevealLinesDemo,
  'roll-link': RollLinkDemo,
  'arrow-button': ArrowButtonDemo,
  'pill-switch': PillSwitchDemo,
  'scroll-ruler': ScrollRulerDemo,
  'category-picker': CategoryPickerDemo,
  'step-scroller': StepScrollerDemo,
  'bobbing-pills': BobbingPillsDemo,
  'chat-playback': ChatPlaybackDemo,
  'format-frame': FormatFrameDemo,
  'loader-counter': LoaderCounterDemo,
  'handoff-zoom': HandoffZoomDemo,
  'poster-morph': PosterMorphDemo,
  'poster-vortex': PosterVortexDemo,
  'distort-image': DistortImageDemo,
  'scroll-story': ScrollStoryDemo,
  'format-scroll': FormatScrollDemo,
}

function Small({ children }: { children: ReactNode }) {
  return <div className="grid h-full place-items-center overflow-hidden px-6">{children}</div>
}

function CyclingFormat() {
  const [value, setValue] = useState(0)
  return (
    <button type="button" onClick={() => setValue((value + 1) % formats.length)} className="h-full w-full cursor-pointer">
      <FormatFrame ratio={formats[value]!.ratio} className="mx-auto h-full">
        <div className={gradient} />
      </FormatFrame>
    </button>
  )
}

function CyclingPicker() {
  const [value, setValue] = useState(0)
  return <CategoryPicker items={services.slice(0, 4)} value={value} onChange={setValue} className="text-2xl font-medium tracking-[-0.04em]" />
}

function CyclingSwitch() {
  const [value, setValue] = useState(0)
  return <PillSwitch label="Effet" options={[{ label: 'Aucun' }, { label: 'Éclat' }, { label: 'Prisme' }]} value={value} onChange={setValue} />
}

export const premotioPreviews: Record<string, ComponentType> = {
  'marquee-word': () => (
    <Small>
      <span className="text-4xl font-medium tracking-[-0.05em]">
        Enfin <MarqueeWord word="vivant" />
      </span>
    </Small>
  ),
  'ride-heading': () => (
    <Small>
      <span className="text-4xl font-medium tracking-[-0.05em] whitespace-nowrap">→ (modèle) de plus</span>
    </Small>
  ),
  'scroll-letters': () => (
    <Small>
      <ScrollLetters text={'Nous comprenons\nvotre métier'} trigger="view" className="text-3xl leading-[0.95] font-medium tracking-[-0.05em]" />
    </Small>
  ),
  'reveal-lines': () => (
    <Small>
      <RevealLines text="On commence par écouter, ensuite on dessine un site qui vous ressemble." className="text-lg font-medium" isReplayed />
    </Small>
  ),
  'roll-link': () => (
    <Small>
      <RollLink href="#" className="text-3xl font-medium">
        Survolez-moi
      </RollLink>
    </Small>
  ),
  'arrow-button': () => (
    <Small>
      <ArrowButton>Démarrer un projet</ArrowButton>
    </Small>
  ),
  'pill-switch': () => (
    <Small>
      <CyclingSwitch />
    </Small>
  ),
  'scroll-ruler': () => (
    <div className="flex h-full justify-end overflow-hidden p-6">
      <div className="h-full w-3.5 bg-[repeating-linear-gradient(to_bottom,#d4d4d8_0_1px,transparent_1px_11px)] [mask-image:linear-gradient(to_left,black_70%,transparent)]" />
    </div>
  ),
  'category-picker': () => (
    <Small>
      <CyclingPicker />
    </Small>
  ),
  'step-scroller': () => (
    <div className="overflow-hidden px-6 pt-4 [zoom:0.7]">
      <StepScrollerPreview />
    </div>
  ),
  'bobbing-pills': () => <BobbingPills items={pills} className="h-full" />,
  'chat-playback': () => (
    <div className="grid h-full place-items-center overflow-hidden [zoom:0.55]">
      <ChatPlayback turns={chatTurns} title="Nemo Studio" />
    </div>
  ),
  'format-frame': () => (
    <div className="h-full p-4">
      <CyclingFormat />
    </div>
  ),
  'loader-counter': () => (
    <Small>
      <span className="text-5xl font-medium tabular-nums">100</span>
    </Small>
  ),
  'handoff-zoom': () => (
    <div className="grid h-full place-items-center bg-ink p-6">
      <div className="h-2/3 w-2/3 rounded-xl bg-muted" />
    </div>
  ),
  'poster-morph': () => <MorphPreview />,
  'poster-vortex': () => <VortexPreview />,
  'distort-image': () => <DistortPreview />,
  'scroll-story': () => <MorphPreview layout="trail" />,
  'format-scroll': () => (
    <div className="h-full p-4">
      <CyclingFormat />
    </div>
  ),
}

function StepScrollerPreview() {
  const [value, setValue] = useState(1)
  return <StepScroller steps={steps} value={value} onChange={setValue} />
}

function MorphPreview({ layout = 'carousel' }: { layout?: PosterLayoutName }) {
  const images = useMemo(() => demoPosters(12), [])
  return <PosterMorph images={images} layout={layout} className="h-full" />
}

function VortexPreview() {
  const images = useMemo(() => demoPosters(8), [])
  return <PosterVortex images={images} count={12} className="h-full" />
}

function DistortPreview() {
  const image = useMemo(() => demoScene(), [])
  return <DistortImage src={image} mode="prism" amount={2} className="h-full" />
}
