/**
 * Shared DOM measurements used by window chrome animations.
 */

/**
 * Viewport-space center of a dock icon, or null when it is not mounted.
 * @param {string} id window id (matches the dock icon's `data-app`)
 * @returns {{ x: number, y: number } | null}
 */
export const getDockIconCenter = (id) => {
  const icon = document.querySelector(`[data-app="${id}"]`)
  if (!icon) return null
  const rect = icon.getBoundingClientRect()
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

/**
 * GSAP `transformOrigin` string that places a viewport point onto an element.
 * @param {Element | null} element
 * @param {{ x: number, y: number } | null} point
 * @returns {string} e.g. `'42% 88%'`
 */
export const originFromPoint = (element, point) => {
  if (!element || !point) return '50% 50%'
  const rect = element.getBoundingClientRect()
  if (!rect.width || !rect.height) return '50% 50%'
  const x = ((point.x - rect.left) / rect.width) * 100
  const y = ((point.y - rect.top) / rect.height) * 100
  return `${x}% ${y}%`
}

/**
 * Apply the theme to the document root (before first paint when called from main.jsx).
 * @param {'dark' | 'light'} theme
 */
export const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme
}
