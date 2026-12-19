/** Rendu du texte du cours : Rich + tableaux « | a | b | » + sous-titres « ### ». */
import { Fragment, memo } from 'react'
import { frTex } from '../../book/tex'
import { Rich } from '../ui/Rich'

const fr = (md: string) => md.replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, frTex)

export const Inline = memo(function Inline({ md }: { md: string }) {
  return <Rich md={fr(md)} inline />
})

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\|\s?/, '')
    .replace(/\s?\|$/, '')
    .split(/ ?\| /)
    .map((c) => c.trim())

function Table({ lines }: { lines: string[] }) {
  const [head, ...rows] = lines.map(cells)
  return (
    <div className="bk-table" tabIndex={0} role="region" aria-label="Tableau">
      <table>
        <thead>
          <tr>
            {head.map((c, i) => (
              <th key={i} scope="col">
                <Inline md={c} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>
                  <Inline md={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const Md = memo(function Md({ md }: { md: string }) {
  return (
    <>
      {md.split(/\n{2,}/).map((chunk, i) => {
        const lines = chunk.split('\n')
        if (lines[0].startsWith('### ')) return <h3 key={i}>{lines[0].slice(4)}</h3>
        const table = lines.findIndex((l) => l.startsWith('| '))
        if (table < 0) return <Rich key={i} md={fr(chunk)} />
        return (
          <Fragment key={i}>
            {table > 0 && <Rich md={fr(lines.slice(0, table).join('\n'))} />}
            <Table lines={lines.slice(table)} />
          </Fragment>
        )
      })}
    </>
  )
})
