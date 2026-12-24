import { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import MacWindow from './MacWindow'
import './notes.scss'

const code = ({ className, children }) => {
  const lang = /language-(\w+)/.exec(className || '')?.[1]
  if (!lang && !String(children).includes('\n')) return <code>{children}</code>
  return <SyntaxHighlighter language={lang || 'text'} style={atelierDuneDark}>{String(children).replace(/\n$/, '')}</SyntaxHighlighter>
}

const Note = ({ windowName }) => {
  const [text, setText] = useState('Loading…')
  useEffect(() => {
    fetch('/note.txt')
      .then((res) => { if (!res.ok) throw new Error(); return res.text() })
      .then(setText)
      .catch(() => setText('Could not load note.txt. Check that it is in `public/`.'))
  }, [])
  return (
    <MacWindow windowName={windowName}>
      <div className="note-window">
        <Markdown remarkPlugins={[remarkGfm]} components={{ code, pre: ({ children }) => <>{children}</> }}>{text}</Markdown>
      </div>
    </MacWindow>
  )
}

export default Note
