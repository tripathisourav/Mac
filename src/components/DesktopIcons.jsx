import { useRef, useState } from 'react'
import { DESKTOP_ICONS } from '../lib/constants'
import { cn } from '../lib/cn'
import { useOpenWindow } from '../store'
import { useEventListener } from '../hooks/useEventListener'
import { useSound } from '../hooks/useSound'
import './desktop-icons.scss'

/**
 * Desktop file icons — right-hand column, below the menu bar.
 * Single click selects, double click (or Enter) opens the matching window.
 */
const DesktopIcons = () => {
  const [selectedId, setSelectedId] = useState(null)
  const listRef = useRef(null)
  const openWindow = useOpenWindow()
  const sound = useSound()

  useEventListener(
    'pointerdown',
    (event) => {
      if (!listRef.current?.contains(event.target)) setSelectedId(null)
    },
    window
  )

  const open = (id) => {
    sound.open()
    openWindow(id)
  }

  return (
    <div className="desktop-icons" ref={listRef}>
      <h2 className="sr-only">Desktop items</h2>
      {DESKTOP_ICONS.map((icon, index) => (
        <button
          key={icon.id}
          type="button"
          className={cn('desktop-icon', selectedId === icon.id && 'is-selected')}
          style={{ '--i': index }}
          aria-label={`Open ${icon.label}`}
          onClick={() => {
            setSelectedId(icon.id)
            sound.click()
          }}
          onDoubleClick={() => open(icon.id)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') open(icon.id)
          }}
        >
          <span className="desktop-icon__art">
            <img src={icon.icon} alt="" draggable="false" />
          </span>
          <span className="desktop-icon__label truncate">{icon.label}</span>
        </button>
      ))}
    </div>
  )
}

export default DesktopIcons
