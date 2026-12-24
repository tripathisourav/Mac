import { useSyncExternalStore } from 'react'
import { REDUCED_MOTION_QUERY } from '../lib/motion'

const subscribe = (onChange) => {
  const query = window.matchMedia(REDUCED_MOTION_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const getSnapshot = () => window.matchMedia(REDUCED_MOTION_QUERY).matches

/** Reactive `prefers-reduced-motion` flag for render-time decisions. */
export const useReducedMotion = () => useSyncExternalStore(subscribe, getSnapshot)
