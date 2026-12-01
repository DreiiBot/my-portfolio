import { lightOptions } from './glassLight'
import Dock from './vendor/Dock'
import type { DockItem } from './vendor/Dock'

// The page's navigation: the React Bits Dock along the top, with the Specular Button's light on every tile.
// Icons stand for the sections; each one is named in its label (shown on hover and focus) and to screen readers.

const icon = (path: string) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
)

const icons = {
  work: icon('M3 8.5h18v11H3zM8.5 8.5v-2.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v2.5M3 13.5h18'),
  about: icon('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0'),
  systems: icon('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'),
  talk: icon('M4 5.5h16v11H13l-4 3.5v-3.5H4z'),
}

type Entry = { id: string; href: string; label: string; match: string[]; icon: keyof typeof icons }

const entries: Entry[] = [
  { id: 'work', href: '#work', label: 'Work', match: ['work', 'shipped'], icon: 'work' },
  { id: 'about', href: '#about', label: 'About', match: ['about'], icon: 'about' },
  { id: 'systems', href: '#archive', label: 'Systems', match: ['archive'], icon: 'systems' },
]

export default function NavDock({ section }: { section: string }) {
  const go = (href: string) => () => {
    // The browser scrolls to it smoothly, below the page's scroll padding, and the address bar follows.
    window.location.hash = href
  }

  const items: DockItem[] = [
    ...entries.map((e) => ({
      icon: icons[e.icon],
      label: e.label,
      active: e.match.includes(section),
      onClick: go(e.href),
    })),
    { separator: true },
    { icon: icons.talk, label: 'Let’s talk', active: section === 'contact', onClick: go('#contact') },
  ]

  return (
    <nav className="nav-dock" aria-label="Sections">
      <Dock
        items={items}
        position="top"
        theme="dark"
        baseItemSize={48}
        magnification={68}
        distance={190}
        panelHeight={64}
        gap={10}
        roundness={0.62}
        accentColor="#f2b45a"
        specular={lightOptions}
      />
    </nav>
  )
}
