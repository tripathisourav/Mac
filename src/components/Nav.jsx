import './nav.scss'
import DateTime from './DateTime'
import { useStore } from '../store'

const Nav = () => {
  const open = useStore((s) => s.open)
  return (
    <nav>
      <div className="left">
        <div className="apple-icon"><img src="/navbar-icons/apple.svg" alt="" /></div>
        <p><b>Sorv Tripathi</b></p>
        <button onClick={() => open('github')}>Projects</button>
        <button onClick={() => open('resume')}>Resume</button>
        <button onClick={() => open('cli')}>Terminal</button>
      </div>
      <div className="right">
        <button onClick={() => window.dispatchEvent(new Event('spotlight'))}>Search ⌘K / Ctrl K</button>
        <div className="nav-icon"><img src="/navbar-icons/wifi.svg" alt="" /></div>
        <DateTime />
      </div>
    </nav>
  )
}

export default Nav