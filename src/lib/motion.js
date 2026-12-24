/**
 * Motion vocabulary — the ONLY place durations and easings live.
 * Every GSAP call spreads a token from here; CSS mirrors them as
 * `--dur-*` / `--ease-*` custom properties in `styles/tokens.scss`.
 */
export const MOTION = {
  /** Hover feedback, tooltips, dock magnification. */
  fast: { duration: 0.15, ease: 'power2.out' },
  /** Menus, spotlight, small reveals. */
  base: { duration: 0.25, ease: 'expo.out' },
  /** Layout moves, cards, dock reset. */
  slow: { duration: 0.4, ease: 'expo.out' },
  /** Window open / restore from dock. */
  window: { duration: 0.42, ease: 'expo.out' },
  /** Window close / minimize. */
  close: { duration: 0.28, ease: 'expo.in' },
  /** Playful entrances (boot logo, dock bounce). */
  spring: { duration: 0.5, ease: 'power2.out' },
  /** Boot sequence beats. */
  bootGlow: { duration: 0.6, ease: 'expo.out' },
  bootBar: { duration: 1.4, ease: 'power2.inOut' },
  bootFade: { duration: 0.3, ease: 'power1.in' },
}

/** Media query used by the reduced-motion hook and every guard. */
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/** Non-reactive check for use inside event handlers and GSAP callbacks. */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION_QUERY).matches
