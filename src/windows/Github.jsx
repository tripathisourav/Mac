import MacWindow from './MacWindow'
import projects from '../assets/github.json'
import { reduced } from '../store'
import './github.scss'

const tilt = (e) => {
  if (reduced) return
  const el = e.currentTarget, b = el.getBoundingClientRect()
  const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5
  el.style.transform = `perspective(800px) rotateX(${y * 12}deg) rotateY(${x * -12}deg)`
}

const Github = ({ windowName }) => (
  <MacWindow windowName={windowName}>
    <div className="cards">
      {projects.map((p) => (
        <article className="card" id={`project-${p.id}`} key={p.id} onMouseMove={tilt} onMouseLeave={(e) => { e.currentTarget.style.transform = '' }}>
          <img src={p.image} alt="" loading="lazy" />
          <h1>{p.title}</h1>
          <p className="description">{p.description}</p>
          <div className="tags">{p.tags.map((t) => <p className="tag" key={t}>{t}</p>)}</div>
          <div className="urls">
            <a href={p.repoLink} target="_blank" rel="noreferrer">Repository</a>
            {p.demoLink && <a href={p.demoLink} target="_blank" rel="noreferrer">Live demo</a>}
          </div>
        </article>
      ))}
    </div>
  </MacWindow>
)

export default Github
