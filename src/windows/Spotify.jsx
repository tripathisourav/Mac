import { Music } from 'lucide-react'
import PropTypes from 'prop-types'
import MacWindow from './MacWindow'
import { SPOTIFY_EMBED } from '../lib/constants'
import './spotify.scss'

/**
 * Spotify window — a small "now playing" header above the official embed.
 * @param {{ windowName: string }} props
 */
const Spotify = ({ windowName }) => (
  <MacWindow windowName={windowName}>
    <div className="spotify">
      <header className="spotify__header">
        <span className="spotify__badge" aria-hidden="true">
          <Music />
        </span>
        <span className="spotify__meta">
          <span className="spotify__eyebrow">Now playing</span>
          <span className="spotify__title">Focus playlist</span>
        </span>
      </header>
      <iframe
        className="spotify__frame"
        src={SPOTIFY_EMBED}
        title="Spotify playlist"
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    </div>
  </MacWindow>
)

Spotify.propTypes = {
  windowName: PropTypes.string.isRequired,
}

export default Spotify
