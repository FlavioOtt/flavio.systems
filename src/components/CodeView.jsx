import { useMemo } from 'react'

const KEYWORDS = new Set([
  'import', 'from', 'export', 'default', 'const', 'let', 'var', 'return', 'function',
  'if', 'else', 'new', 'true', 'false', 'null', 'undefined', 'await', 'async', 'for', 'of',
])

// Uma linha por vez: comentários, strings, tags JSX, números e palavras.
const TOKEN = /(\/\/.*)|(`[^`]*`?|'[^']*'?|"[^"]*"?)|(<\/?[A-Za-z][\w.]*|\/?>)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|([\s\S])/g

function tokenize(line) {
  const out = []
  let plain = ''
  const flush = () => {
    if (plain) out.push(['', plain])
    plain = ''
  }
  TOKEN.lastIndex = 0
  let m
  while ((m = TOKEN.exec(line))) {
    const [text, comment, str, tag, num, word] = m
    let cls = ''
    if (comment) cls = 'c'
    else if (str) cls = 's'
    else if (tag) cls = 't'
    else if (num) cls = 'n'
    else if (word) {
      if (KEYWORDS.has(word)) cls = 'k'
      else if (line[TOKEN.lastIndex] === '=') cls = 'a'
      else if (/^[A-Z]/.test(word)) cls = 'y'
      else if (line[TOKEN.lastIndex] === '(') cls = 'f'
    }
    if (cls) {
      flush()
      out.push([cls, text])
    } else plain += text
  }
  flush()
  return out
}

export default function CodeView({ source, file }) {
  const lines = useMemo(() => {
    const raw = source.replace(/\t/g, '  ').replace(/\s+$/, '').split('\n')
    return raw.map(tokenize)
  }, [source])

  const renderLines = (keyPrefix) =>
    lines.map((tokens, i) => (
      <div className="cv-line" key={keyPrefix + i}>
        <span className="cv-no">{i + 1}</span>
        <code>
          {tokens.map(([cls, text], j) =>
            cls ? <span key={j} className={`tk-${cls}`}>{text}</span> : text,
          )}
          {'\n'}
        </code>
      </div>
    ))

  return (
    <div className="cv" aria-label={`Código-fonte de ${file}`}>
      <div className="cv-tab">
        <span className="cv-dot" />
        {file}
      </div>
      <div className="cv-scan" aria-hidden="true" />
      <div className="cv-window">
        <div className="cv-track" style={{ '--dur': `${Math.max(30, lines.length * 0.55)}s` }}>
          <pre>{renderLines('a')}</pre>
          <pre aria-hidden="true">{renderLines('b')}</pre>
        </div>
      </div>
    </div>
  )
}
