import { useRef } from 'react'
import { Moon, Search, Sun, Volume2, VolumeX, Wifi } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import DateTime from './DateTime'
import { usePrefs, usePrefsActions } from '../store'
import { NAV_MENUS, OWNER } from '../lib/constants'
import { openSpotlight } from '../lib/events'
import { MOTION, prefersReducedMotion } from '../lib/motion'
import './nav.scss'

/** macOS menu bar: identity + menus on the left, status items on the right. */
const Nav = () => {
  const rootRef = useRef(null)
  const { theme, sound } = usePrefs()
  const { toggleTheme, toggleSound } = usePrefsActions()
  const isDark = theme === 'dark'

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from(rootRef.current, { yPercent: -100, opacity: 0, ...MOTION.slow })
    },
    { scope: rootRef }
  )

  return (
    <nav className="nav" ref={rootRef} aria-label="Menu bar">
      <div className="nav__group">
        <span className="nav__apple" aria-hidden="true">
          <img src="/navbar-icons/apple.svg" alt="" />
        </span>
        <span className="nav__name">{OWNER}</span>
        {NAV_MENUS.map((label) => (
          <button key={label} type="button" className="nav__menu">
            {label}
          </button>
        ))}
      </div>

      <div className="nav__group nav__group--right">
        <DateTime />
        <button
          type="button"
          className="nav__icon"
          aria-label={sound ? 'Mute interface sounds' : 'Enable interface sounds'}
          aria-pressed={sound}
          onClick={toggleSound}
        >
          {sound ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
        </button>
        <button
          type="button"
          className="nav__icon"
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={toggleTheme}
        >
          {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </button>
        <span className="nav__icon nav__icon--static" aria-hidden="true">
          <Wifi />
        </span>
        <button type="button" className="nav__icon" aria-label="Open Spotlight search" onClick={openSpotlight}>
          <Search aria-hidden="true" />
        </button>
      </div>
    </nav>
  )
}

export default Nav
