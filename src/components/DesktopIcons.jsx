// import { useStore } from '../store'

// const ICONS = [
//   { id: 'resume', label: 'Resume.pdf', icon: '/doc-icons/pdf.svg' },
//   { id: 'note', label: 'Note.md', icon: '/doc-icons/note.svg' },
//   { id: 'github', label: 'Projects', icon: '/doc-icons/github.svg' },
//   { id: 'cli', label: 'Terminal', icon: '/doc-icons/cli.svg' },
// ]

// const DesktopIcons = () => {
//   const open = useStore((s) => s.open)
//   return (
//     <div className="desktop-icons" aria-label="Desktop">
//       {ICONS.map(({ id, label, icon }) => (
//         <button
//           key={id}
//           className="desktop-icon"
//           onDoubleClick={() => open(id)}
//           title={label}
//           aria-label={`Open ${label}`}
//         >
//           <img src={icon} alt="" />
//           <span>{label}</span>
//         </button>
//       ))}
//     </div>
//   )
// }

// export default DesktopIcons