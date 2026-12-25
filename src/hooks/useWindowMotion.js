import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { getDockIconCenter, originFromPoint } from '../lib/dom'
import { MOTION } from '../lib/motion'

/**
 * Window choreography, kept out of the shell component so `MacWindow` stays
 * focused on geometry and stacking:
 *  - open (mount): grow out of the dock icon
 *  - restore after minimize: grow out of the dock icon again
 *  - maximize / restore: a small settle
 *  - close: shrink + fade, then close the window in the store
 *  - minimize: collapse into the dock icon, then minimize in the store
 *
 * @param {object} params
 * @param {{ current: HTMLElement | null }} params.panelRef
 * @param {string} params.windowName
 * @param {{ minimized: boolean, maximized: boolean }} params.win
 * @param {boolean} params.isReduced
 * @param {() => void} params.closeWindow
 * @param {() => void} params.minimizeWindow
 * @returns {{ onClose: () => void, onMinimize: () => void }}
 */
export const useWindowMotion = ({ panelRef, windowName, win, isReduced, closeWindow, minimizeWindow }) => {
  const hasRestoredRef = useRef(false)
  const hasMaximizedRef = useRef(false)

  /** Shared "grow out of the dock icon" entrance. */
  const growFromDock = (panel, startScale) => {
    const origin = originFromPoint(panel, getDockIconCenter(windowName))
    gsap.fromTo(
      panel,
      { scale: startScale, x: 0, y: 0, opacity: 0, transformOrigin: origin },
      {
        scale: 1,
        x: 0,
        y: 0,
        opacity: 1,
        transformOrigin: origin,
        ...MOTION.window,
        clearProps: 'transform',
        overwrite: 'auto',
      }
    )
  }

  // Open (mount).
  useGSAP(
    () => {
      const panel = panelRef.current
      if (!panel || isReduced) return
      growFromDock(panel, 0.6)
    },
    { scope: panelRef }
  )

  // Restore from the dock after a minimize.
  useGSAP(
    () => {
      if (!hasRestoredRef.current) {
        hasRestoredRef.current = true
        return
      }
      const panel = panelRef.current
      if (win.minimized || !panel || isReduced) return
      growFromDock(panel, 0.15)
    },
    { dependencies: [win.minimized], scope: panelRef }
  )

  // Maximize / restore.
  useGSAP(
    () => {
      if (!hasMaximizedRef.current) {
        hasMaximizedRef.current = true
        return
      }
      const panel = panelRef.current
      if (!panel || isReduced) return
      gsap.fromTo(panel, { scale: 0.95 }, { scale: 1, ...MOTION.slow, clearProps: 'transform', overwrite: 'auto' })
    },
    { dependencies: [win.maximized], scope: panelRef }
  )

  /** Play an exit tween, then hand control back to the store. */
  const exitTo = (vars, done) => {
    const panel = panelRef.current
    if (!panel || isReduced) {
      done()
      return
    }
    gsap.to(panel, { ...vars, opacity: 0, ...MOTION.close, overwrite: 'auto', onComplete: done })
  }

  const onClose = () => exitTo({ scale: 0.72, transformOrigin: 'center center' }, closeWindow)

  const onMinimize = () => {
    const panel = panelRef.current
    const dock = getDockIconCenter(windowName)
    if (!panel || !dock || isReduced) {
      minimizeWindow()
      return
    }
    const rect = panel.getBoundingClientRect()
    exitTo(
      {
        x: dock.x - (rect.left + rect.width / 2),
        y: dock.y - (rect.top + rect.height / 2),
        scale: 0.15,
        transformOrigin: 'center center',
      },
      minimizeWindow
    )
  }

  return { onClose, onMinimize }
}
