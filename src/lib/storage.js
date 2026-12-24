/**
 * Tiny JSON storage wrappers. Every access is guarded because
 * localStorage throws in private mode / when cookies are blocked.
 */
const createStorage = (resolve) => ({
  get(key, fallback) {
    try {
      const raw = resolve()?.getItem(key)
      return raw === null || raw === undefined ? fallback : JSON.parse(raw)
    } catch {
      /* storage blocked — fall back to the in-memory default */
      return fallback
    }
  },
  set(key, value) {
    try {
      resolve()?.setItem(key, JSON.stringify(value))
    } catch {
      /* storage blocked — preference simply isn't persisted */
    }
  },
})

/** Persistent preferences (theme, sound). */
export const localStore = createStorage(() => window.localStorage)

/** Per-tab state (boot sequence). */
export const sessionStore = createStorage(() => window.sessionStorage)
