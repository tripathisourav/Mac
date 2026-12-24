import { useRef } from 'react'
import gsap from 'gsap'
import { useStore, LINKS, TITLES, reduced } from '../store'
import './dock.scss'

const ITEMS = [
  ['github', 'github'], ['note', 'note'], ['resume', 'pdf'], ['Calendar', 'calendar', 'calender'],
  ['spotify', 'spotify'], ['Email', 'mail'], ['LinkedIn', 'link'], ['cli', 'cli'],
]

const Dock = () => {
  const wins = useStore((s) => s.wins)
  const open = useStore((s) => s.open)
  const ref = useRef(null)

  const magnify = (x) => {
    if (reduced) return
    ref.current.querySelectorAll('.icon').forEach((el) => {
      const b = el.getBoundingClientRect()
      const d = x === null ? Infinity : x - (b.left + b.width / 2)
      const k = Math.exp(-((d / 90) ** 2))
      gsap.to(el, { scale: 1 + 0.35 * k, y: -10 * k, duration: 0.15, overwrite: 'auto' })
    })
  }

  return (
    <footer className="dock" ref={ref} onMouseMove={(e) => magnify(e.clientX)} onMouseLeave={() => magnify(null)}>
      {ITEMS.map(([id, cls, file = cls]) => (
        <button key={id} data-app={id} data-tip={TITLES[id] ?? id} aria-label={TITLES[id] ?? id}
          className={`icon ${cls} ${wins[id]?.open ? 'running' : ''}`}
          onClick={() => (TITLES[id] ? open(id) : window.open(LINKS[id], '_blank', 'noopener'))}>
          <img src={`/doc-icons/${file}.svg`} alt="" />
        </button>
      ))}
    </footer>
  )
}

export default Dock
