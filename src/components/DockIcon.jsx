import { memo, useRef } from 'react'
import gsap from 'gsap'
import PropTypes from 'prop-types'
import { useIsActiveWindow, useOpenWindow, useStore } from '../store'
import { useSound } from '../hooks/useSound'
import { cn } from '../lib/cn'
import { MOTION, prefersReducedMotion } from '../lib/motion'

/**
 * One dock tile. Handles its own hover tooltip (CSS), running indicator,
 * open bounce (GSAP on the inner glyph so it never fights the magnify tween)
 * and click routing (app window vs. external link).
 *
 * @param {object} props
 * @param {import('../lib/constants').DockItem} props.item
 * @param {number} props.index — entrance stagger order
 */
const DockIcon = memo(function DockIcon({ item, index }) {
  const glyphRef = useRef(null)
  const windowState = useStore((state) => state.windows[item.id] ?? null)
  const isFront = useIsActiveWindow(item.id)
  const openWindow = useOpenWindow()
  const sound = useSound()

  const isOpen = Boolean(windowState?.open)
  const isMinimized = Boolean(windowState?.minimized)

  const bounce = () => {
    if (prefersReducedMotion() || !glyphRef.current) return
    gsap
      .timeline({ defaults: { overwrite: 'auto' } })
      .to(glyphRef.current, { y: -22, ...MOTION.fast, ease: 'power2.out' })
      .to(glyphRef.current, { y: 0, ...MOTION.base })
  }

  const onClick = () => {
    if (item.type === 'link') {
      sound.click()
      window.open(item.href, '_blank', 'noopener,noreferrer')
      return
    }

    const shouldBounce = !isOpen || isMinimized
    openWindow(item.id)
    if (shouldBounce) {
      sound.open()
      bounce()
    } else {
      sound.click()
    }
  }

  return (
    <button
      type="button"
      className={cn(
        'dock-icon',
        `dock-icon--${item.tone}`,
        isOpen && 'is-open',
        isFront && 'is-front'
      )}
      data-app={item.id}
      aria-label={item.label}
      style={{ '--i': index }}
      onClick={onClick}
    >
      <span className="dock-icon__glyph" ref={glyphRef}>
        <img src={item.icon} alt="" draggable="false" />
      </span>
      <span className="dock-icon__tip" aria-hidden="true">
        {item.label}
      </span>
    </button>
  )
})

DockIcon.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    type: PropTypes.oneOf(['app', 'link']).isRequired,
    label: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    tone: PropTypes.string.isRequired,
    href: PropTypes.string,
  }).isRequired,
  index: PropTypes.number.isRequired,
}

export default DockIcon
