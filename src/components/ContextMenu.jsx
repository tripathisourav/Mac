import { useLayoutEffect, useRef, useState } from 'react'
import { FileText, RotateCw, SquareTerminal, SunMoon, Volume2, VolumeX, X } from 'lucide-react'
import { useCloseFrontWindow, useOpenWindow, usePrefs, usePrefsActions } from '../store'
import { useEventListener } from '../hooks/useEventListener'
import { useKeyPress } from '../hooks/useKeyPress'
import './context-menu.scss'

const EDGE_MARGIN = 8

/** Right-clicks inside these surfaces belong to the app, not the desktop. */
const APP_SURFACES = '.window, .dock, .nav, .spotlight'

/**
 * Desktop context menu. Opens on right-click anywhere on the wallpaper,
 * flips itself away from the viewport edges, closes on outside press / Esc.
 */
const ContextMenu = () => {
  const [position, setPosition] = useState(null)
  const menuRef = useRef(null)
  const openWindow = useOpenWindow()
  const closeFrontWindow = useCloseFrontWindow()
  const { theme, sound } = usePrefs()
  const { toggleTheme, toggleSound } = usePrefsActions()

  useEventListener('contextmenu', (event) => {
    event.preventDefault()
    const target = event.target
    if (target instanceof Element && target.closest(APP_SURFACES)) {
      setPosition(null)
      return
    }
    setPosition({ x: event.clientX, y: event.clientY })
  })

  useEventListener('pointerdown', (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) setPosition(null)
  })

  useKeyPress('escape', () => setPosition(null))

  // Position with a compositor-only transform and keep the panel on screen.
  useLayoutEffect(() => {
    const menu = menuRef.current
    if (!position || !menu) return
    const maxX = window.innerWidth - menu.offsetWidth - EDGE_MARGIN
    const maxY = window.innerHeight - menu.offsetHeight - EDGE_MARGIN
    const x = Math.max(EDGE_MARGIN, Math.min(position.x, maxX))
    const y = Math.max(EDGE_MARGIN, Math.min(position.y, maxY))
    menu.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }, [position])

  if (!position) return null

  const items = [
    { id: 'terminal', label: 'Open Terminal', Icon: SquareTerminal, run: () => openWindow('cli') },
    { id: 'note', label: 'Open Note.md', Icon: FileText, run: () => openWindow('note') },
    { id: 'divider-1', divider: true },
    {
      id: 'theme',
      label: theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme',
      Icon: SunMoon,
      run: toggleTheme,
    },
    {
      id: 'sound',
      label: sound ? 'Mute Interface Sounds' : 'Unmute Interface Sounds',
      Icon: sound ? Volume2 : VolumeX,
      run: toggleSound,
    },
    { id: 'divider-2', divider: true },
    { id: 'close', label: 'Close Front Window', Icon: X, shortcut: '⌥W', run: closeFrontWindow },
    { id: 'reload', label: 'Reload Desktop', Icon: RotateCw, run: () => window.location.reload() },
  ]

  const pick = (action) => () => {
    setPosition(null)
    action()
  }

  return (
    <div className="context-menu" ref={menuRef} role="menu" aria-label="Desktop menu">
      <div className="context-menu__panel">
        {items.map(({ id, label, Icon, shortcut, divider, run }) =>
          divider ? (
            <span key={id} className="context-menu__divider" role="separator" />
          ) : (
            <button key={id} type="button" role="menuitem" className="context-menu__item" onClick={pick(run)}>
              <Icon className="context-menu__icon" aria-hidden="true" />
              <span className="context-menu__label">{label}</span>
              {shortcut && <kbd className="context-menu__shortcut">{shortcut}</kbd>}
            </button>
          )
        )}
      </div>
    </div>
  )
}

export default ContextMenu
