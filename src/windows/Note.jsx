import { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import SyntaxHighlighter from 'react-syntax-highlighter/dist/esm/light'
import bash from 'react-syntax-highlighter/dist/esm/languages/hljs/bash'
import css from 'react-syntax-highlighter/dist/esm/languages/hljs/css'
import javascript from 'react-syntax-highlighter/dist/esm/languages/hljs/javascript'
import json from 'react-syntax-highlighter/dist/esm/languages/hljs/json'
import markdown from 'react-syntax-highlighter/dist/esm/languages/hljs/markdown'
import python from 'react-syntax-highlighter/dist/esm/languages/hljs/python'
import sql from 'react-syntax-highlighter/dist/esm/languages/hljs/sql'
import typescript from 'react-syntax-highlighter/dist/esm/languages/hljs/typescript'
import xml from 'react-syntax-highlighter/dist/esm/languages/hljs/xml'
import yaml from 'react-syntax-highlighter/dist/esm/languages/hljs/yaml'
import atelierDuneDark from 'react-syntax-highlighter/dist/esm/styles/hljs/atelier-dune-dark'
import PropTypes from 'prop-types'
import MacWindow from './MacWindow'
import './note.scss'

const LOADING_TEXT = 'Loading…'
const ERROR_TEXT = 'Could not load `note.txt`. Make sure it lives in `public/`.'

/**
 * Only the languages the note actually needs are registered — importing the
 * default highlighter pulls in all of highlight.js (~1 MB).
 */
const LANGUAGES = { bash, css, javascript, json, markdown, python, sql, typescript, xml, yaml }

Object.entries(LANGUAGES).forEach(([name, definition]) => {
  SyntaxHighlighter.registerLanguage(name, definition)
})

const CODE_STYLE = {
  margin: '0 0 var(--sp-4)',
  padding: 'var(--sp-4)',
  borderRadius: 'var(--r-md)',
  background: 'var(--surface-solid)',
  fontSize: 'var(--fs-md)',
  lineHeight: 1.6,
}

/**
 * `code` renderer for react-markdown: inline snippets stay light,
 * fenced blocks go through the syntax highlighter when the language
 * is registered, otherwise they render as plain preformatted text.
 * @param {{ className?: string, children?: React.ReactNode }} props
 */
const CodeBlock = ({ className, children }) => {
  const language = /language-(\w+)/.exec(className ?? '')?.[1]
  const source = String(children)

  if (!language && !source.includes('\n')) {
    return <code className="note__inline-code">{children}</code>
  }

  if (!language || !Object.hasOwn(LANGUAGES, language)) {
    return <pre className="note__code">{source.replace(/\n$/, '')}</pre>
  }

  return (
    <SyntaxHighlighter language={language} style={atelierDuneDark} customStyle={CODE_STYLE}>
      {source.replace(/\n$/, '')}
    </SyntaxHighlighter>
  )
}

CodeBlock.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node,
}

/**
 * Markdown note rendered from `public/note.txt`.
 * @param {{ windowName: string }} props
 */
const Note = ({ windowName }) => {
  const [text, setText] = useState(LOADING_TEXT)

  useEffect(() => {
    let cancelled = false

    fetch('/note.txt')
      .then((response) => {
        if (!response.ok) throw new Error('note.txt missing')
        return response.text()
      })
      .then((body) => {
        if (!cancelled) setText(body)
      })
      .catch(() => {
        if (!cancelled) setText(ERROR_TEXT)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <MacWindow windowName={windowName}>
      <article className="note">
        <Markdown remarkPlugins={[remarkGfm]} components={{ code: CodeBlock, pre: ({ children }) => children }}>
          {text}
        </Markdown>
      </article>
    </MacWindow>
  )
}

Note.propTypes = {
  windowName: PropTypes.string.isRequired,
}

export default Note
