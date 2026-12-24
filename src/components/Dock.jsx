import { useCallback, useEffect, useRef } from 'react'
import gsap from 'gsap'
import DockIcon from './DockIcon'
import { DOCK_APP_ITEMS, DOCK_LINK_ITEMS } from '../lib/constants'
import { isLowPower } from '../lib/device'
import { MOTION, prefersReducedMotion } from '../lib/motion'
import { useEventListener } from '../hooks/useEventListener'
import './dock.scss'

/** Magnification field: spread (px), lift (px) and peak extra scale. */
const FIELD = { spread: 80, lift: 12, scale: 0.4 }

const isStill = () => prefersReducedMotion() || isLowPower()

/**
 * macOS-style dock. Icon magnification is rAF-throttled so it costs at most
 * one GSAP tick per frame, regardless of how fast the pointer moves.
 */
const Dock = () => {
  const dockRef = useRef(null)
  const rafRef = useRef(0)

  const magnify = useCallback((clientX) => {
    if (isStill() || !dockRef.current || rafRef.current) return

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0
      dockRef.current?.querySelectorAll('.dock-icon').forEach((icon) => {
        const rect = icon.getBoundingClientRect()
        const distance = clientX - (rect.left + rect.width / 2)
        const influence = Math.exp(-(distance * distance) / (FIELD.spread * FIELD.spread))
        gsap.to(icon, {
          scale: 1 + FIELD.scale * influence,
          y: -FIELD.lift * influence,
          ...MOTION.fast,
          overwrite: 'auto',
        })
      })
    })
  }, [])

  const reset = useCallback(() => {
    if (!dockRef.current) return
    dockRef.current.querySelectorAll('.dock-icon').forEach((icon) => {
      gsap.to(icon, { scale: 1, y: 0, ...MOTION.slow, overwrite: 'auto' })
    })
  }, [])

  useEventListener('pointermove', (event) => magnify(event.clientX), dockRef)
  useEventListener('pointerleave', reset, dockRef)

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  const linkOffset = DOCK_APP_ITEMS.length + 1

  return (
    <footer className="dock" ref={dockRef} aria-label="Dock">
      {DOCK_APP_ITEMS.map((item, index) => (
        <DockIcon key={item.id} item={item} index={index} />
      ))}
      <span className="dock__divider" aria-hidden="true" />
      {DOCK_LINK_ITEMS.map((item, index) => (
        <DockIcon key={item.id} item={item} index={linkOffset + index} />
      ))}
    </footer>
  )
}

export default Dock
