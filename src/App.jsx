import { Suspense, lazy, useEffect, useState } from 'react'
import Boot from './components/Boot'
import ContextMenu from './components/ContextMenu'
import DesktopIcons from './components/DesktopIcons'
import Dock from './components/Dock'
import FpsMeter from './components/FpsMeter'
import Nav from './components/Nav'
import Spotlight from './components/Spotlight'
import Wallpaper from './components/Wallpaper'
import { BOOTED_KEY } from './lib/constants'
import { applyTheme } from './lib/dom'
import { prefersReducedMotion } from './lib/motion'
import { sessionStore } from './lib/storage'
import { useCloseFrontWindow, usePrefs, useStore } from './store'
import { useKeyPress } from './hooks/useKeyPress'
import './app.scss'

/** Windows are code-split — each bundle loads the first time it opens. */
const WINDOWS = {
  github: lazy(() => import('./windows/Github')),
  note: lazy(() => import('./windows/Note')),
  resume: lazy(() => import('./windows/Resume')),
  spotify: lazy(() => import('./windows/Spotify')),
  cli: lazy(() => import('./windows/Cli')),
}

/** Nothing to boot: already started this tab, or the user prefers no motion. */
const shouldSkipBoot = () => sessionStore.get(BOOTED_KEY, false) || prefersReducedMotion()

/**
 * Desktop shell: wallpaper, menu bar, desktop icons, dock, windows,
 * Spotlight and the desktop context menu.
 */
const App = () => {
  const windows = useStore((state) => state.windows)
  const { theme } = usePrefs()
  const closeFrontWindow = useCloseFrontWindow()
  const [isBooted, setIsBooted] = useState(shouldSkipBoot)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useKeyPress('alt+w', closeFrontWindow)

  return (
    <main className="app">
      <Wallpaper />

      {!isBooted && <Boot onDone={() => setIsBooted(true)} />}

      {isBooted && (
        <>
          <Nav />
          <DesktopIcons />
          <Dock />
          {Object.entries(WINDOWS).map(([id, WindowContent]) =>
            windows[id].open ? (
              <Suspense key={id} fallback={null}>
                <WindowContent windowName={id} />
              </Suspense>
            ) : null
          )}
          <Spotlight />
          <ContextMenu />
        </>
      )}

      {import.meta.env.DEV && <FpsMeter />}
    </main>
  )
}

export default App
