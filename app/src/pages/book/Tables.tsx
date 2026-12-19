/** Tables statistiques : touche une valeur pour voir comment on la lit. */
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { cellText, tableById, tables, type StatTable, type TableId } from '../../book/tables'
import { Inline } from '../../components/book/Md'
import { PageHead } from '../../components/Layout'
import { areaPath, Axes, curvePath, frame, Seg, Svg, sx } from '../../components/viz/plot'
import { chiSquare, fisher, normal, student } from '../../engine/stats/distributions'

function Density({ t, r, c }: { t: StatTable; r: number; c: number }) {
  const row = t.rows[r].v
  const col = t.cols[c].v
  const x = t.id === 'normale' ? row + col : t.cell(row, col)
  const pdf =
    t.id === 'normale' || row === Infinity ? (v: number) => normal.pdf(v) : t.id === 'student' ? (v: number) => student.pdf(v, row) : t.id === 'khi2' ? (v: number) => chiSquare.pdf(v, row) : (v: number) => fisher.pdf(v, col, row)
  const sym = t.id === 'normale' || t.id === 'student'
  const x0 = sym ? -Math.max(4, Math.min(x * 1.2, 8)) : 0
  const x1 = sym ? -x0 : t.id === 'khi2' ? Math.max(row + 5 * Math.sqrt(2 * row), x * 1.15) : Math.min(Math.max(5, x * 1.4), 30)
  // près de 0 la densité du khi-deux à 1 d.d.l. est infinie : on plafonne l'échelle
  let top = 0
  for (let i = 1; i <= 100; i++) top = Math.max(top, pdf(x0 + ((x1 - x0) * i) / 100))
  const f = frame(x0, x1, 0, Math.min(top, 1.2) * 1.1, 640, 170, { t: 18, r: 14, b: 30, l: 14 })
  const g = (v: number) => Math.min(pdf(v), f.y1)
  const at = Math.min(x, x1)
  return (
    <Svg f={f} label={`Densité, surface à gauche de ${x.toFixed(3).replace('.', ',')}`}>
      <Axes f={f} yTicks={[]} grid={false} />
      <path d={areaPath(f, g, x0 || 1e-3, at)} fill="var(--majorelle)" opacity={0.25} />
      <path d={curvePath(f, g, x0 || 1e-3)} fill="none" stroke="var(--majorelle)" strokeWidth={2.5} />
      <line x1={sx(f, at)} x2={sx(f, at)} y1={f.m.t} y2={f.h - f.m.b} stroke="var(--coral)" strokeWidth={2.5} />
    </Svg>
  )
}

export default function Tables() {
  const [params, setParams] = useSearchParams()
  const t = tableById(params.get('t') ?? '')
  const [sel, setSel] = useState<Record<string, [number, number]>>({})
  const [r, c] = sel[t.id] ?? t.start
  const grid = useMemo(() => t.rows.map((_, i) => t.cols.map((_, j) => cellText(t, i, j))), [t])
  const pick = (i: number, j: number) => setSel({ ...sel, [t.id]: [i, j] })
  return (
    <div className="page">
      <PageHead title="Tables statistiques">
        <p>Choisis une ligne et une colonne, ou touche directement une valeur. La surface coloriée montre ce que la table donne.</p>
      </PageHead>
      <Seg<TableId> label="Loi" value={t.id} options={tables.map((x) => ({ id: x.id, label: x.label }))} onChange={(id) => setParams({ t: id }, { replace: true })} />
      <div className="tables-read">
        <div className="tables-pick">
          <label>
            Ligne {t.corner.includes('ν') ? '(degrés de liberté)' : ''}
            <select className="input" value={r} onChange={(e) => pick(Number(e.target.value), c)}>
              {t.rows.map((x, i) => (
                <option key={i} value={i}>
                  {x.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Colonne {t.id === 'fisher' ? '(numérateur)' : t.id === 'normale' ? '' : '(ordre)'}
            <select className="input" value={c} onChange={(e) => pick(r, Number(e.target.value))}>
              {t.cols.map((x, i) => (
                <option key={i} value={i}>
                  {x.label}
                </option>
              ))}
            </select>
          </label>
          <output>{grid[r][c]}</output>
          <p aria-live="polite">
            <Inline md={t.read(t.rows[r].v, t.cols[c].v, grid[r][c]).replace(/(\d)\.(\d)/g, '$1,$2')} />
          </p>
        </div>
        <div className="viz">
          <Density t={t} r={r} c={c} />
        </div>
      </div>
      <div className="stat-table" tabIndex={0} role="region" aria-label={`Table ${t.label}`}>
        <table>
          <thead>
            <tr>
              <th>{t.corner}</th>
              {t.cols.map((x, j) => (
                <th key={j} scope="col" data-hit={j === c || undefined}>
                  {x.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grid.map((row, i) => (
              <tr key={i} data-hit={i === r || undefined}>
                <th scope="row">{t.rows[i].label}</th>
                {row.map((v, j) => (
                  <td key={j} data-hit={j === c || undefined} data-sel={(i === r && j === c) || undefined} onClick={() => pick(i, j)}>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
