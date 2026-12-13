/** Rendu du texte enrichi du contenu : **gras**, *italique*, $math$, $$math$$, listes « - » / « 1. », paragraphes. */
import katex from 'katex'
import { memo, type ReactNode } from 'react'

const cache = new Map<string, string>()
export function texToHtml(tex: string, display = false): string {
  const key = (display ? 'D' : 'I') + tex
  let html = cache.get(key)
  if (!html) {
    html = katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore', output: 'html' })
    cache.set(key, html)
  }
  return html
}

export const Tex = memo(function Tex({ children, display = false }: { children: string; display?: boolean }) {
  return <span className={display ? 'tex-display' : undefined} dangerouslySetInnerHTML={{ __html: texToHtml(children, display) }} />
})

/** inline : math puis gras / italique */
function inline(text: string, key = 0): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$|\*\*[^*]+?\*\*|\*[^*\s][^*]*?\*)/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const tok = m[0]
    const k = `${key}-${i++}`
    if (tok.startsWith('$$')) out.push(<span key={k} className="katex-display-wrap" dangerouslySetInnerHTML={{ __html: texToHtml(tok.slice(2, -2), true) }} />)
    else if (tok.startsWith('$')) out.push(<span key={k} dangerouslySetInnerHTML={{ __html: texToHtml(tok.slice(1, -1)) }} />)
    else if (tok.startsWith('**')) out.push(<strong key={k}>{inline(tok.slice(2, -2), i)}</strong>)
    else out.push(<em key={k}>{inline(tok.slice(1, -1), i)}</em>)
    last = m.index + tok.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export const Rich = memo(function Rich({ md, className, inline: asInline }: { md: string; className?: string; inline?: boolean }) {
  if (asInline) return <span className={className}>{inline(md)}</span>
  const paragraphs = md.split(/\n{2,}/)
  return (
    <div className={`rich ${className ?? ''}`}>
      {paragraphs.map((p, pi) => {
        const lines = p.split('\n')
        if (lines.every((l) => /^\s*-\s/.test(l)))
          return (
            <ul key={pi}>
              {lines.map((l, li) => (
                <li key={li}>{inline(l.replace(/^\s*-\s/, ''), li)}</li>
              ))}
            </ul>
          )
        if (lines.every((l) => /^\s*\d+[.)]\s/.test(l)))
          return (
            <ol key={pi}>
              {lines.map((l, li) => (
                <li key={li}>{inline(l.replace(/^\s*\d+[.)]\s/, ''), li)}</li>
              ))}
            </ol>
          )
        // paragraphe avec éventuelle liste après une phrase d'introduction
        const firstList = lines.findIndex((l) => /^\s*(-|\d+[.)])\s/.test(l))
        if (firstList > 0 && lines.slice(firstList).every((l) => /^\s*(-|\d+[.)])\s/.test(l))) {
          const ordered = /^\s*\d/.test(lines[firstList])
          const items = lines.slice(firstList).map((l, li) => <li key={li}>{inline(l.replace(/^\s*(-|\d+[.)])\s/, ''), li)}</li>)
          return (
            <div key={pi}>
              <p>{inline(lines.slice(0, firstList).join(' '), pi)}</p>
              {ordered ? <ol>{items}</ol> : <ul>{items}</ul>}
            </div>
          )
        }
        return (
          <p key={pi}>
            {lines.map((l, li) => (
              <span key={li}>
                {li > 0 && <br />}
                {inline(l, li)}
              </span>
            ))}
          </p>
        )
      })}
    </div>
  )
})
