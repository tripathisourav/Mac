import { useMemo } from 'react'
import Terminal from 'react-console-emulator'
import PropTypes from 'prop-types'
import MacWindow from './MacWindow'
import projects from '../assets/github.json'
import { LINKS, TITLES } from '../lib/constants'
import { useOpenWindow } from '../store'
import './cli.scss'

const SKILLS = 'React | JavaScript | Node.js | Python | CSS | MongoDB | PostgreSQL | Git'

const FILES = {
  'about.txt': "Hi! I'm Sorv, a full-stack developer who likes building for the web.",
  'skills.txt': SKILLS,
  'contact.txt': Object.entries(LINKS)
    .map(([name, value]) => `${name}: ${value}`)
    .join('\n'),
}

const command = (description, fn) => ({ description, fn })

const WINDOW_IDS = Object.keys(TITLES)

/**
 * Command table. `open` needs the store action, so the table is built per
 * component instance and memoised on that action.
 * @param {(id: string) => void} openWindow
 */
const createCommands = (openWindow) => ({
  echo: command('Print text', (...args) => args.join(' ')),
  about: command('About me', () => FILES['about.txt']),
  skills: command('My skills', () => SKILLS),
  contact: command('Reach me', () => FILES['contact.txt']),
  projects: command('My projects', () => projects.map((project) => project.title).join('\n')),
  ls: command('List files', () => Object.keys(FILES).join('  ')),
  cat: command('Read a file: cat <file>', (file) => FILES[file] ?? `cat: ${file ?? ''}: No such file`),
  open: command(`Open a window: ${WINDOW_IDS.join(', ')}`, (id) => {
    if (!Object.hasOwn(TITLES, id)) return `open: choose one of ${WINDOW_IDS.join(', ')}`
    openWindow(id)
    return `Opening ${TITLES[id]}`
  }),
  neofetch: command(
    'System info',
    () =>
      `   .:'       sorv@portfolio\n` +
      ` __ :'__     OS: macOS (web edition)\n` +
      `.'\`  \`-' \`.  UI: React 19\n` +
      `:        .-' Resolution: ${window.innerWidth}x${window.innerHeight}\n` +
      `:        :   Cores: ${navigator.hardwareConcurrency}\n` +
      ` :        \`-. \n` +
      `  \`.__.-.__.'`
  ),
  sudo: command('Try it', () => 'Nice try. This incident will be reported to nobody.'),
})

const PROMPT_STYLE = { color: 'var(--accent-3)' }

/**
 * Terminal window powered by react-console-emulator.
 * @param {{ windowName: string }} props
 */
const Cli = ({ windowName }) => {
  const openWindow = useOpenWindow()
  const commands = useMemo(() => createCommands(openWindow), [openWindow])

  return (
    <MacWindow windowName={windowName}>
      <div className="cli">
        <Terminal
          commands={commands}
          welcomeMessage={'Type "help" to see all commands.'}
          promptLabel="sorv:~$"
          promptLabelStyle={PROMPT_STYLE}
          autoFocus
        />
      </div>
    </MacWindow>
  )
}

Cli.propTypes = {
  windowName: PropTypes.string.isRequired,
}

export default Cli
