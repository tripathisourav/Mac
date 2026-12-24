import { useRef } from 'react'
import { Rnd } from 'react-rnd'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useStore, TITLES, NAV, reduced } from '../store'
import './window.scss'

gsap.registerPlugin(useGSAP)
const time = reduced ? 0 : 0.35

/** windowName: store id of the window */
const MacWindow = ({ children, windowName: id }) => {
  const win = useStore((s) => s.wins[id])
  const active = useStore((s) => Object.values(s.wins).every((w) => !w.open || w.min || w.z <= s.wins[id].z))
  const { focus, close, minimize, maximize, setBounds } = useStore.getState()
  const ref = useRef(null)

  const toDock = () => {
    const a = ref.current.getBoundingClientRect()
    const b = document.querySelector(`[data-app="${id}"]`).getBoundingClientRect()
    return { x: b.x + b.width / 2 - a.x - a.width / 2, y: b.y + b.height / 2 - a.y - a.height / 2 }
  }

  useGSAP(() => {
    if (win.min) return
    gsap.fromTo(ref.current, { scale: 0.9, opacity: 0 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: time, ease: 'power3.out' })
  }, [win.min])

  const leave = (vars, done) => gsap.to(ref.current, { ...vars, opacity: 0, duration: time, ease: 'power3.in', onComplete: () => done(id) })

  return (
    <Rnd
      bounds="window" minWidth={Math.min(320, window.innerWidth)} minHeight={240}
      size={win.max ? { width: window.innerWidth, height: window.innerHeight - NAV } : { width: win.w, height: win.h }}
      position={win.max ? { x: 0, y: NAV } : { x: win.x, y: win.y }}
      disableDragging={win.max} enableResizing={!win.max} dragHandleClassName="nav" cancel=".dots"
      style={{ zIndex: win.z, display: win.min ? 'none' : undefined }}
      onMouseDown={() => focus(id)}
      onDragStop={(e, d) => setBounds(id, { x: d.x, y: Math.max(NAV, d.y) })}
      onResizeStop={(e, dir, el, delta, pos) => setBounds(id, { w: el.offsetWidth, h: el.offsetHeight, ...pos })}>
      <div className={`window ${active ? 'active' : ''}`} ref={ref} role="dialog" aria-label={TITLES[id]}>
        <div className="nav" onDoubleClick={() => maximize(id)}>
          <div className="dots">
            <button className="dot red" aria-label="Close" onClick={() => leave({ scale: 0.9 }, close)}>×</button>
            <button className="dot yellow" aria-label="Minimize" onClick={() => leave({ ...toDock(), scale: 0.1 }, minimize)}>−</button>
            <button className="dot green" aria-label="Maximize" onClick={() => maximize(id)}>+</button>
          </div>
          <p>{TITLES[id]}</p>
        </div>
        <div className="main-content">{children}</div>
      </div>
    </Rnd>
  )
}

export default MacWindow
