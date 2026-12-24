import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import PropTypes from 'prop-types'
import MacWindow from './MacWindow'
import ProjectCard from './ProjectCard'
import projects from '../assets/github.json'
import { MOTION, prefersReducedMotion } from '../lib/motion'
import './github.scss'

/** Stagger choreography for the card grid entrance. */
const STAGGER = 0.06
const ENTRY_DELAY = 0.15

/**
 * Projects window — responsive card grid built from `src/assets/github.json`.
 * @param {{ windowName: string }} props
 */
const Github = ({ windowName }) => {
  const gridRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !gridRef.current) return
      gsap.from(gridRef.current.querySelectorAll('.project-card'), {
        y: 20,
        opacity: 0,
        ...MOTION.slow,
        stagger: STAGGER,
        delay: ENTRY_DELAY,
        clearProps: 'all',
      })
    },
    { scope: gridRef }
  )

  return (
    <MacWindow windowName={windowName}>
      <div className="projects" ref={gridRef}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </MacWindow>
  )
}

Github.propTypes = {
  windowName: PropTypes.string.isRequired,
}

export default Github
