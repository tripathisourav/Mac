import { useEffect, useState } from 'react'
import './app.scss'
import Dock from './components/Dock'
import Nav from './components/Nav'
import Boot from './components/Boot'
import Wallpaper from './components/Wallpaper'
import Spotlight from './components/Spotlight'
import Github from './windows/Github'
import Note from './windows/Note'
import Resume from './windows/Resume'
import Spotify from './windows/Spotify'
import Cli from './windows/Cli'
import { useStore } from './store'

const APPS = { github: Github, note: Note, resume: Resume, spotify: Spotify, cli: Cli }

const seen = () => { try { return !!sessionStorage.getItem('booted') } catch { return false } }

const App = () => {
  const wins = useStore((s) => s.wins)
  const [booted, setBooted] = useState(seen)

  useEffect(() => {
    const onKey = (e) => {
      if (!e.altKey || e.code !== 'KeyW') return
      const { wins, close } = useStore.getState()
      const top = Object.entries(wins).filter(([, w]) => w.open && !w.min).sort((a, b) => b[1].z - a[1].z)[0]
      if (top) { e.preventDefault(); close(top[0]) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <main>
      <Wallpaper />
      {!booted && <Boot onDone={() => setBooted(true)} />}
      {booted && <>
        <Nav />
        <Dock />
        {Object.entries(APPS).map(([id, Win]) => wins[id].open && <Win key={id} windowName={id} />)}
        <Spotlight />
      </>}
    </main>
  )
}

export default App
