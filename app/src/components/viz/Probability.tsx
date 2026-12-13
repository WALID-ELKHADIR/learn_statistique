/** Probabilités : lois discrètes (diagramme en bâtons + fonction de répartition) et diagramme de Venn interactif. */
import { useState } from 'react'
import { binomial, geometric, poisson } from '../../engine/stats/distributions'
import { Tex } from '../ui/Rich'
import { Axes, fmt, frame, Seg, Slider, Svg, sx, sy } from './plot'

type Law = 'binomial' | 'poisson' | 'geometric' | 'custom'

export function DiscreteLaw(props: { law?: Law; n?: number; p?: number; lambda?: number; values?: number[]; probs?: number[]; showCdf?: boolean; fixed?: boolean }) {
  const [law, setLaw] = useState<Law>(props.law ?? 'binomial')
  const [n, setN] = useState(props.n ?? 10)
  const [p, setP] = useState(props.p ?? 0.3)
  const [lambda, setLambda] = useState(props.lambda ?? 3)
  const [cdf, setCdf] = useState(props.showCdf ?? false)

  let xs: number[]
  let ps: number[]
  let mean: number
  let variance: number
  let texLaw: string
  if (law === 'custom') {
    xs = props.values ?? [0, 1]
    ps = props.probs ?? [0.5, 0.5]
    mean = xs.reduce((a, x, i) => a + x * ps[i], 0)
    variance = xs.reduce((a, x, i) => a + x * x * ps[i], 0) - mean ** 2
    texLaw = 'X'
  } else if (law === 'binomial') {
    xs = Array.from({ length: n + 1 }, (_, k) => k)
    ps = xs.map((k) => binomial.pmf(k, n, p))
    mean = n * p
    variance = n * p * (1 - p)
    texLaw = `\\mathcal B(${n} ; ${fmt(p)})`
  } else if (law === 'poisson') {
    const kmax = Math.max(10, Math.ceil(lambda + 4 * Math.sqrt(lambda)))
    xs = Array.from({ length: kmax + 1 }, (_, k) => k)
    ps = xs.map((k) => poisson.pmf(k, lambda))
    mean = lambda
    variance = lambda
    texLaw = `\\mathcal P(${fmt(lambda)})`
  } else {
    const kmax = Math.max(10, Math.ceil(4 / p))
    xs = Array.from({ length: Math.min(kmax, 30) }, (_, k) => k + 1)
    ps = xs.map((k) => geometric.pmf(k, p))
    mean = 1 / p
    variance = (1 - p) / p ** 2
    texLaw = `\\mathcal G(${fmt(p)})`
  }
  const F = ps.reduce<number[]>((out, q, i) => [...out, (i ? out[i - 1] : 0) + q], [])
  const f = frame(xs[0] - 0.8, xs[xs.length - 1] + 0.8, 0, cdf ? 1.05 : Math.max(...ps) * 1.2, 640, 250)
  const showAllLabels = xs.length <= 16
  return (
    <div>
      {!props.fixed && props.law !== 'custom' && (
        <div className="row" style={{ marginBottom: 8 }}>
          <Seg label="Loi" value={law} onChange={setLaw} options={[{ id: 'binomial', label: 'Binomiale' }, { id: 'poisson', label: 'Poisson' }, { id: 'geometric', label: 'Géométrique' }]} />
        </div>
      )}
      <Svg f={f} label={cdf ? 'Fonction de répartition' : 'Loi de probabilité en bâtons'}>
        <Axes f={f} xTicks={showAllLabels ? xs : xs.filter((x) => x % 5 === 0)} xFmt={(v) => String(v)} />
        {cdf && <line x1={sx(f, f.x0)} x2={sx(f, xs[0])} y1={sy(f, 0)} y2={sy(f, 0)} stroke="var(--t2)" strokeWidth={2.5} />}
        {cdf
          ? xs.map((x, i) => (
              <g key={x}>
                <line x1={sx(f, x)} x2={sx(f, i + 1 < xs.length ? xs[i + 1] : f.x1)} y1={sy(f, F[i])} y2={sy(f, F[i])} stroke="var(--t2)" strokeWidth={2.5} />
                <circle cx={sx(f, x)} cy={sy(f, F[i])} r={3.5} fill="var(--t2)" />
              </g>
            ))
          : xs.map((x, i) => (
              <g key={x}>
                <line x1={sx(f, x)} x2={sx(f, x)} y1={sy(f, 0)} y2={sy(f, ps[i])} stroke="var(--majorelle)" strokeWidth={6} strokeLinecap="round" />
                {showAllLabels && ps[i] > 0.004 && (
                  <text x={sx(f, x)} y={sy(f, ps[i]) - 7} textAnchor="middle" style={{ fontSize: 10 }}>
                    {fmt(ps[i], 3)}
                  </text>
                )}
              </g>
            ))}
        {!cdf && <line x1={sx(f, mean)} x2={sx(f, mean)} y1={sy(f, 0)} y2={f.m.t} stroke="var(--saffron)" strokeDasharray="4 3" strokeWidth={2} />}
      </Svg>
      {!cdf && (
        <div className="legend">
          <span>
            <i style={{ background: 'var(--saffron)' }} />
            espérance E(X)
          </span>
        </div>
      )}
      <div className="viz-controls">
        {!props.fixed && law === 'binomial' && <Slider label="n" value={n} min={1} max={40} step={1} onChange={setN} display={String(n)} />}
        {!props.fixed && (law === 'binomial' || law === 'geometric') && <Slider label="p" value={p} min={0.05} max={0.95} step={0.05} onChange={setP} />}
        {!props.fixed && law === 'poisson' && <Slider label={<Tex>{'\\lambda'}</Tex>} value={lambda} min={0.5} max={15} step={0.5} onChange={setLambda} />}
        <label className="row small">
          <input type="checkbox" checked={cdf} onChange={(e) => setCdf(e.target.checked)} /> Afficher la fonction de répartition F(x) = P(X ≤ x)
        </label>
      </div>
      {!props.fixed && (
        <div className="viz-readout">
          <span>
            <Tex>{texLaw}</Tex>
          </span>
          <span>E(X) = <b>{fmt(mean, 4)}</b></span>
          <span>V(X) = <b>{fmt(variance, 4)}</b></span>
          <span>Somme des probabilités = <b>{fmt(F[F.length - 1], 4)}</b></span>
        </div>
      )}
    </div>
  )
}

