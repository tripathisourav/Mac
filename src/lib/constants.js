/**
 * Single source of truth for every piece of static app data:
 * titles, links, dock items, desktop icons and layout breakpoints.
 */

/** Menu bar (28px) plus a 2px breathing gap — windows never dock above it. */
export const NAV_HEIGHT = 30

/** Below this viewport width the desktop switches to its touch layout. */
export const MOBILE_BREAKPOINT = 700

/** sessionStorage key that remembers the boot sequence for this tab. */
export const BOOTED_KEY = 'booted'

export const OWNER = 'Sorv Tripathi'

export const NAV_MENUS = ['File', 'Window', 'Terminal']

export const LINKS = {
  Email: 'mailto:sorv@example.com',
  LinkedIn: 'https://www.linkedin.com/in/sourav-kumar-088124305/',
  Calendar: 'https://calendar.google.com',
  'Resume PDF': '/resume.pdf',
}

export const SPOTIFY_EMBED =
  'https://open.spotify.com/embed/playlist/37i9dQZF1DX0XUfTFmNBRM?utm_source=generator&theme=0'

/** Window id → title shown in the title bar, dock tooltip and Spotlight. */
export const TITLES = {
  github: 'Projects',
  note: 'Note.md',
  resume: 'Resume.pdf',
  spotify: 'Spotify',
  cli: 'sorv — zsh',
}

const DOC_ICONS = '/doc-icons'

/** @typedef {{ id: string, type: 'app' | 'link', label: string, icon: string, tone: string, href?: string }} DockItem */

const app = (id, icon, tone) => ({
  id,
  type: 'app',
  label: TITLES[id],
  icon: `${DOC_ICONS}/${icon}.svg`,
  tone,
})

const link = (id, icon, tone) => ({
  id: id.toLowerCase(),
  type: 'link',
  label: id,
  href: LINKS[id],
  icon: `${DOC_ICONS}/${icon}.svg`,
  tone,
})

/** @type {DockItem[]} */
export const DOCK_APP_ITEMS = [
  app('github', 'github', 'dark'),
  app('note', 'note', 'amber'),
  app('resume', 'pdf', 'rose'),
  app('spotify', 'spotify', 'green'),
  app('cli', 'cli', 'dark'),
]

/** @type {DockItem[]} */
export const DOCK_LINK_ITEMS = [
  link('Calendar', 'calender', 'violet'),
  link('Email', 'mail', 'violet'),
  link('LinkedIn', 'link', 'plum'),
]

export const DESKTOP_ICONS = [
  { id: 'resume', label: TITLES.resume, icon: `${DOC_ICONS}/pdf.svg` },
  { id: 'note', label: TITLES.note, icon: `${DOC_ICONS}/note.svg` },
  { id: 'github', label: TITLES.github, icon: `${DOC_ICONS}/github.svg` },
  { id: 'cli', label: 'Terminal', icon: `${DOC_ICONS}/cli.svg` },
]
