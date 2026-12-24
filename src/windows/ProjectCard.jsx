import { memo, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import PropTypes from 'prop-types'
import { MOTION, prefersReducedMotion } from '../lib/motion'
import './project-card.scss'

/** Peak tilt in degrees and image parallax in pixels — subtle, weighted. */
const MAX_TILT = 6
const PARALLAX = 12

/**
 * Project card with pointer tilt + counter-moving media.
 * GSAP `quickTo` setters keep the follow smooth and cheap (one tween per axis).
 *
 * @param {{ project: { id: number, title: string, description: string, image: string, tags: string[], repoLink: string, demoLink?: string | null } }} props
 */
const ProjectCard = memo(function ProjectCard({ project }) {
  const cardRef = useRef(null)
  const mediaRef = useRef(null)
  const tiltRef = useRef(null)

  useGSAP(
    () => {
      const card = cardRef.current
      const media = mediaRef.current
      if (!card || !media) return

      const config = { duration: MOTION.fast.duration, ease: MOTION.fast.ease, overwrite: 'auto' }
      gsap.set(media, { scale: 1.08 })
      tiltRef.current = {
        rotateX: gsap.quickTo(card, 'rotationX', config),
        rotateY: gsap.quickTo(card, 'rotationY', config),
        x: gsap.quickTo(media, 'x', config),
        y: gsap.quickTo(media, 'y', config),
      }
    },
    { scope: cardRef }
  )

  // Perspective is re-applied on every hover: the grid entrance tween clears
  // inline transforms when it finishes, and this keeps tilt consistent after it.
  const onPointerEnter = () => {
    if (cardRef.current) gsap.set(cardRef.current, { transformPerspective: 900 })
  }

  const onPointerMove = (event) => {
    const tilt = tiltRef.current
    const card = cardRef.current
    if (!tilt || !card || prefersReducedMotion()) return
    const rect = card.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    tilt.rotateX(py * -MAX_TILT)
    tilt.rotateY(px * MAX_TILT)
    tilt.x(px * -PARALLAX)
    tilt.y(py * -PARALLAX)
  }

  const onPointerLeave = () => {
    const tilt = tiltRef.current
    if (!tilt) return
    tilt.rotateX(0)
    tilt.rotateY(0)
    tilt.x(0)
    tilt.y(0)
  }

  return (
    <article
      id={`project-${project.id}`}
      className="project-card"
      ref={cardRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerEnter={onPointerEnter}
    >
      <div className="project-card__media">
        <img src={project.image} alt="" loading="lazy" draggable="false" ref={mediaRef} />
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>

        <ul className="project-card__tags">
          {project.tags.map((tag) => (
            <li className="project-card__tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>

        <div className="project-card__links">
          <a className="project-card__link" href={project.repoLink} target="_blank" rel="noreferrer">
            Repository <ArrowUpRight aria-hidden="true" />
          </a>
          {project.demoLink && (
            <a className="project-card__link" href={project.demoLink} target="_blank" rel="noreferrer">
              Live demo <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
})

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    repoLink: PropTypes.string.isRequired,
    demoLink: PropTypes.string,
  }).isRequired,
}

export default ProjectCard