/** Diagramme de Venn : P(A), P(B), P(A ∩ B) réglables ; calcule union, conditionnelles, indépendance. */
export function Venn() {
  const [pa, setPa] = useState(0.5)
  const [pb, setPb] = useState(0.4)
  const [pab, setPab] = useState(0.2)
  const lowBound = Math.max(0, pa + pb - 1)
  const i2 = Math.max(lowBound, Math.min(pab, pa, pb))
  const union = pa + pb - i2
  const indep = Math.abs(i2 - pa * pb) < 0.005
  const [sel, setSel] = useState<'union' | 'inter' | 'aNotB' | 'cond'>('union')
  const W = 640
  const H = 230
  const r = 85
  // distance entre centres : plus l'intersection est grande, plus les cercles se chevauchent
  const overlap = i2 / Math.max(0.01, Math.min(pa, pb))
  const d = 2 * r * (1 - 0.75 * overlap)
  const ca = { x: W / 2 - d / 2, y: H / 2 }
  const cb = { x: W / 2 + d / 2, y: H / 2 }
  const fills: Record<string, { a: string; b: string; ab: string }> = {
    union: { a: 'var(--majorelle)', b: 'var(--majorelle)', ab: 'var(--majorelle)' },
    inter: { a: 'transparent', b: 'transparent', ab: 'var(--majorelle)' },
    aNotB: { a: 'var(--majorelle)', b: 'transparent', ab: 'transparent' },
    cond: { a: 'transparent', b: 'var(--saffron)', ab: 'var(--majorelle)' },
  }
  const fl = fills[sel]
  const result = {
    union: { tex: `P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = ${fmt(pa)} + ${fmt(pb)} - ${fmt(i2)} = ${fmt(union, 3)}` },
    inter: { tex: `P(A \\cap B) = ${fmt(i2, 3)}` },
    aNotB: { tex: `P(A \\cap \\bar B) = P(A) - P(A \\cap B) = ${fmt(pa - i2, 3)}` },
    cond: { tex: `P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{${fmt(i2)}}{${fmt(pb)}} = ${fmt(i2 / pb, 3)}` },
  }[sel]
  return (
    <div>
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg label="Événement à colorier" value={sel} onChange={setSel} options={[{ id: 'union', label: 'A ∪ B' }, { id: 'inter', label: 'A ∩ B' }, { id: 'aNotB', label: 'A sans B' }, { id: 'cond', label: 'A sachant B' }]} />
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Diagramme de Venn des événements A et B">
        <defs>
          <clipPath id="clipA">
            <circle cx={ca.x} cy={ca.y} r={r} />
          </clipPath>
          <clipPath id="clipB">
            <circle cx={cb.x} cy={cb.y} r={r} />
          </clipPath>
        </defs>
        <rect x={20} y={8} width={W - 40} height={H - 16} rx={10} fill="none" stroke="var(--line-strong)" />
        <text x={32} y={28}>Ω</text>
        <circle cx={ca.x} cy={ca.y} r={r} fill={fl.a} opacity={0.3} />
        <circle cx={cb.x} cy={cb.y} r={r} fill={fl.b} opacity={0.3} />
        <g clipPath="url(#clipA)">
          <circle cx={cb.x} cy={cb.y} r={r} fill={fl.ab} opacity={sel === 'aNotB' ? 0 : 0.55} />
          {sel === 'aNotB' && <circle cx={cb.x} cy={cb.y} r={r} fill="var(--surface)" />}
        </g>
        {sel === 'aNotB' && <circle cx={ca.x} cy={ca.y} r={r} fill="none" />}
        <circle cx={ca.x} cy={ca.y} r={r} fill="none" stroke="var(--majorelle)" strokeWidth={2} />
        <circle cx={cb.x} cy={cb.y} r={r} fill="none" stroke="var(--t2)" strokeWidth={2} />
        <text x={ca.x - r * 0.55} y={ca.y} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 15, fontWeight: 700 }}>A</text>
        <text x={cb.x + r * 0.55} y={cb.y} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 15, fontWeight: 700 }}>B</text>
      </svg>
      <div className="viz-controls">
        <Slider label="P(A)" value={pa} min={0.05} max={0.95} step={0.05} onChange={setPa} />
        <Slider label="P(B)" value={pb} min={0.05} max={0.95} step={0.05} onChange={setPb} />
        <Slider label="P(A ∩ B)" value={i2} min={lowBound} max={Math.min(pa, pb)} step={0.01} onChange={setPab} />
      </div>
      <div className="card-flat mt">
        <Tex display>{result.tex}</Tex>
        <p className="small" style={{ margin: 0 }}>
          P(A) × P(B) = {fmt(pa * pb, 3)} {indep ? '= P(A ∩ B) : A et B sont indépendants.' : `≠ P(A ∩ B) = ${fmt(i2, 3)} : A et B ne sont pas indépendants.`}
          {i2 === 0 && ' Ici A et B sont incompatibles (A ∩ B = ∅) — incompatibles ne veut pas dire indépendants.'}
        </p>
      </div>
    </div>
  )
}
