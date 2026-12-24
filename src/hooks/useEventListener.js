import { useEffect, useRef } from 'react'

/**
 * Resolve a listener target once the effect runs.
 * Accepts an element, a ref object, a window key ('document') or nothing (window).
 */
const resolveTarget = (target) => {
  if (!target) return window
  if (typeof target === 'string') return window[target] ?? window
  if (typeof target === 'object' && 'current' in target) return target.current
  return target
}

/**
 * Subscribe to a DOM event with guaranteed cleanup.
 * The handler is stored in a ref, so callers can pass inline arrows
 * without re-subscribing on every render.
 *
 * @param {string} event — e.g. 'pointermove', 'keydown'
 * @param {(event: Event) => void} handler
 * @param {EventTarget | { current: EventTarget | null } | 'window' | 'document'} [target]
 * @param {{ passive?: boolean, capture?: boolean }} [options]
 */
export const useEventListener = (event, handler, target = window, options = {}) => {
  const { passive = false, capture = false } = options
  const handlerRef = useRef(handler)

  useEffect(() => {
    handlerRef.current = handler
  })

  useEffect(() => {
    const node = resolveTarget(target)
    if (!node?.addEventListener) return undefined

    const listener = (domEvent) => handlerRef.current(domEvent)
    node.addEventListener(event, listener, { passive, capture })
    return () => node.removeEventListener(event, listener, { passive, capture })
  }, [event, target, passive, capture])
}
