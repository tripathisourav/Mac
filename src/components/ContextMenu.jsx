// import { useEffect, useState } from 'react'
// import { useStore } from '../store'

// const ContextMenu = () => {
//   const [pos, setPos] = useState(null)
//   const open = useStore((s) => s.open)
//   const theme = useStore((s) => s.theme)
//   const sound = useStore((s) => s.sound)
//   const cursor = useStore((s) => s.cursor)
//   const setTheme = useStore((s) => s.setTheme)
//   const setSound = useStore((s) => s.setSound)
//   const setCursor = useStore((s) => s.setCursor)

//   useEffect(() => {
//     const onCtx = (e) => {
//       if (e.target.closest('.window, .dock, nav, .spotlight')) return
//       e.preventDefault()
//       setPos({ x: e.clientX, y: e.clientY })
//     }
//     const onClick = () => setPos(null)
//     window.addEventListener('contextmenu', onCtx)
//     window.addEventListener('click', onClick)
//     return () => {
//       window.removeEventListener('contextmenu', onCtx)
//       window.removeEventListener('click', onClick)
//     }
//   }, [])

//   if (!pos) return null

//   const close = () => setPos(null)

//   return (
//     <div
//       className="context-menu"
//       style={{ left: pos.x, top: pos.y }}
//       role="menu"
//     >
//       <button onClick={() => { open('cli'); close() }}>Open Terminal</button>
//       <button onClick={() => { open('note'); close() }}>Open Note.md</button>
//       <hr />
//       <button onClick={() => { setTheme(theme === 'dark' ? 'light' : 'dark'); close() }}>
//         Toggle {theme === 'dark' ? 'Light' : 'Dark'} Theme
//       </button>
//       <button onClick={() => { setSound(!sound); close() }}>
//         {sound ? 'Mute' : 'Unmute'} Sounds
//       </button>
//       <button onClick={() => { setCursor(!cursor); close() }}>
//         {cursor ? 'Disable' : 'Enable'} Custom Cursor
//       </button>
//       <hr />
//       <button onClick={() => { window.location.reload(); close() }}>Reload</button>
//     </div>
//   )
// }

// export default ContextMenu