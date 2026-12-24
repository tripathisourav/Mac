import { create } from 'zustand'

export const NAV = 30
export const reduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const LINKS = {
  Email: 'mailto:sorv@example.com',
  LinkedIn: 'https://www.linkedin.com/in/sourav-kumar-088124305/',
  Calendar: 'https://calendar.google.com',
  'Resume PDF': '/resume.pdf',
}

export const TITLES = {
  github: 'Projects',
  note: 'Note.md',
  resume: 'Resume.pdf',
  spotify: 'Spotify',
  cli: 'sorv - zsh',
}

const persisted = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v === null ? fallback : JSON.parse(v)
  } catch {
    return fallback
  }
}

const persist = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage blocked */
  }
}

const initial = Object.fromEntries(
  Object.keys(TITLES).map((id, i) => {
    const mobile = window.innerWidth < 700
    const w = mobile ? window.innerWidth : Math.max(440, window.innerWidth * 0.42)
    const h = Math.min(window.innerHeight - 140, 560)
    return [
      id,
      {
        open: false,
        min: false,
        max: false,
        z: 10,
        w,
        h,
        x: mobile ? 0 : 80 + i * 48,
        y: 50 + i * 24,
      },
    ]
  })
)

export const useStore = create((set) => {
  const patch = (id, fn) =>
    set((s) => ({ wins: { ...s.wins, [id]: { ...s.wins[id], ...fn(s.wins[id]) } } }))

  const front = (id, extra) =>
    set((s) => ({
      z: s.z + 1,
      wins: { ...s.wins, [id]: { ...s.wins[id], ...extra, z: s.z + 1 } },
    }))

  return {
    wins: initial,
    z: 10,
    open: (id) => front(id, { open: true, min: false }),
    focus: (id) => front(id),
    close: (id) => patch(id, () => ({ open: false, min: false, max: false })),
    minimize: (id) => patch(id, () => ({ min: true })),
    maximize: (id) => patch(id, (w) => ({ max: !w.max })),
    setBounds: (id, bounds) => patch(id, () => bounds),

    // prefs
    theme: persisted('theme', 'dark'),
    sound: persisted('sound', false),
    cursor: persisted('cursor', true),
    setTheme: (theme) => {
      persist('theme', theme)
      set({ theme })
    },
    setSound: (sound) => {
      persist('sound', sound)
      set({ sound })
    },
    setCursor: (cursor) => {
      persist('cursor', cursor)
      set({ cursor })
    },
  }
})