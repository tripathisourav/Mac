import { MOBILE_BREAKPOINT, TITLES } from '../lib/constants'

/**
 * Every window starts closed with a sensible cascade offset.
 * Bounds are stored in viewport pixels; `mac-window.scss` turns them into
 * react-rnd props.
 */
const createInitialWindows = () => {
  const isMobile = window.innerWidth < MOBILE_BREAKPOINT
  const height = Math.min(window.innerHeight - 150, 580)

  return Object.fromEntries(
    Object.keys(TITLES).map((id, index) => {
      const width = isMobile ? window.innerWidth : Math.max(480, window.innerWidth * 0.42)
      return [
        id,
        {
          open: false,
          minimized: false,
          maximized: false,
          z: 10,
          width: Math.round(width),
          height: Math.round(height),
          x: isMobile ? 0 : 96 + index * 44,
          y: 48 + index * 26,
        },
      ]
    })
  )
}

export const createWindowSlice = (set, get) => {
  const patchWindow = (id, changes) =>
    set((state) => ({
      windows: { ...state.windows, [id]: { ...state.windows[id], ...changes } },
    }))

  const bringToFront = (id, changes = {}) =>
    set((state) => {
      const z = state.topZ + 1
      return {
        topZ: z,
        windows: { ...state.windows, [id]: { ...state.windows[id], ...changes, z } },
      }
    })

  return {
    windows: createInitialWindows(),
    topZ: 10,

    /** Open (or restore) a window and raise it above the others. */
    openWindow: (id) => {
      if (!get().windows[id]) return
      bringToFront(id, { open: true, minimized: false })
    },

    /** Raise a window that is already visible; no-op for the front window. */
    focusWindow: (id) => {
      const { windows } = get()
      const win = windows[id]
      if (!win?.open || win.minimized) return
      const isFront = Object.values(windows).every(
        (other) => !other.open || other.minimized || other.z <= win.z
      )
      if (!isFront) bringToFront(id)
    },

    closeWindow: (id) => patchWindow(id, { open: false, minimized: false, maximized: false }),

    minimizeWindow: (id) => patchWindow(id, { minimized: true }),

    toggleMaximize: (id) => patchWindow(id, { maximized: !get().windows[id].maximized }),

    setWindowBounds: (id, bounds) => patchWindow(id, bounds),

    /** Close the top-most visible window (Alt+W). */
    closeFrontWindow: () => {
      const front = Object.entries(get().windows)
        .filter(([, win]) => win.open && !win.minimized)
        .sort((a, b) => b[1].z - a[1].z)[0]
      if (front) get().closeWindow(front[0])
    },
  }
}
