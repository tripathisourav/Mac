import MacWindow from './MacWindow'
import './spotify.scss'

const Spotify = ({ windowName }) => (
  <MacWindow windowName={windowName}>
    <div className="spotify-window">
      <div className="spotify-header">
        <span className="spotify-logo">♪</span>
        <span>Now playing · Focus playlist</span>
      </div>
      <iframe
        data-testid="embed-iframe"
        style={{ borderRadius: '12px' }}
        src="https://open.spotify.com/embed/playlist/37i9dQZF1DX0XUfTFmNBRM?utm_source=generator&theme=0"
        width="100%"
        height="352"
        frameBorder="0"
        allowFullScreen=""
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title="Spotify playlist"
      />
    </div>
  </MacWindow>
)

export default Spotify