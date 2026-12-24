import { useMemo } from 'react'
import { useEventListener } from './useEventListener'

/**
 * Parse `'mod+shift+k'` style combos.
 * `mod` matches Cmd on macOS and Ctrl elsewhere.
 */
const parseCombo = (combo) => {
  const parts = combo.toLowerCase().split('+')
  return {
    key: parts.pop() ?? '',
    mod: parts.includes('mod'),
    alt: parts.includes('alt'),
    shift: parts.includes('shift'),
  }
}

const comboMatches = (combo, event) => {
  const isMod = event.metaKey || event.ctrlKey
  if (combo.mod !== isMod || combo.alt !== event.altKey || combo.shift !== event.shiftKey) return false
  return event.key.toLowerCase() === combo.key || event.code.toLowerCase() === combo.key
}

/**
 * Run `handler` when a keyboard shortcut is pressed.
 *
 * @param {string | string[]} combo — e.g. 'mod+k', 'escape', 'alt+w'
 * @param {(event: KeyboardEvent) => void} handler
 */
export const useKeyPress = (combo, handler) => {
  const combos = useMemo(() => (Array.isArray(combo) ? combo : [combo]).map(parseCombo), [combo])

  useEventListener('keydown', (event) => {
    if (!combos.some((candidate) => comboMatches(candidate, event))) return
    event.preventDefault()
    handler(event)
  })
}
