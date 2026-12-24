import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import './styles/tokens.scss'
import './styles/base.scss'
import './styles/animations.scss'
import './styles/utilities.scss'
import App from './App.jsx'
import { applyTheme } from './lib/dom'
import { readStoredTheme } from './store/prefsSlice'

// Registered once for the whole app — components only import `useGSAP`.
gsap.registerPlugin(useGSAP)

// Apply the persisted theme before the first paint (no light/dark flash).
applyTheme(readStoredTheme())

createRoot(document.getElementById('root')).render(<App />)
