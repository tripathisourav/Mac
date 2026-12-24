import PropTypes from 'prop-types'
import { cn } from '../lib/cn'
import { TITLES } from '../lib/constants'
import './window-title-bar.scss'

/**
 * Sequoia-style title bar: traffic lights, centred title, drag handle.
 * Double-clicking the bar toggles maximise (wired in `MacWindow`).
 *
 * @param {object} props
 * @param {string} props.windowName — store id, used for the title
 * @param {boolean} props.isActive — active windows show coloured lights
 * @param {() => void} props.onClose
 * @param {() => void} props.onMinimize
 * @param {() => void} props.onMaximize
 */
const WindowTitleBar = ({ windowName, isActive, onClose, onMinimize, onMaximize }) => (
  <header className={cn('window__titlebar', isActive && 'is-active')} onDoubleClick={onMaximize}>
    <div className="window__dots" onDoubleClick={(event) => event.stopPropagation()}>
      <button type="button" className="window__dot window__dot--close" aria-label="Close window" onClick={onClose}>
        <span aria-hidden="true">×</span>
      </button>
      <button
        type="button"
        className="window__dot window__dot--minimize"
        aria-label="Minimize window"
        onClick={onMinimize}
      >
        <span aria-hidden="true">−</span>
      </button>
      <button
        type="button"
        className="window__dot window__dot--maximize"
        aria-label="Maximize window"
        onClick={onMaximize}
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
    <p className="window__title">{TITLES[windowName]}</p>
  </header>
)

WindowTitleBar.propTypes = {
  windowName: PropTypes.string.isRequired,
  isActive: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onMinimize: PropTypes.func.isRequired,
  onMaximize: PropTypes.func.isRequired,
}

export default WindowTitleBar
