/** Statistique descriptive : diagrammes, histogramme, courbes cumulatives, boîte à moustaches, explorateurs. */
import { useMemo, useState } from 'react'
import { groupedCumulative, groupedMode, groupedQuantile, mean, median, quartilesCourse, stdCorrected, stdPop, type ClassRow } from '../../engine/stats/descriptive'
import { Tex } from '../ui/Rich'
import { Axes, fmt, frame, palette, Seg, Svg, sx, sy, ticks } from './plot'

interface Datum {
  label: string
  n: number
}

export function BarChart({ data, title, sticks }: { data: Datum[]; title?: string; sticks?: boolean }) {
  const total = data.reduce((a, d) => a + d.n, 0)
  const [show, setShow] = useState<'n' | 'f'>('n')
  const max = Math.max(...data.map((d) => d.n))
  const f = frame(0, data.length, 0, show === 'n' ? max * 1.15 : (max / total) * 1.15, 640, 260)
  const bw = (f.w - f.m.l - f.m.r) / data.length
  return (
    <div>
      {title && <p className="small" style={{ margin: '0 0 6px' }}>{title}</p>}
      <Svg f={f} label={sticks ? 'Diagramme en bâtons' : 'Diagramme en barres'}>
        <Axes f={f} xTicks={[]} yFmt={(v) => (show === 'n' ? fmt(v, 0) : fmt(v, 2))} />
        {data.map((d, i) => {
          const v = show === 'n' ? d.n : d.n / total
          const x = f.m.l + i * bw + bw / 2
          return (
            <g key={d.label}>
              {sticks ? (
                <line x1={x} x2={x} y1={sy(f, 0)} y2={sy(f, v)} stroke="var(--majorelle)" strokeWidth={5} strokeLinecap="round" />
              ) : (
                <rect x={x - bw * 0.32} width={bw * 0.64} y={sy(f, v)} height={sy(f, 0) - sy(f, v)} fill={palette[i % palette.length]} rx={3} />
              )}
              <text x={x} y={sy(f, v) - 6} textAnchor="middle" style={{ fill: 'var(--ink)' }}>
                {show === 'n' ? d.n : fmt(v, 3)}
              </text>
              <text x={x} y={f.h - f.m.b + 16} textAnchor="middle">
                {d.label}
              </text>
            </g>
          )
        })}
      </Svg>
      <div className="row mt">
        <Seg label="Afficher" value={show} onChange={setShow} options={[{ id: 'n', label: 'Effectifs nᵢ' }, { id: 'f', label: 'Fréquences fᵢ' }]} />
        <span className="small muted">N = {total}</span>
      </div>
      <p className="small muted" style={{ marginTop: 8 }}>
        {sticks ? 'Variable quantitative discrète : un bâton par valeur, de hauteur proportionnelle à l’effectif (pas de rectangles collés).' : 'Variable qualitative : barres séparées de même largeur, hauteur proportionnelle à l’effectif.'}
      </p>
    </div>
  )
}

