import { localStore } from '../lib/storage'

const THEME_KEY = 'theme'
const SOUND_KEY = 'sound'

/** Read the persisted theme before React mounts (prevents a theme flash). */
export const readStoredTheme = () => localStore.get(THEME_KEY, 'dark')

export const createPrefsSlice = (set, get) => ({
  theme: readStoredTheme(),
  sound: localStore.get(SOUND_KEY, false),

  setTheme: (theme) => {
    localStore.set(THEME_KEY, theme)
    set({ theme })
  },

  toggleTheme: () => get().setTheme(get().theme === 'dark' ? 'light' : 'dark'),

  setSound: (sound) => {
    localStore.set(SOUND_KEY, sound)
    set({ sound })
  },

  toggleSound: () => get().setSound(!get().sound),
})
