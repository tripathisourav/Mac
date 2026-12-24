import { useEffect, useState } from 'react'
import { Command } from 'cmdk'
import { useStore, LINKS, TITLES } from '../store'
import projects from '../assets/github.json'

const Spotlight = () => {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setShow((v) => !v) }
      if (e.key === 'Escape') setShow(false)
    }
    const toggle = () => setShow(true)
    window.addEventListener('keydown', key)
    window.addEventListener('spotlight', toggle)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('spotlight', toggle) }
  }, [])
  if (!show) return null

  const run = (fn) => () => { setShow(false); fn() }
  const openApp = (id) => useStore.getState().open(id)
  return (
    <div className="spotlight" onMouseDown={(e) => e.target === e.currentTarget && setShow(false)}>
      <Command label="Spotlight">
        <Command.Input autoFocus placeholder="Search apps, projects, skills…" />
        <Command.List>
          <Command.Empty>No matches. Try a skill or project name.</Command.Empty>
          <Command.Group heading="Apps">
            {Object.entries(TITLES).map(([id, title]) => <Command.Item key={id} onSelect={run(() => openApp(id))}>{title}</Command.Item>)}
          </Command.Group>
          <Command.Group heading="Projects">
            {projects.map((p) => (
              <Command.Item key={p.id} keywords={p.tags} onSelect={run(() => {
                openApp('github')
                setTimeout(() => document.getElementById(`project-${p.id}`)?.scrollIntoView({ behavior: 'smooth' }), 150)
              })}>{p.title}</Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading="Links">
            {Object.entries(LINKS).map(([name, url]) => <Command.Item key={name} onSelect={run(() => window.open(url, '_blank', 'noopener'))}>{name}</Command.Item>)}
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  )
}

export default Spotlight
