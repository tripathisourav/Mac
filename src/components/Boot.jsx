import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import PropTypes from 'prop-types'
import { BOOTED_KEY } from '../lib/constants'
import { MOTION, prefersReducedMotion } from '../lib/motion'
import { sessionStore } from '../lib/storage'
import './boot.scss'

/** Seconds on the boot timeline (choreography, not durations). */
const AT_LOGO = 0.1
const AT_BAR = 0.5
const AT_FADE = 2
const AT_EXIT = 2.1

/**
 * ~2.5s boot sequence: glow, logo, progress bar, then hand-off to the desktop.
 * Click anywhere to skip. `App` skips it entirely for reduced-motion users
 * and for repeat visits in the same tab.
 *
 * @param {{ onDone: () => void }} props
 */
const Boot = ({ onDone }) => {
  const rootRef = useRef(null)
  const glowRef = useRef(null)
  const logoRef = useRef(null)
  const fillRef = useRef(null)
  const finishedRef = useRef(false)

  const finish = () => {
    if (finishedRef.current) return
    finishedRef.current = true
    sessionStore.set(BOOTED_KEY, true)
    onDone()
  }

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        finish()
        return
      }

      gsap
        .timeline({ onComplete: finish })
        .fromTo(glowRef.current, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, ...MOTION.bootGlow }, 0)
        .fromTo(logoRef.current, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, ...MOTION.spring }, AT_LOGO)
        .fromTo(fillRef.current, { scaleX: 0 }, { scaleX: 1, ...MOTION.bootBar }, AT_BAR)
        .to([logoRef.current, fillRef.current], { opacity: 0, ...MOTION.base }, AT_FADE)
        .to(glowRef.current, { opacity: 0, scale: 1.35, ...MOTION.slow }, AT_FADE)
        .to(rootRef.current, { opacity: 0, ...MOTION.bootFade }, AT_EXIT)
    },
    { scope: rootRef }
  )

  return (
    <div className="boot" ref={rootRef} onClick={finish} role="presentation">
      <div className="boot__glow" ref={glowRef} aria-hidden="true" />
      <img className="boot__logo" ref={logoRef} src="/navbar-icons/apple.svg" alt="" aria-hidden="true" />
      <div className="boot__track" aria-hidden="true">
        <i className="boot__fill" ref={fillRef} />
      </div>
    </div>
  )
}

Boot.propTypes = {
  onDone: PropTypes.func.isRequired,
}

export default Boot
