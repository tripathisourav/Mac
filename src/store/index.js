import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'
import { createWindowSlice } from './windowSlice'
import { createPrefsSlice } from './prefsSlice'

/**
 * One store, two slices: window geometry/stacking and user preferences.
 * Components never reach into the store shape — they use the selector
 * hooks exported below.
 */
export const useStore = create((...args) => ({
  ...createWindowSlice(...args),
  ...createPrefsSlice(...args),
}))

/**
 * Store object for a single window.
 * @param {string} id window id
 */
export const useWindow = (id) => useStore((state) => state.windows[id] ?? null)

/**
 * True when this window sits on top of every other visible window.
 * @param {string} id window id
 */
export const useIsActiveWindow = (id) =>
  useStore((state) => {
    const win = state.windows[id]
    if (!win?.open || win.minimized) return false
    return Object.values(state.windows).every(
      (other) => !other.open || other.minimized || other.z <= win.z
    )
  })

/** `{ theme, sound }` — plain primitives, shallow-compared. */
export const usePrefs = () =>
  useStore(useShallow((state) => ({ theme: state.theme, sound: state.sound })))

export const useOpenWindow = () => useStore((state) => state.openWindow)
export const useCloseWindow = () => useStore((state) => state.closeWindow)
export const useFocusWindow = () => useStore((state) => state.focusWindow)
export const useCloseFrontWindow = () => useStore((state) => state.closeFrontWindow)

/** All window actions in one stable object (for components driving a window). */
export const useWindowActions = () =>
  useStore(
    useShallow((state) => ({
      openWindow: state.openWindow,
      closeWindow: state.closeWindow,
      focusWindow: state.focusWindow,
      minimizeWindow: state.minimizeWindow,
      toggleMaximize: state.toggleMaximize,
      setWindowBounds: state.setWindowBounds,
    }))
  )

/** Theme/sound mutators in one stable object. */
export const usePrefsActions = () =>
  useStore(
    useShallow((state) => ({
      setTheme: state.setTheme,
      toggleTheme: state.toggleTheme,
      setSound: state.setSound,
      toggleSound: state.toggleSound,
    }))
  )
