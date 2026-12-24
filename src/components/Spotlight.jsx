import { useState } from 'react'
import { Command } from 'cmdk'
import {
  AppWindow,
  CalendarDays,
  CornerDownLeft,
  FileCode2,
  FileText,
  FolderOpen,
  Link2,
  Mail,
  Music,
  Search,
  SquareTerminal,
} from 'lucide-react'
import projects from '../assets/github.json'
import { LINKS, TITLES } from '../lib/constants'
import { SPOTLIGHT_EVENT } from '../lib/events'
import { prefersReducedMotion } from '../lib/motion'
import { useOpenWindow } from '../store'
import { useEventListener } from '../hooks/useEventListener'
import { useKeyPress } from '../hooks/useKeyPress'
import './spotlight.scss'

const APP_ICONS = {
  github: FolderOpen,
  note: FileText,
  resume: FileCode2,
  spotify: Music,
  cli: SquareTerminal,
}

const LINK_ICONS = {
  Email: Mail,
  LinkedIn: Link2,
  Calendar: CalendarDays,
  'Resume PDF': FileText,
}

const APP_ENTRIES = Object.entries(TITLES)
const LINK_ENTRIES = Object.entries(LINKS)

/** Wait for the lazily-mounted Projects window before scrolling to a card. */
const PROJECT_REVEAL_DELAY = 220

/**
 * ⌘K Spotlight. Stays mounted so the shortcut works from anywhere,
 * including while a window has focus.
 */
const Spotlight = () => {
  const [isOpen, setIsOpen] = useState(false)
  const openWindow = useOpenWindow()

  useKeyPress('mod+k', () => setIsOpen((open) => !open))
  useKeyPress('escape', () => setIsOpen(false))
  useEventListener(SPOTLIGHT_EVENT, () => setIsOpen(true))

  if (!isOpen) return null

  const close = () => setIsOpen(false)
  const run = (action) => () => {
    close()
    action()
  }

  const openProject = (id) => {
    openWindow('github')
    window.setTimeout(() => {
      document.getElementById(`project-${id}`)?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'center',
      })
    }, PROJECT_REVEAL_DELAY)
  }

  return (
    <div
      className="spotlight"
      role="presentation"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <Command className="spotlight__panel" label="Spotlight search">
        <div className="spotlight__search">
          <Search className="spotlight__search-icon" aria-hidden="true" />
          <Command.Input className="spotlight__input" autoFocus placeholder="Search apps, projects, or press ⌘K…" />
        </div>

        <Command.List className="spotlight__list">
          <Command.Empty className="spotlight__empty">No matches. Try a skill or project name.</Command.Empty>

          <Command.Group className="spotlight__group" heading="Apps">
            {APP_ENTRIES.map(([id, title]) => {
              const Icon = APP_ICONS[id] ?? AppWindow
              return (
                <Command.Item key={id} className="spotlight__item" onSelect={run(() => openWindow(id))}>
                  <Icon className="spotlight__item-icon" aria-hidden="true" />
                  <span className="spotlight__item-label">{title}</span>
                </Command.Item>
              )
            })}
          </Command.Group>

          <Command.Group className="spotlight__group" heading="Projects">
            {projects.map((project) => (
              <Command.Item
                key={project.id}
                className="spotlight__item"
                keywords={project.tags}
                onSelect={run(() => openProject(project.id))}
              >
                <FolderOpen className="spotlight__item-icon" aria-hidden="true" />
                <span className="spotlight__item-label">{project.title}</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group className="spotlight__group" heading="Links">
            {LINK_ENTRIES.map(([name, href]) => {
              const Icon = LINK_ICONS[name] ?? Link2
              return (
                <Command.Item
                  key={name}
                  className="spotlight__item"
                  onSelect={run(() => window.open(href, '_blank', 'noopener,noreferrer'))}
                >
                  <Icon className="spotlight__item-icon" aria-hidden="true" />
                  <span className="spotlight__item-label">{name}</span>
                </Command.Item>
              )
            })}
          </Command.Group>
        </Command.List>

        <footer className="spotlight__footer">
          <span>
            <CornerDownLeft aria-hidden="true" /> to select
          </span>
          <span>
            <kbd>Esc</kbd> to close
          </span>
        </footer>
      </Command>
    </div>
  )
}

export default Spotlight
