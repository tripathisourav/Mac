/**
 * App-level custom events. Keeps Spotlight decoupled from the nav bar:
 * the nav only ever calls `openSpotlight()`.
 */
export const SPOTLIGHT_EVENT = 'app:spotlight'

export const openSpotlight = () => {
  window.dispatchEvent(new CustomEvent(SPOTLIGHT_EVENT))
}
