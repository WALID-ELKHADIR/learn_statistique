/** Lois continues : explorateur de la loi normale et explorateur des lois (normale, Student, χ², Fisher, exponentielle). */
import { useMemo, useState } from 'react'
import { chiSquare, exponential, fisher, normal, student } from '../../engine/stats/distributions'
import { Tex } from '../ui/Rich'
import { areaPath, Axes, curvePath, fmt, frame, Seg, Slider, Svg, sx, sy } from './plot'

// ------------------------------------------------------------------ loi normale

export function NormalExplorer() {
  const [mu, setMu] = useState(0)
  const [sigma, setSigma] = useState(1)
  const [mode, setMode] = useState<'between' | 'left' | 'right'>('between')
  const [a, setA] = useState(-1)
  const [b, setB] = useState(1)
  const f = frame(-10, 10, 0, 0.45)
  const pdf = (x: number) => normal.pdf(x, mu, sigma)
  const lo = mode === 'right' ? a : mode === 'left' ? -Infinity : Math.min(a, b)
  const hi = mode === 'left' ? a : mode === 'right' ? Infinity : Math.max(a, b)
  const prob = normal.cdf(hi, mu, sigma) - normal.cdf(lo, mu, sigma)
  const za = (a - mu) / sigma
  const zb = (b - mu) / sigma
  const formula =
    mode === 'left'
      ? `P(X \\le ${fmt(a)}) = \\Phi\\!\\left(\\tfrac{${fmt(a)} - ${fmt(mu)}}{${fmt(sigma)}}\\right) = \\Phi(${fmt(za)}) = ${fmt(prob, 4)}`
      : mode === 'right'
        ? `P(X \\ge ${fmt(a)}) = 1 - \\Phi(${fmt(za)}) = ${fmt(prob, 4)}`
        : `P(${fmt(Math.min(a, b))} \\le X \\le ${fmt(Math.max(a, b))}) = \\Phi(${fmt(Math.max(za, zb))}) - \\Phi(${fmt(Math.min(za, zb))}) = ${fmt(prob, 4)}`
  return (
    <div>
      <Svg f={f} label={`Densité de la loi normale de moyenne ${fmt(mu)} et d'écart-type ${fmt(sigma)}`}>
        <Axes f={f} xTicks={[-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10]} />
        <path d={curvePath(f, (x) => normal.pdf(x, 0, 1))} fill="none" stroke="var(--line-strong)" strokeDasharray="4 4" />
        <path d={areaPath(f, pdf, lo, hi)} fill="var(--majorelle)" opacity={0.25} />
        <path d={curvePath(f, pdf)} fill="none" stroke="var(--majorelle)" strokeWidth={2.5} />
        {[mu - sigma, mu + sigma].map((x) => (
          <line key={x} x1={sx(f, x)} x2={sx(f, x)} y1={sy(f, 0)} y2={sy(f, pdf(x))} stroke="var(--saffron)" strokeDasharray="3 3" />
        ))}
        <line x1={sx(f, mu)} x2={sx(f, mu)} y1={sy(f, 0)} y2={sy(f, pdf(mu))} stroke="var(--majorelle)" />
        <text x={sx(f, mu)} y={sy(f, pdf(mu)) - 6} textAnchor="middle" style={{ fill: 'var(--majorelle)' }}>
          μ
        </text>
      </Svg>
      <div className="legend">
        <span>
          <i style={{ background: 'var(--majorelle)' }} />
          <Tex>{`\\mathcal N(${fmt(mu)} ; ${fmt(sigma)}^2)`}</Tex>
        </span>
        <span>
          <i style={{ background: 'var(--line-strong)' }} />
          loi normale centrée réduite (repère)
        </span>
        <span>
          <i style={{ background: 'var(--saffron)' }} />
          μ ± σ
        </span>
      </div>
      <div className="viz-controls">
        <Slider label={<Tex>{'\\mu'}</Tex>} value={mu} min={-5} max={5} step={0.5} onChange={setMu} />
        <Slider label={<Tex>{'\\sigma'}</Tex>} value={sigma} min={0.5} max={4} step={0.1} onChange={setSigma} />
        <div className="stack" style={{ gap: 6 }}>
          <span className="small">Probabilité calculée</span>
          <Seg label="Type de probabilité" value={mode} onChange={setMode} options={[{ id: 'left', label: 'P(X ≤ a)' }, { id: 'between', label: 'P(a ≤ X ≤ b)' }, { id: 'right', label: 'P(X ≥ a)' }]} />
        </div>
        <Slider label="a" value={a} min={-10} max={10} step={0.1} onChange={setA} />
        {mode === 'between' && <Slider label="b" value={b} min={-10} max={10} step={0.1} onChange={setB} />}
      </div>
      <div className="card-flat mt">
        <Tex display>{formula}</Tex>
        <p className="small muted" style={{ margin: 0 }}>
          On centre et on réduit : <Tex>{'Z = \\frac{X-\\mu}{\\sigma} \\sim \\mathcal N(0;1)'}</Tex>, puis on lit <Tex>{'\\Phi'}</Tex> dans la table. Quand σ augmente, la courbe s’aplatit : l’aire totale reste égale à 1.
        </p>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ explorateur des lois

type Dist = 'normal' | 'student' | 'chi2' | 'fisher' | 'exponential'

const distLabels: Record<Dist, string> = { normal: 'Normale', student: 'Student', chi2: 'Khi-deux', fisher: 'Fisher', exponential: 'Exponentielle' }

export function DistributionExplorer(props: { dist?: Dist; df?: number; mark?: number; tails?: [number, number]; compareNormal?: boolean }) {
  const [dist, setDist] = useState<Dist>(props.dist ?? 'normal')
  const [df, setDf] = useState(props.df ?? 5)
  const [df2, setDf2] = useState(10)
  const [alpha, setAlpha] = useState(0.5)
  const [level, setLevel] = useState(props.tails ? props.tails[1] : 0.95)
  const [cmp, setCmp] = useState(props.compareNormal ?? dist === 'student')

  const model = useMemo(() => {
    switch (dist) {
      case 'normal':
        return { pdf: (x: number) => normal.pdf(x), inv: (p: number) => normal.inv(p), cdf: (x: number) => normal.cdf(x), x0: -4.5, x1: 4.5, mean: 0, variance: 1, tex: '\\mathcal N(0;1)', sym: true }
      case 'student':
        return { pdf: (x: number) => student.pdf(x, df), inv: (p: number) => student.inv(p, df), cdf: (x: number) => student.cdf(x, df), x0: -5, x1: 5, mean: df > 1 ? 0 : NaN, variance: df > 2 ? df / (df - 2) : Infinity, tex: `T_{${df}}`, sym: true }
      case 'chi2': {
        const hi = Math.max(12, df + 5 * Math.sqrt(2 * df))
        return { pdf: (x: number) => chiSquare.pdf(x, df), inv: (p: number) => chiSquare.inv(p, df), cdf: (x: number) => chiSquare.cdf(x, df), x0: 0, x1: hi, mean: df, variance: 2 * df, tex: `\\chi^2_{${df}}`, sym: false }
      }
      case 'fisher':
        return { pdf: (x: number) => fisher.pdf(x, df, df2), inv: (p: number) => fisher.inv(p, df, df2), cdf: (x: number) => fisher.cdf(x, df, df2), x0: 0, x1: 6, mean: df2 > 2 ? df2 / (df2 - 2) : NaN, variance: NaN, tex: `F(${df} ; ${df2})`, sym: false }
      case 'exponential':
        return { pdf: (x: number) => exponential.pdf(x, alpha), inv: (p: number) => -Math.log(1 - p) / alpha, cdf: (x: number) => exponential.cdf(x, alpha), x0: 0, x1: Math.max(6, 6 / alpha), mean: 1 / alpha, variance: 1 / alpha ** 2, tex: `\\mathcal E(${fmt(alpha)})`, sym: false }
    }
  }, [dist, df, df2, alpha])

  let ymax = 0
  for (let i = 0; i <= 200; i++) {
    const x = model.x0 + ((model.x1 - model.x0) * i) / 200 + 1e-6
    const y = model.pdf(x)
    if (Number.isFinite(y)) ymax = Math.max(ymax, y)
  }
  ymax = Math.min(ymax * 1.12, dist === 'chi2' && df <= 2 ? 0.6 : 3)
  if (cmp && dist === 'student') ymax = Math.max(ymax, 0.45)
  const f = frame(model.x0, model.x1, 0, ymax)

  const a = (1 - level) / 2
  const qLow = model.sym ? model.inv(a) : model.inv(a)
  const qHigh = model.inv(1 - a)
  const mark = props.mark
  return (
    <div>
      <div className="row" style={{ marginBottom: 10 }}>
        <Seg label="Loi" value={dist} onChange={(d) => { setDist(d); if (d === 'student') setCmp(true) }} options={(Object.keys(distLabels) as Dist[]).map((d) => ({ id: d, label: distLabels[d] }))} />
      </div>
      <Svg f={f} label={`Densité de la loi ${distLabels[dist]}`}>
        <Axes f={f} />
        <path d={areaPath(f, model.pdf, f.x0, qLow)} fill="var(--coral)" opacity={0.3} />
        <path d={areaPath(f, model.pdf, qHigh, f.x1)} fill="var(--coral)" opacity={0.3} />
        <path d={areaPath(f, model.pdf, qLow, qHigh)} fill="var(--majorelle)" opacity={0.12} />
        {cmp && dist === 'student' && <path d={curvePath(f, (x) => normal.pdf(x))} fill="none" stroke="var(--saffron)" strokeWidth={2} strokeDasharray="5 4" />}
        <path d={curvePath(f, model.pdf, f.x0 + 1e-4)} fill="none" stroke="var(--majorelle)" strokeWidth={2.5} />
        {[qLow, qHigh].map((q, i) => (
          <g key={i}>
            <line x1={sx(f, q)} x2={sx(f, q)} y1={sy(f, 0)} y2={f.m.t} stroke="var(--coral)" strokeDasharray="3 3" />
            <text x={sx(f, q)} y={f.m.t + 10} textAnchor={i ? 'start' : 'end'} dx={i ? 4 : -4} style={{ fill: 'var(--coral)' }}>
              {fmt(q, 3)}
            </text>
          </g>
        ))}
        {mark !== undefined && (
          <g>
            <line x1={sx(f, mark)} x2={sx(f, mark)} y1={sy(f, 0)} y2={f.m.t + 20} stroke="var(--teal)" strokeWidth={2} />
            <text x={sx(f, mark)} y={f.m.t + 32} dx={4} style={{ fill: 'var(--teal)', fontWeight: 700 }}>
              observé : {fmt(mark)}
            </text>
          </g>
        )}
      </Svg>
      <div className="legend">
        <span>
          <i style={{ background: 'var(--majorelle)' }} />
          <Tex>{model.tex}</Tex>
        </span>
        <span>
          <i style={{ background: 'var(--coral)', opacity: 0.5 }} />
          queues de probabilité {fmt(a, 4)} chacune
        </span>
        {cmp && dist === 'student' && (
          <span>
            <i style={{ background: 'var(--saffron)' }} />
            <Tex>{'\\mathcal N(0;1)'}</Tex> pour comparer
          </span>
        )}
      </div>
      <div className="viz-controls">
        {(dist === 'student' || dist === 'chi2' || dist === 'fisher') && <Slider label={dist === 'fisher' ? 'ddl du numérateur' : 'degrés de liberté'} value={df} min={1} max={dist === 'chi2' ? 40 : 30} step={1} onChange={setDf} display={String(df)} />}
        {dist === 'fisher' && <Slider label="ddl du dénominateur" value={df2} min={1} max={40} step={1} onChange={setDf2} display={String(df2)} />}
        {dist === 'exponential' && <Slider label={<Tex>{'\\alpha'}</Tex>} value={alpha} min={0.2} max={3} step={0.1} onChange={setAlpha} />}
        <Slider label="Probabilité centrale" value={level} min={0.5} max={0.99} step={0.005} onChange={setLevel} display={`${fmt(level * 100, 1)} %`} />
        {dist === 'student' && (
          <label className="row small">
            <input type="checkbox" checked={cmp} onChange={(e) => setCmp(e.target.checked)} /> Comparer à la loi normale
          </label>
        )}
      </div>
      <div className="viz-readout">
        <span>
          Quantiles : <Tex>{`q_{${fmt(a, 4)}} = ${fmt(qLow, 3)}`}</Tex> et <Tex>{`q_{${fmt(1 - a, 4)}} = ${fmt(qHigh, 3)}`}</Tex>
        </span>
        {Number.isFinite(model.mean) && <span>Espérance : <b>{fmt(model.mean, 3)}</b></span>}
        {Number.isFinite(model.variance) && <span>Variance : <b>{fmt(model.variance, 3)}</b></span>}
        {mark !== undefined && <span>P(X ≤ {fmt(mark)}) = <b>{fmt(model.cdf(mark), 4)}</b></span>}
      </div>
      <p className="small muted mt">
        {dist === 'student' && 'Plus les degrés de liberté augmentent, plus la loi de Student se rapproche de la normale : ses queues sont plus épaisses quand n est petit.'}
        {dist === 'chi2' && 'Le χ² est positif et asymétrique : ses deux quantiles ne sont pas opposés, il faut lire les deux dans la table.'}
        {dist === 'fisher' && 'Pour Fisher, l’ordre des degrés de liberté compte : F(ν₁ ; ν₂) n’est pas F(ν₂ ; ν₁). Rappel : f(ν₁ ; ν₂ ; α) = 1 / f(ν₂ ; ν₁ ; 1 − α).'}
        {dist === 'normal' && 'La loi normale centrée réduite est symétrique : u(1−α/2) = −u(α/2).'}
        {dist === 'exponential' && 'Loi sans mémoire, utilisée pour les durées de vie ; E(X) = 1/α.'}
      </p>
    </div>
  )
}

// ------------------------------------------------------------------ test d'hypothèse

export function HypothesisVisualizer(props: { test?: 'z' | 't'; df?: number }) {
  const [test, setTest] = useState<'z' | 't'>(props.test ?? 'z')
  const [df, setDf] = useState(props.df ?? 15)
  const [side, setSide] = useState<'two' | 'left' | 'right'>('two')
  const [alpha, setAlpha] = useState(0.05)
  const [stat, setStat] = useState(1.8)
  const pdf = (x: number) => (test === 'z' ? normal.pdf(x) : student.pdf(x, df))
  const cdf = (x: number) => (test === 'z' ? normal.cdf(x) : student.cdf(x, df))
  const inv = (p: number) => (test === 'z' ? normal.inv(p) : student.inv(p, df))
  const f = frame(-4.5, 4.5, 0, 0.45)
  const crit = side === 'two' ? [inv(alpha / 2), inv(1 - alpha / 2)] : side === 'left' ? [inv(alpha)] : [inv(1 - alpha)]
  const pval = side === 'two' ? 2 * (1 - cdf(Math.abs(stat))) : side === 'left' ? cdf(stat) : 1 - cdf(stat)
  const reject = pval < alpha
  const pRegion: [number, number][] = side === 'two' ? [[-10, -Math.abs(stat)], [Math.abs(stat), 10]] : side === 'left' ? [[-10, stat]] : [[stat, 10]]
  const rRegion: [number, number][] = side === 'two' ? [[-10, crit[0]], [crit[1], 10]] : side === 'left' ? [[-10, crit[0]]] : [[crit[0], 10]]
  const H1 = side === 'two' ? '\\neq' : side === 'left' ? '<' : '>'
  return (
    <div>
      <Svg f={f} label="Région de rejet et p-valeur d'un test">
        <Axes f={f} />
        {rRegion.map(([a, b], i) => <path key={`r${i}`} d={areaPath(f, pdf, a, b)} fill="var(--coral)" opacity={0.35} />)}
        {pRegion.map(([a, b], i) => <path key={`p${i}`} d={areaPath(f, pdf, a, b)} fill="var(--saffron)" opacity={0.45} />)}
        <path d={curvePath(f, pdf)} fill="none" stroke="var(--majorelle)" strokeWidth={2.5} />
        {crit.map((c) => (
          <g key={c}>
            <line x1={sx(f, c)} x2={sx(f, c)} y1={sy(f, 0)} y2={f.m.t} stroke="var(--coral)" strokeDasharray="4 3" />
            <text x={sx(f, c)} y={f.m.t + 8} textAnchor="middle" style={{ fill: 'var(--coral)' }}>
              {fmt(c, 3)}
            </text>
          </g>
        ))}
        <line x1={sx(f, stat)} x2={sx(f, stat)} y1={sy(f, 0) + 4} y2={sy(f, pdf(stat)) - 14} stroke="var(--ink)" strokeWidth={2.5} />
        <text x={sx(f, stat)} y={sy(f, pdf(stat)) - 18} textAnchor="middle" style={{ fill: 'var(--ink)', fontWeight: 700 }}>
          statistique observée
        </text>
      </Svg>
      <div className="legend">
        <span>
          <i style={{ background: 'var(--coral)', opacity: 0.6 }} />
          région de rejet (aire α)
        </span>
        <span>
          <i style={{ background: 'var(--saffron)' }} />
          p-valeur
        </span>
      </div>
      <div className="viz-controls">
        <div className="stack" style={{ gap: 6 }}>
          <span className="small">Loi sous H₀</span>
          <Seg label="Loi" value={test} onChange={setTest} options={[{ id: 'z', label: 'N(0;1)' }, { id: 't', label: 'Student' }]} />
        </div>
        <div className="stack" style={{ gap: 6 }}>
          <span className="small">Hypothèse alternative</span>
          <Seg label="Hypothèse alternative" value={side} onChange={setSide} options={[{ id: 'left', label: '<' }, { id: 'two', label: '≠' }, { id: 'right', label: '>' }]} />
        </div>
        <Slider label={<Tex>{'\\alpha'}</Tex>} value={alpha} min={0.01} max={0.2} step={0.01} onChange={setAlpha} />
        <Slider label="Statistique observée" value={stat} min={-4} max={4} step={0.05} onChange={setStat} />
        {test === 't' && <Slider label="ddl (n − 1)" value={df} min={1} max={40} step={1} onChange={setDf} display={String(df)} />}
      </div>
      <div className={`feedback ${reject ? 'ko' : 'ok'}`} style={{ marginTop: 14 }}>
        <Tex>{`H_0 : \\mu = \\mu_0 \\quad\\text{contre}\\quad H_1 : \\mu ${H1} \\mu_0`}</Tex>
        <p style={{ margin: '6px 0 0' }}>
          p-valeur = <b>{fmt(pval, 4)}</b> {reject ? '<' : '≥'} α = {fmt(alpha)} : {reject ? <b>on rejette H₀</b> : <b>on ne rejette pas H₀</b>}
          {reject ? ' (la statistique tombe dans la région de rejet).' : ' — cela ne prouve pas que H₀ est vraie : les données ne permettent pas de conclure contre elle.'}
        </p>
      </div>
    </div>
  )
}