export function PieChart({ data }: { data: Datum[] }) {
  const total = data.reduce((a, d) => a + d.n, 0)
  const [hover, setHover] = useState<number | null>(null)
  const R = 110
  const cx = 130
  const cy = 125
  const cum = data.reduce<number[]>((out, d, i) => [...out, (i ? out[i - 1] : 0) + d.n], [])
  const slices = data.map((d, i) => {
    const a0 = ((cum[i] - d.n) / total) * 2 * Math.PI
    const a1 = (cum[i] / total) * 2 * Math.PI
    const large = a1 - a0 > Math.PI ? 1 : 0
    const p = (a: number, r = R) => [cx + r * Math.sin(a), cy - r * Math.cos(a)]
    const [x0, y0] = p(a0)
    const [x1, y1] = p(a1)
    return { d, i, path: `M${cx},${cy}L${x0},${y0}A${R},${R} 0 ${large} 1 ${x1},${y1}Z`, angle: (d.n / total) * 360 }
  })
  return (
    <div className="row" style={{ alignItems: 'flex-start', gap: 24 }}>
      <svg viewBox="0 0 260 250" style={{ width: 260, maxWidth: '100%' }} role="img" aria-label="Diagramme circulaire">
        {slices.map((s) => (
          <path key={s.i} d={s.path} fill={palette[s.i % palette.length]} opacity={hover === null || hover === s.i ? 0.9 : 0.35} stroke="var(--surface)" strokeWidth={2} onMouseEnter={() => setHover(s.i)} onMouseLeave={() => setHover(null)} />
        ))}
      </svg>
      <div className="table-wrap" style={{ flex: 1, minWidth: 240 }}>
        <table className="data">
          <thead>
            <tr>
              <th>Modalité</th>
              <th>nᵢ</th>
              <th>fᵢ</th>
              <th>Angle αᵢ = 360 fᵢ</th>
            </tr>
          </thead>
          <tbody>
            {slices.map((s) => (
              <tr key={s.i} onMouseEnter={() => setHover(s.i)} onMouseLeave={() => setHover(null)} style={{ background: hover === s.i ? 'var(--surface-2)' : undefined }}>
                <td>
                  <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 3, background: palette[s.i % palette.length], marginRight: 6 }} />
                  {s.d.label}
                </td>
                <td>{s.d.n}</td>
                <td>{fmt(s.d.n / total, 4)}</td>
                <td>{fmt(s.angle, 1)}°</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function Histogram({ classes, showCorrection, highlightMode }: { classes: ClassRow[]; showCorrection?: boolean; highlightMode?: boolean }) {
  const [merge, setMerge] = useState(false)
  const cls = useMemo(() => {
    if (!showCorrection || !merge || classes.length < 3) return classes
    const [c1, c2, ...rest] = classes
    return [{ a: c1.a, b: c2.b, n: c1.n + c2.n }, ...rest]
  }, [classes, merge, showCorrection])
  const a0 = Math.min(...cls.map((c) => c.b - c.a))
  const heights = cls.map((c) => (c.n * a0) / (c.b - c.a))
  const [naive, setNaive] = useState(false)
  const hs = naive ? cls.map((c) => c.n) : heights
  const x0 = cls[0].a
  const x1 = cls[cls.length - 1].b
  const f = frame(x0, x1, 0, Math.max(...hs) * 1.18, 640, 260)
  const modeIdx = hs.indexOf(Math.max(...hs))
  const mode = groupedMode(cls)
  return (
    <div>
      <Svg f={f} label="Histogramme">
        <Axes f={f} xTicks={[...new Set(cls.flatMap((c) => [c.a, c.b]))]} yFmt={(v) => fmt(v, 1)} />
        {cls.map((c, i) => (
          <g key={i}>
            <rect x={sx(f, c.a)} width={sx(f, c.b) - sx(f, c.a)} y={sy(f, hs[i])} height={sy(f, 0) - sy(f, hs[i])} fill={highlightMode && i === modeIdx ? 'var(--saffron)' : 'var(--majorelle)'} opacity={0.7} stroke="var(--surface)" strokeWidth={1.5} />
            <text x={(sx(f, c.a) + sx(f, c.b)) / 2} y={sy(f, hs[i]) - 6} textAnchor="middle" style={{ fill: 'var(--ink)' }}>
              {naive || c.b - c.a === a0 ? c.n : `${c.n} → ${fmt(hs[i], 2)}`}
            </text>
          </g>
        ))}
        {highlightMode && Number.isFinite(mode.value) && (
          <g>
            <line x1={sx(f, mode.value)} x2={sx(f, mode.value)} y1={sy(f, 0)} y2={f.m.t} stroke="var(--coral)" strokeDasharray="4 3" />
            <text x={sx(f, mode.value)} y={f.m.t + 8} dx={4} style={{ fill: 'var(--coral)' }}>
              Mo ≈ {fmt(mode.value, 2)}
            </text>
          </g>
        )}
      </Svg>
      {showCorrection && (
        <div className="row mt">
          <label className="row small">
            <input type="checkbox" checked={merge} onChange={(e) => setMerge(e.target.checked)} /> Regrouper les deux premières classes (amplitudes inégales)
          </label>
          {merge && (
            <label className="row small">
              <input type="checkbox" checked={naive} onChange={(e) => setNaive(e.target.checked)} /> Montrer l’erreur : hauteurs = effectifs bruts
            </label>
          )}
        </div>
      )}
      <p className="small muted" style={{ marginTop: 8 }}>
        Les rectangles sont collés (variable continue). Si les amplitudes sont inégales, la hauteur doit être corrigée : <Tex>{'h_i = n_i \\times \\frac{a_0}{a_i}'}</Tex>, sinon l’aire n’est plus proportionnelle à l’effectif.
        {highlightMode && ' La classe modale (en safran) est celle du rectangle le plus haut ; le mode s’obtient par interpolation à l’intérieur.'}
      </p>
    </div>
  )
}

export function CumulativeCurve(props: { kind: 'discrete' | 'continuous'; values?: number[]; counts?: number[]; classes?: ClassRow[]; showQuantiles?: boolean }) {
  const [dir, setDir] = useState<'up' | 'down'>('up')
  if (props.kind === 'discrete') {
    const values = props.values ?? []
    const counts = props.counts ?? []
    const N = counts.reduce((a, b) => a + b, 0)
    let c = 0
    const F = counts.map((n) => (c += n) / N)
    const xmin = values[0] - 1
    const xmax = values[values.length - 1] + 1
    const f = frame(xmin, xmax, 0, 1.08, 640, 260)
    return (
      <div>
        <Svg f={f} label="Fonction cumulative en escalier">
          <Axes f={f} xTicks={values} yTicks={[0, 0.25, 0.5, 0.75, 1]} />
          <line x1={sx(f, xmin)} x2={sx(f, values[0])} y1={sy(f, 0)} y2={sy(f, 0)} stroke="var(--majorelle)" strokeWidth={2.5} />
          {values.map((v, i) => {
            const next = i + 1 < values.length ? values[i + 1] : xmax
            return (
              <g key={v}>
                <line x1={sx(f, v)} x2={sx(f, next)} y1={sy(f, F[i])} y2={sy(f, F[i])} stroke="var(--majorelle)" strokeWidth={2.5} />
                <circle cx={sx(f, v)} cy={sy(f, F[i])} r={4} fill="var(--majorelle)" />
                <circle cx={sx(f, v)} cy={sy(f, i ? F[i - 1] : 0)} r={4} fill="var(--surface)" stroke="var(--majorelle)" strokeWidth={1.5} />
                <text x={sx(f, v)} y={sy(f, F[i]) - 8} dx={6} style={{ fill: 'var(--ink)' }}>
                  {fmt(F[i], 3)}
                </text>
              </g>
            )
          })}
        </Svg>
        <p className="small muted" style={{ marginTop: 8 }}>Variable discrète : la fonction cumulative est en escalier, continue à droite. Le saut en xᵢ vaut fᵢ ; le point plein indique la valeur prise en xᵢ.</p>
      </div>
    )
  }
  const classes = props.classes ?? []
  const cum = groupedCumulative(classes)
  const up = [{ x: classes[0].a, y: 0 }, ...cum.map((r) => ({ x: r.b, y: r.Fplus }))]
  const down = [{ x: classes[0].a, y: 1 }, ...cum.map((r) => ({ x: r.b, y: 1 - r.Fplus }))]
  const pts = dir === 'up' ? up : down
  const f = frame(classes[0].a, classes[classes.length - 1].b, 0, 1.08, 640, 280)
  const q = props.showQuantiles ? [0.25, 0.5, 0.75].map((p) => ({ p, v: groupedQuantile(classes, p).value })) : []
  return (
    <div>
      <Svg f={f} label="Polygone des fréquences cumulées">
        <Axes f={f} xTicks={[...new Set(classes.flatMap((cl) => [cl.a, cl.b]))]} yTicks={[0, 0.25, 0.5, 0.75, 1]} />
        {props.showQuantiles &&
          dir === 'up' &&
          q.map(({ p, v }) => (
            <g key={p}>
              <line x1={f.m.l} x2={sx(f, v)} y1={sy(f, p)} y2={sy(f, p)} stroke="var(--saffron)" strokeDasharray="4 3" />
              <line x1={sx(f, v)} x2={sx(f, v)} y1={sy(f, p)} y2={sy(f, 0)} stroke="var(--saffron)" strokeDasharray="4 3" />
              <text x={sx(f, v)} y={sy(f, 0) - 6} dx={4} style={{ fill: 'var(--supp)', fontWeight: 700 }}>
                {p === 0.5 ? 'Me' : p === 0.25 ? 'Q1' : 'Q3'} = {fmt(v, 2)}
              </text>
            </g>
          ))}
        <polyline points={pts.map((p) => `${sx(f, p.x)},${sy(f, p.y)}`).join(' ')} fill="none" stroke={dir === 'up' ? 'var(--majorelle)' : 'var(--t2)'} strokeWidth={2.5} />
        {pts.map((p, i) => (
          <circle key={i} cx={sx(f, p.x)} cy={sy(f, p.y)} r={4} fill={dir === 'up' ? 'var(--majorelle)' : 'var(--t2)'} />
        ))}
      </Svg>
      <div className="row mt">
        <Seg label="Sens du cumul" value={dir} onChange={setDir} options={[{ id: 'up', label: 'Croissant F(x)' }, { id: 'down', label: 'Décroissant' }]} />
      </div>
      <p className="small muted" style={{ marginTop: 8 }}>
        Variable continue : on relie les points (borne supérieure, fréquence cumulée) pour le cumul croissant — ou (borne inférieure, …) pour le décroissant. On suppose les valeurs réparties uniformément dans chaque classe, d’où l’interpolation linéaire.
      </p>
    </div>
  )
}

// ------------------------------------------------------------------ boîte à moustaches et explorateurs

const presets: Record<string, { label: string; values: number[] }> = {
  notes: { label: 'Notes d’un groupe (sur 20)', values: [8, 12, 11, 14, 9, 15, 10, 13, 12, 16, 7, 11, 12, 14, 10, 13] },
  salaires: { label: 'Salaires mensuels (milliers de DH)', values: [4, 4.5, 5, 5, 5.5, 6, 6, 6.5, 7, 7.5, 8, 9, 12, 25] },
  temps: { label: 'Temps de trajet (minutes)', values: [12, 15, 18, 20, 22, 22, 25, 28, 30, 35, 40, 45] },
}

function BoxSvg({ values }: { values: number[] }) {
  const s = [...values].sort((a, b) => a - b)
  const q = quartilesCourse(s)
  const iqr = q.Q3 - q.Q1
  const loF = q.Q1 - 1.5 * iqr
  const hiF = q.Q3 + 1.5 * iqr
  const inside = s.filter((v) => v >= loF && v <= hiF)
  const out = s.filter((v) => v < loF || v > hiF)
  const lo = Math.min(...s)
  const hi = Math.max(...s)
  const pad = (hi - lo) * 0.08 || 1
  const f = frame(lo - pad, hi + pad, 0, 1, 640, 130, { t: 10, r: 16, b: 30, l: 16 })
  const y = sy(f, 0.55)
  return (
    <svg viewBox={`0 0 ${f.w} ${f.h}`} role="img" aria-label="Boîte à moustaches">
      {ticks(f.x0, f.x1).map((t) => (
        <text key={t} x={sx(f, t)} y={f.h - 8} textAnchor="middle">
          {fmt(t)}
        </text>
      ))}
      <line className="axis" x1={f.m.l} x2={f.w - f.m.r} y1={f.h - f.m.b} y2={f.h - f.m.b} />
      <line x1={sx(f, Math.min(...inside))} x2={sx(f, q.Q1)} y1={y} y2={y} stroke="var(--ink-2)" strokeWidth={2} />
      <line x1={sx(f, q.Q3)} x2={sx(f, Math.max(...inside))} y1={y} y2={y} stroke="var(--ink-2)" strokeWidth={2} />
      {[Math.min(...inside), Math.max(...inside)].map((v) => <line key={v} x1={sx(f, v)} x2={sx(f, v)} y1={y - 12} y2={y + 12} stroke="var(--ink-2)" strokeWidth={2} />)}
      <rect x={sx(f, q.Q1)} width={sx(f, q.Q3) - sx(f, q.Q1)} y={y - 22} height={44} fill="var(--majorelle-soft)" stroke="var(--majorelle)" strokeWidth={2} rx={4} />
      <line x1={sx(f, q.Q2)} x2={sx(f, q.Q2)} y1={y - 22} y2={y + 22} stroke="var(--saffron)" strokeWidth={3} />
      {out.map((v, i) => <circle key={i} cx={sx(f, v)} cy={y} r={5} fill="var(--coral)" />)}
      {[['Q1', q.Q1], ['Me', q.Q2], ['Q3', q.Q3]].map(([l, v]) => (
        <text key={l as string} x={sx(f, v as number)} y={y - 28} textAnchor="middle" style={{ fill: 'var(--ink)' }}>
          {l} = {fmt(v as number)}
        </text>
      ))}
    </svg>
  )
}

export function BoxPlot({ values }: { values?: number[] }) {
  const [key, setKey] = useState<keyof typeof presets>('salaires')
  const vals = values ?? presets[key].values
  const q = quartilesCourse(vals)
  return (
    <div>
      {!values && (
        <select className="select" aria-label="Série" value={key} onChange={(e) => setKey(e.target.value as keyof typeof presets)} style={{ marginBottom: 8 }}>
          {Object.entries(presets).map(([k, p]) => (
            <option key={k} value={k}>
              {p.label}
            </option>
          ))}
        </select>
      )}
      <BoxSvg values={vals} />
      <div className="viz-readout">
        <span>Intervalle interquartile Q3 − Q1 = <b>{fmt(q.Q3 - q.Q1)}</b></span>
        <span>Moyenne = <b>{fmt(mean(vals))}</b></span>
      </div>
      <p className="small muted" style={{ marginTop: 8 }}>La boîte contient les 50 % centraux. Les points rouges sont au-delà de 1,5 × (Q3 − Q1) : valeurs atypiques. Comparez la moyenne et la médiane sur les salaires : la moyenne est tirée vers le haut par la valeur extrême.</p>
    </div>
  )
}

export function DescriptiveExplorer({ preset = 'notes' }: { preset?: string }) {
  const [text, setText] = useState(presets[preset]?.values.join(' ; ') ?? '')
  const values = text
    .split(/[;\s]+/)
    .map((t) => Number(t.replace(',', '.')))
    .filter((v) => t2ok(v))
  const ok = values.length >= 4
  return (
    <div>
      <label className="small" htmlFor="desc-input">
        Saisissez une série (séparée par des espaces ou des points-virgules)
      </label>
      <textarea id="desc-input" className="input" style={{ width: '100%', minHeight: 64, marginTop: 4 }} value={text} onChange={(e) => setText(e.target.value)} />
      <div className="row" style={{ marginTop: 6 }}>
        {Object.entries(presets).map(([k, p]) => (
          <button key={k} type="button" className="chip" onClick={() => setText(p.values.join(' ; '))}>
            {p.label}
          </button>
        ))}
      </div>
      {ok ? (
        <>
          <div className="mt">
            <BoxSvg values={values} />
          </div>
          <div className="table-wrap mt">
            <table className="data">
              <tbody>
                <tr>
                  <th>Effectif N</th>
                  <td>{values.length}</td>
                  <th>Moyenne x̄</th>
                  <td>{fmt(mean(values), 4)}</td>
                </tr>
                <tr>
                  <th>Médiane</th>
                  <td>{fmt(median(values), 4)}</td>
                  <th>Étendue</th>
                  <td>{fmt(Math.max(...values) - Math.min(...values), 4)}</td>
                </tr>
                <tr>
                  <th>Variance (÷ N)</th>
                  <td>{fmt(stdPop(values) ** 2, 4)}</td>
                  <th>Écart-type (÷ N)</th>
                  <td>{fmt(stdPop(values), 4)}</td>
                </tr>
                <tr>
                  <th>Variance corrigée (÷ N − 1)</th>
                  <td>{fmt(stdCorrected(values) ** 2, 4)}</td>
                  <th>Coefficient de variation</th>
                  <td>{fmt((100 * stdPop(values)) / mean(values), 2)} %</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="small muted mt">Entrez au moins 4 valeurs numériques.</p>
      )}
    </div>
  )
}
const t2ok = (v: number) => Number.isFinite(v)

export function DispersionCompare({ preset }: { preset?: string }) {
  const sets =
    preset === 'livreurs'
      ? [
          { label: 'Livreur A', values: [28, 29, 30, 30, 31, 32] },
          { label: 'Livreur B', values: [15, 22, 30, 30, 38, 45] },
        ]
      : [
          { label: 'Série 1', values: [9, 10, 10, 10, 11] },
          { label: 'Série 2', values: [2, 6, 10, 14, 18] },
        ]
  const all = sets.flatMap((s) => s.values)
  const f = frame(Math.min(...all) - 2, Math.max(...all) + 2, 0, sets.length, 640, 60 + 60 * sets.length, { t: 10, r: 16, b: 30, l: 90 })
  return (
    <div>
      <Svg f={f} label="Comparaison de la dispersion de deux séries de même moyenne">
        <Axes f={f} yTicks={[]} grid={false} />
        {sets.map((s, i) => {
          const y = sy(f, sets.length - i - 0.5)
          const m = mean(s.values)
          const sd = stdPop(s.values)
          return (
            <g key={s.label}>
              <text x={f.m.l - 10} y={y + 4} textAnchor="end" style={{ fill: 'var(--ink)' }}>
                {s.label}
              </text>
              <rect x={sx(f, m - sd)} width={sx(f, m + sd) - sx(f, m - sd)} y={y - 14} height={28} fill={palette[i]} opacity={0.15} rx={4} />
              {s.values.map((v, j) => <circle key={j} cx={sx(f, v)} cy={y + ((j % 3) - 1) * 6} r={6} fill={palette[i]} opacity={0.85} />)}
              <line x1={sx(f, m)} x2={sx(f, m)} y1={y - 18} y2={y + 18} stroke="var(--ink)" strokeWidth={2} />
            </g>
          )
        })}
      </Svg>
      <div className="table-wrap mt">
        <table className="data">
          <thead>
            <tr>
              <th>Série</th>
              <th>Moyenne</th>
              <th>Étendue</th>
              <th>Écart-type σ</th>
              <th>CV</th>
            </tr>
          </thead>
          <tbody>
            {sets.map((s) => (
              <tr key={s.label}>
                <td>{s.label}</td>
                <td>{fmt(mean(s.values), 2)}</td>
                <td>{fmt(Math.max(...s.values) - Math.min(...s.values), 2)}</td>
                <td>{fmt(stdPop(s.values), 3)}</td>
                <td>{fmt((100 * stdPop(s.values)) / mean(s.values), 1)} %</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted" style={{ marginTop: 8 }}>Même moyenne, dispersion très différente : la moyenne seule ne décrit pas une série. La bande colorée représente x̄ ± σ.</p>
    </div>
  )
}


