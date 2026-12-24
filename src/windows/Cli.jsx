import Terminal from 'react-console-emulator'
import MacWindow from './MacWindow'
import projects from '../assets/github.json'
import { useStore, TITLES, LINKS } from '../store'
import './cli.scss'

const skills = 'React | JavaScript | Node.js | Python | CSS | MongoDB | PostgreSQL | Git'
const files = {
  'about.txt': "Hi! I'm Sorv, a full-stack developer who likes building for the web.",
  'skills.txt': skills,
  'contact.txt': Object.entries(LINKS).map(([k, v]) => `${k}: ${v}`).join('\n'),
}
const cmd = (description, fn) => ({ description, fn })

const commands = {
  echo: cmd('Print text', (...a) => a.join(' ')),
  about: cmd('About me', () => files['about.txt']),
  skills: cmd('My skills', () => skills),
  contact: cmd('Reach me', () => files['contact.txt']),
  projects: cmd('My projects', () => projects.map((p) => p.title).join('\n')),
  ls: cmd('List files', () => Object.keys(files).join('  ')),
  cat: cmd('Read a file: cat <file>', (f) => files[f] ?? `cat: ${f ?? ''}: No such file`),
  open: cmd(`Open a window: ${Object.keys(TITLES).join(', ')}`, (id) => {
    if (!Object.hasOwn(TITLES, id)) return `open: choose one of ${Object.keys(TITLES).join(', ')}`
    useStore.getState().open(id)
    return `Opening ${TITLES[id]}`
  }),
  neofetch: cmd('System info', () => `   .:'       sorv@portfolio\n __ :'__     OS: macOS (web edition)\n.'\`  \`-'\`.  UI: React 19\n:        .-' Resolution: ${window.innerWidth}x${window.innerHeight}\n:        :   Cores: ${navigator.hardwareConcurrency}\n :        \`-. \n  \`.__.-.__.' `),
  sudo: cmd('Try it', () => 'Nice try. This incident will be reported to nobody.'),
}

const Cli = ({ windowName }) => (
  <MacWindow windowName={windowName}>
    <div className="cli-window">
      <Terminal commands={commands} welcomeMessage={'Type "help" to see all commands.'} promptLabel="sorv:~$" promptLabelStyle={{ color: '#14b8a6' }} />
    </div>
  </MacWindow>
)

export default Cli
