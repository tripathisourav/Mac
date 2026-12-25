import { useRef } from 'react'
import { Rnd } from 'react-rnd'
import PropTypes from 'prop-types'
import WindowTitleBar from './WindowTitleBar'
import { cn } from '../lib/cn'
import { MOBILE_BREAKPOINT, NAV_HEIGHT, TITLES } from '../lib/constants'
import {
  useCloseWindow,
  useFocusWindow,
  useIsActiveWindow,
  useMinimizeWindow,
  useSetWindowBounds,
  useToggleMaximize,
  useWindow,
} from '../store'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useWindowSize } from '../hooks/useWindowSize'
import { useSound } from '../hooks/useSound'
import { useWindowMotion } from '../hooks/useWindowMotion'
import './mac-window.scss'

const MIN_WIDTH = 320
const MIN_HEIGHT = 240

/**
 * Window shell — owns geometry, stacking and chrome wiring. The open / close /
 * minimize / maximize choreography lives in `useWindowMotion`; chrome (traffic
 * lights, title, drag handle) lives in `WindowTitleBar`.
 *
 * @param {object} props
 * @param {string} props.windowName — store id ('github'|'note'|'resume'|'spotify'|'cli')
 * @param {React.ReactNode} props.children
 */
const MacWindow = ({ windowName, children }) => {
  const win = useWindow(windowName)
  const isActive = useIsActiveWindow(windowName)
  const focusWindow = useFocusWindow()
  const closeWindow = useCloseWindow()
  const minimizeWindow = useMinimizeWindow()
  const toggleMaximize = useToggleMaximize()
  const setWindowBounds = useSetWindowBounds()
  const { width: viewportWidth, height: viewportHeight } = useWindowSize()
  const sound = useSound()
  const isReduced = useReducedMotion()

  const panelRef = useRef(null)

  const { onClose, onMinimize } = useWindowMotion({
    panelRef,
    windowName,
    win,
    isReduced,
    closeWindow: () => {
      sound.close()
      closeWindow(windowName)
    },
    minimizeWindow: () => minimizeWindow(windowName),
  })

  const isMobile = viewportWidth < MOBILE_BREAKPOINT
  const isFullBleed = isMobile || win.maximized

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
