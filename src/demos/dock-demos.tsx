import {
  BookOpenIcon,
  FileTextIcon,
  HouseIcon,
  ImageIcon,
  MailIcon,
  MessageCircleIcon,
  MoonIcon,
  MusicIcon,
  PenLineIcon,
  PhoneIcon,
  SunIcon,
  VideoIcon,
} from 'lucide-react'
import { useState, type ComponentType } from 'react'

import { CircularDockMenu } from '@/components/circular-dock-menu'
import { MacDock, type DockItem } from '@/components/mac-dock'

const icon = { size: 16, strokeWidth: 1.5 }

function ThemeIcon({ isDark }: { isDark: boolean }) {
  return (
    <span className="grid transition-[rotate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ rotate: isDark ? '180deg' : '0deg' }}>
      {isDark ? <MoonIcon {...icon} /> : <SunIcon {...icon} />}
    </span>
  )
}

function dockItems(isDark: boolean, onToggle: () => void): (DockItem | 'separator')[] {
  return [
    { label: 'Accueil', icon: <HouseIcon {...icon} />, href: '#' },
    { label: 'Journal', icon: <PenLineIcon {...icon} />, href: '#' },
    'separator',
    { label: 'Message', icon: <MessageCircleIcon {...icon} />, href: '#' },
    { label: 'Appel', icon: <PhoneIcon {...icon} />, href: '#' },
    { label: 'E-mail', icon: <MailIcon {...icon} />, href: '#' },
    'separator',
    { label: isDark ? 'Thème clair' : 'Thème sombre', icon: <ThemeIcon isDark={isDark} />, onClick: onToggle },
  ]
}

function MacDockDemo() {
  const [isDark, setIsDark] = useState(false)
  return (
    <div className={`-mx-5 grid place-items-center rounded-[2rem] px-5 py-32 transition-colors duration-300 md:-mx-12 ${isDark ? 'bg-neutral-950' : ''}`}>
      <MacDock tone={isDark ? 'dark' : 'light'} items={dockItems(isDark, () => setIsDark((value) => !value))} />
    </div>
  )
}

const menuItems = [
  { label: 'Documents', icon: <FileTextIcon /> },
  { label: 'Formations', icon: <BookOpenIcon /> },
  { label: 'Musique', icon: <MusicIcon /> },
  { label: 'Vidéos', icon: <VideoIcon /> },
  { label: 'Images', icon: <ImageIcon /> },
]

function CircularDockMenuDemo() {
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <div className="flex flex-col items-center overflow-hidden py-10">
      <p className="h-5 text-sm text-black/60">{picked ? `Choisi : ${picked}` : 'Ouvrez le menu, puis choisissez une option.'}</p>
      <CircularDockMenu items={menuItems.map((item) => ({ ...item, onSelect: () => setPicked(item.label) }))} />
    </div>
  )
}

export const dockDemos: Record<string, ComponentType> = {
  'mac-dock': MacDockDemo,
  'circular-dock-menu': CircularDockMenuDemo,
}

export const dockPreviews: Record<string, ComponentType> = {
  'mac-dock': () => (
    <div className="grid h-full place-items-center">
      <MacDock items={dockItems(false, () => {}).slice(0, 6).map((item) => (item === 'separator' ? item : { ...item, href: undefined }))} />
    </div>
  ),
  'circular-dock-menu': () => (
    <div className="relative h-full overflow-hidden">
      <div className="absolute bottom-0 left-1/2 w-[520px] origin-bottom -translate-x-[30%] scale-50">
        <CircularDockMenu items={menuItems} defaultOpen className="-mb-6" />
      </div>
    </div>
  ),
}
