import { useRef } from 'react'
import { Rnd } from 'react-rnd'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import PropTypes from 'prop-types'
import WindowTitleBar from './WindowTitleBar'
import { cn } from '../lib/cn'
import { MOBILE_BREAKPOINT, NAV_HEIGHT, TITLES } from '../lib/constants'
import { getDockIconCenter, originFromPoint } from '../lib/dom'
import { MOTION } from '../lib/motion'
import { useIsActiveWindow, useWindow, useWindowActions } from '../store'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useWindowSize } from '../hooks/useWindowSize'
import { useSound } from '../hooks/useSound'
import './mac-window.scss'

const MIN_WIDTH = 320
const MIN_HEIGHT = 240

/**
 * Window shell — owns geometry, stacking and the open / close / minimize /
 * maximize choreography. Chrome (traffic lights, title, drag handle) lives
 * in `WindowTitleBar`; window content is passed as children.
 *
 * @param {object} props
 * @param {string} props.windowName — store id ('github'|'note'|'resume'|'spotify'|'cli')
 * @param {React.ReactNode} props.children
 */
const MacWindow = ({ windowName, children }) => {
  const win = useWindow(windowName)
  const isActive = useIsActiveWindow(windowName)
  const { focusWindow, closeWindow, minimizeWindow, toggleMaximize, setWindowBounds } = useWindowActions()
  const { width: viewportWidth, height: viewportHeight } = useWindowSize()
  const sound = useSound()

  const panelRef = useRef(null)
  const hasRestoredRef = useRef(false)
  const hasMaximizedRef = useRef(false)

  const isMobile = viewportWidth < MOBILE_BREAKPOINT
  const isFullBleed = isMobile || win.maximized
  const isReduced = useReducedMotion()

  /** Shared "grow out of the dock icon" entrance. */
  const growFromDock = (panel, startScale) => {
    const origin = originFromPoint(panel, getDockIconCenter(windowName))
    gsap.fromTo(
      panel,
      { scale: startScale, x: 0, y: 0, opacity: 0, transformOrigin: origin },
      {
        scale: 1,
        x: 0,
        y: 0,
        opacity: 1,
        transformOrigin: origin,
        ...MOTION.window,
        clearProps: 'transform',
        overwrite: 'auto',
      }
    )
  }

  // Open (mount) — scale up from the dock icon.
  useGSAP(
    () => {
      const panel = panelRef.current
      if (!panel || isReduced) return
      growFromDock(panel, 0.6)
    },
    { scope: panelRef }
  )

  // Restore from the dock after a minimize.
  useGSAP(
    () => {
      if (!hasRestoredRef.current) {
        hasRestoredRef.current = true
        return
      }
      const panel = panelRef.current
      if (win.minimized || !panel || isReduced) return
      growFromDock(panel, 0.15)
    },
    { dependencies: [win.minimized], scope: panelRef }
  )

  // Maximize / restore — a small settle so the jump between sizes reads as motion.
  useGSAP(
    () => {
      if (!hasMaximizedRef.current) {
        hasMaximizedRef.current = true
        return
      }
      const panel = panelRef.current
      if (!panel || isReduced) return
      gsap.fromTo(panel, { scale: 0.95 }, { scale: 1, ...MOTION.slow, clearProps: 'transform', overwrite: 'auto' })
    },
    { dependencies: [win.maximized], scope: panelRef }
  )

  /** Play an exit tween, then hand control back to the store. */
  const exitTo = (vars, done) => {
    const panel = panelRef.current
    if (!panel || isReduced) {
      done()
      return
    }
    gsap.to(panel, { ...vars, opacity: 0, ...MOTION.close, overwrite: 'auto', onComplete: done })
  }

  const onClose = () => {
    sound.close()
    exitTo({ scale: 0.72, transformOrigin: 'center center' }, () => closeWindow(windowName))
  }

  const onMinimize = () => {
    const panel = panelRef.current
    const dock = getDockIconCenter(windowName)
    if (!panel || !dock || isReduced) {
      minimizeWindow(windowName)
      return
    }
    const rect = panel.getBoundingClientRect()
    exitTo(
      {
        x: dock.x - (rect.left + rect.width / 2),
        y: dock.y - (rect.top + rect.height / 2),
        scale: 0.15,
        transformOrigin: 'center center',
      },
      () => minimizeWindow(windowName)
    )
  }

  const size = isFullBleed
    ? { width: viewportWidth, height: viewportHeight - NAV_HEIGHT }
    : { width: win.width, height: win.height }
  const position = isFullBleed ? { x: 0, y: NAV_HEIGHT } : { x: win.x, y: win.y }

  return (
    <Rnd
      className="window-shell"
      size={size}
      position={position}
      minWidth={Math.min(MIN_WIDTH, viewportWidth)}
      minHeight={Math.min(MIN_HEIGHT, viewportHeight - NAV_HEIGHT)}
      bounds="window"
      disableDragging={isFullBleed}
      enableResizing={!isFullBleed}
      dragHandleClassName="window__titlebar"
      cancel=".window__dot"
      style={{ zIndex: win.z, display: win.minimized ? 'none' : undefined }}
      onMouseDown={() => focusWindow(windowName)}
      onDragStop={(_event, data) => setWindowBounds(windowName, { x: data.x, y: Math.max(NAV_HEIGHT, data.y) })}
      onResizeStop={(_event, _direction, element, _delta, pos) =>
        setWindowBounds(windowName, {
          width: element.offsetWidth,
          height: element.offsetHeight,
          x: pos.x,
          y: Math.max(NAV_HEIGHT, pos.y),
        })
      }
    >
      <div
        className={cn('window', isActive && 'is-active')}
        ref={panelRef}
        role="dialog"
        aria-label={TITLES[windowName]}
      >
        <WindowTitleBar
          windowName={windowName}
          isActive={isActive}
          onClose={onClose}
          onMinimize={onMinimize}
          onMaximize={() => toggleMaximize(windowName)}
        />
        <div className="window__content">{children}</div>
      </div>
    </Rnd>
  )
}

MacWindow.propTypes = {
  windowName: PropTypes.string.isRequired,
  children: PropTypes.node,
}

export default MacWindow
