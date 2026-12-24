# macOS-style portfolio

A desktop-in-the-browser portfolio: wallpaper, menu bar, desktop icons, dock with
rAF-throttled magnification, draggable/resizable windows, ⌘K Spotlight and a
desktop context menu.

**Stack:** React 19 · Vite · Sass (design tokens) · Zustand · GSAP · cmdk ·
react-rnd · lucide-react.

## Commands

```bash
npm install
npm run dev      # dev server (includes a dev-only FPS readout)
npm run lint     # eslint — must stay at 0 errors, 0 warnings
npm run build    # production build
```

## Shortcuts

| Keys | Action |
| --- | --- |
| `⌘K` / `Ctrl+K` | Open Spotlight |
| `Esc` | Close Spotlight / context menu |
| `⌥W` / `Alt+W` | Close the front window |
| Double-click title bar | Maximize / restore |
| Double-click desktop icon | Open window |

Terminal commands: `help`, `about`, `skills`, `contact`, `projects`, `ls`,
`cat <file>`, `open <window>`, `neofetch`, `echo`, `sudo`.

## Structure

```
src/
├── main.jsx / App.jsx          # entry + desktop shell
├── styles/
│   ├── tokens.scss             # every colour, size, shadow, duration, easing
│   ├── base.scss               # reset, typography, focus, scrollbars
│   ├── animations.scss         # shared @keyframes
│   └── utilities.scss          # .sr-only, .truncate
├── lib/
│   ├── motion.js               # MOTION vocabulary (durations + easings)
│   ├── constants.js            # TITLES, LINKS, dock/desktop items, breakpoints
│   ├── storage.js              # guarded localStorage/sessionStorage
│   ├── dom.js                  # dock-icon geometry, transform origins, theme
│   ├── device.js               # low-power probe
│   ├── events.js               # app-level custom events
│   └── cn.js                   # className join
├── hooks/                      # useEventListener, useKeyPress, useSound, …
├── store/                      # windowSlice + prefsSlice + selector hooks
├── components/                 # Boot, Nav, Dock, DockIcon, DesktopIcons,
│                               # ContextMenu, Spotlight, DateTime, Wallpaper
└── windows/                    # MacWindow + WindowTitleBar + the 5 windows
```

Every component owns its `.scss` next to it and reads colours/sizes from tokens
only; every GSAP call spreads a token from `lib/motion.js`.

## Before publishing

Replace the sample projects in `src/assets/github.json`, and the owner name and
links in `src/lib/constants.js`.
