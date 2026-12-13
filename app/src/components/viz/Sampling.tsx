/** Échantillonnage : simulateur du TCL, intervalles de confiance répétés, biais des estimateurs, vraisemblance. */
import { useMemo, useRef, useState } from 'react'
import { normal, student } from '../../engine/stats/distributions'
import { createRng, populations, randNormal, type PopulationKind } from '../../engine/stats/random'
import { Tex } from '../ui/Rich'
import { Axes, curvePath, fmt, frame, Seg, Slider, Svg, sx, sy } from './plot'

function histogram(values: number[], x0: number, x1: number, bins: number) {
  const w = (x1 - x0) / bins
  const counts = new Array(bins).fill(0)
  for (const v of values) {
    const i = Math.floor((v - x0) / w)
    if (i >= 0 && i < bins) counts[i]++
  }
  return { w, dens: counts.map((c) => c / (values.length * w || 1)) }
}

// ------------------------------------------------------------------ TCL

export function CltSimulator() {
  const [kind, setKind] = useState<PopulationKind>('exponential')
  const [n, setN] = useState(5)
  const [means, setMeans] = useState<number[]>([])
  const seed = useRef(12345)
  const pop = populations[kind]
  const se = pop.sd / Math.sqrt(n)

  const draw = (k: number) => {
    const rng = createRng(seed.current++)
    const out: number[] = []
    for (let j = 0; j < k; j++) {
      let s = 0
      for (let i = 0; i < n; i++) s += pop.sample(rng)
      out.push(s / n)
    }
    setMeans((m) => [...m, ...out].slice(-20000))
  }

  const [x0, x1] = pop.domain
  const popF = frame(x0, x1, 0, Math.max(...Array.from({ length: 200 }, (_, i) => pop.pdf(x0 + ((x1 - x0) * i) / 199))) * 1.15 || 1, 640, 150)
  const h = histogram(means, x0, x1, 60)
  const ymax = Math.max(normal.pdf(pop.mean, pop.mean, se) * 1.1, ...h.dens) || 1
  const f = frame(x0, x1, 0, ymax, 640, 260)
  const m = means.length ? means.reduce((a, b) => a + b, 0) / means.length : NaN
  const sd = means.length > 1 ? Math.sqrt(means.reduce((a, b) => a + (b - m) ** 2, 0) / (means.length - 1)) : NaN

  return (
    <div>
      <div className="row" style={{ marginBottom: 6 }}>
        <select className="select" value={kind} aria-label="Population" onChange={(e) => { setKind(e.target.value as PopulationKind); setMeans([]) }}>
          {Object.values(populations).map((p) => (
            <option key={p.kind} value={p.kind}>
              {p.label}
            </option>
          ))}
        </select>
      </div>
      <p className="small muted" style={{ margin: '4px 0' }}>Population de départ (moyenne μ = {fmt(pop.mean, 3)}, écart-type σ = {fmt(pop.sd, 3)})</p>
      <Svg f={popF} label="Distribution de la population">
        <Axes f={popF} yTicks={[]} grid={false} />
        {kind === 'bernoulli' ? (
          [0, 1].map((v) => <rect key={v} x={sx(popF, v) - 14} width={28} y={sy(popF, pop.pdf(v))} height={sy(popF, 0) - sy(popF, pop.pdf(v))} fill="var(--t2)" opacity={0.7} />)
        ) : (
          <path d={curvePath(popF, pop.pdf)} fill="none" stroke="var(--t2)" strokeWidth={2} />
        )}
      </Svg>
      <p className="small muted" style={{ margin: '10px 0 4px' }}>
        Distribution des {means.length} moyennes <Tex>{'\\bar X_n'}</Tex> observées (n = {n})
      </p>
      <Svg f={f} label="Histogramme des moyennes d'échantillons et courbe normale du TCL">
        <Axes f={f} yTicks={[]} />
        {h.dens.map((d, i) => (
          <rect key={i} x={sx(f, x0 + i * h.w) + 0.5} width={Math.max(0, sx(f, x0 + (i + 1) * h.w) - sx(f, x0 + i * h.w) - 1)} y={sy(f, d)} height={sy(f, 0) - sy(f, d)} fill="var(--majorelle)" opacity={0.55} />
        ))}
        <path d={curvePath(f, (x) => normal.pdf(x, pop.mean, se))} fill="none" stroke="var(--saffron)" strokeWidth={2.5} />
      </Svg>
      <div className="legend">
        <span>
          <i style={{ background: 'var(--majorelle)', opacity: 0.6 }} />
          moyennes simulées
        </span>
        <span>
          <i style={{ background: 'var(--saffron)' }} />
          prédiction du TCL : <Tex>{`\\mathcal N\\big(\\mu ; \\sigma^2/n\\big)`}</Tex>
        </span>
      </div>
      <div className="viz-controls">
        <Slider label="Taille d’échantillon n" value={n} min={1} max={100} step={1} onChange={(v) => { setN(v); setMeans([]) }} display={String(n)} />
        <div className="row">
          <button className="btn btn-sm" type="button" onClick={() => draw(1)}>
            Tirer 1 échantillon
          </button>
          <button className="btn btn-sm" type="button" onClick={() => draw(500)}>
            Tirer 500
          </button>
          <button className="btn btn-sm btn-ghost" type="button" onClick={() => setMeans([])}>
            Effacer
          </button>
        </div>
      </div>
      <div className="viz-readout">
        <span>
          Moyenne des <Tex>{'\\bar X'}</Tex> : <b>{fmt(m, 3)}</b> (théorie μ = {fmt(pop.mean, 3)})
        </span>
        <span>
          Écart-type des <Tex>{'\\bar X'}</Tex> : <b>{fmt(sd, 3)}</b> (théorie <Tex>{'\\sigma/\\sqrt n'}</Tex> = {fmt(se, 3)})
        </span>
      </div>
      <p className="small muted mt">
        Augmentez n : même si la population est très asymétrique, l’histogramme des moyennes devient une cloche de plus en plus étroite. C’est le TCL : la loi de <Tex>{'\\bar X_n'}</Tex> tend vers une normale ; la population, elle, ne change pas.
      </p>
    </div>
  )
}

// ------------------------------------------------------------------ IC

interface Interval {
  lo: number
  hi: number
  center: number
  hit: boolean
}

export function CiVisualizer(props: { mode?: 'z' | 't' | 'proportion' | 'diff' }) {
  const [mode, setMode] = useState<'z' | 't' | 'proportion'>(props.mode === 'proportion' ? 'proportion' : props.mode === 'z' ? 'z' : props.mode === 'diff' ? 'z' : 't')
  const [n, setN] = useState(20)
  const [level, setLevel] = useState(0.95)
  const [intervals, setIntervals] = useState<Interval[]>([])
  const seed = useRef(777)
  const mu = 50
  const sigma = 10
  const p = 0.3
  const truth = mode === 'proportion' ? p : mu

  const one = (rng: () => number): Interval => {
    if (mode === 'proportion') {
      let k = 0
      for (let i = 0; i < n; i++) if (rng() < p) k++
      const ph = k / n
      const u = normal.inv(1 - (1 - level) / 2)
      const e = u * Math.sqrt((ph * (1 - ph)) / n)
      return { lo: ph - e, hi: ph + e, center: ph, hit: ph - e <= p && p <= ph + e }
    }
    const xs = Array.from({ length: n }, () => randNormal(rng, mu, sigma))
    const m = xs.reduce((a, b) => a + b, 0) / n
    let e: number
    if (mode === 'z') e = normal.inv(1 - (1 - level) / 2) * (sigma / Math.sqrt(n))
    else {
      const s = Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1))
      e = student.inv(1 - (1 - level) / 2, n - 1) * (s / Math.sqrt(n))
    }
    return { lo: m - e, hi: m + e, center: m, hit: m - e <= mu && mu <= m + e }
  }
  const draw = (k: number) => {
    const rng = createRng(seed.current++)
    const out = Array.from({ length: k }, () => one(rng))
    setIntervals((iv) => [...iv, ...out].slice(-100))
  }
  const span = mode === 'proportion' ? 0.35 : 18
  const f = frame(truth - span, truth + span, 0, 100, 640, 330, { t: 10, r: 16, b: 30, l: 16 })
  const hits = intervals.filter((i) => i.hit).length
  const formula =
    mode === 'z'
      ? `\\left[\\bar x \\pm u_{1-\\alpha/2}\\,\\frac{\\sigma}{\\sqrt n}\\right]`
      : mode === 't'
        ? `\\left[\\bar x \\pm t_{n-1;1-\\alpha/2}\\,\\frac{s^*}{\\sqrt n}\\right]`
        : `\\left[\\hat p \\pm u_{1-\\alpha/2}\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}\\right]`
  return (
    <div>
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg label="Type d'intervalle" value={mode} onChange={(m) => { setMode(m); setIntervals([]) }} options={[{ id: 'z', label: 'Moyenne, σ connu' }, { id: 't', label: 'Moyenne, σ inconnu' }, { id: 'proportion', label: 'Proportion' }]} />
      </div>
      <Svg f={f} label="Intervalles de confiance successifs et vraie valeur du paramètre">
        <line x1={sx(f, truth)} x2={sx(f, truth)} y1={f.m.t} y2={f.h - f.m.b} stroke="var(--ink)" strokeWidth={1.5} />
        <text x={sx(f, truth)} y={f.h - 8} textAnchor="middle" style={{ fill: 'var(--ink)', fontWeight: 700 }}>
          vraie valeur {mode === 'proportion' ? `p = ${fmt(p)}` : `μ = ${mu}`} (inconnue en pratique)
        </text>
        {intervals.map((iv, i) => {
          const y = f.m.t + 4 + i * ((f.h - f.m.t - f.m.b - 10) / 100)
          const col = iv.hit ? 'var(--teal)' : 'var(--coral)'
          return (
            <g key={i}>
              <line x1={sx(f, Math.max(iv.lo, f.x0))} x2={sx(f, Math.min(iv.hi, f.x1))} y1={y} y2={y} stroke={col} strokeWidth={iv.hit ? 1.6 : 2.4} />
              <circle cx={sx(f, iv.center)} cy={y} r={1.6} fill={col} />
            </g>
          )
        })}
      </Svg>
      <div className="legend">
        <span>
          <i style={{ background: 'var(--teal)' }} />
          contient la vraie valeur
        </span>
        <span>
          <i style={{ background: 'var(--coral)' }} />
          la manque
        </span>
      </div>
      <div className="viz-controls">
        <Slider label="Taille n" value={n} min={5} max={200} step={1} onChange={(v) => { setN(v); setIntervals([]) }} display={String(n)} />
        <Slider label="Niveau de confiance 1 − α" value={level} min={0.8} max={0.99} step={0.01} onChange={(v) => { setLevel(v); setIntervals([]) }} display={`${Math.round(level * 100)} %`} />
        <div className="row">
          <button className="btn btn-sm" type="button" onClick={() => draw(1)}>
            1 échantillon
          </button>
          <button className="btn btn-sm" type="button" onClick={() => draw(20)}>
            20 échantillons
          </button>
          <button className="btn btn-sm btn-ghost" type="button" onClick={() => setIntervals([])}>
            Effacer
          </button>
        </div>
      </div>
      <div className="viz-readout">
        <span>
          Formule : <Tex>{formula}</Tex>
        </span>
        <span>
          Couverture observée : <b>{intervals.length ? `${hits}/${intervals.length} = ${fmt((100 * hits) / intervals.length, 1)} %` : '—'}</b> (attendue ≈ {Math.round(level * 100)} %)
        </span>
      </div>
      <p className="small muted mt">
        Chaque échantillon donne un intervalle différent ; le paramètre, lui, est fixe. « 95 % » décrit la méthode : environ 95 intervalles sur 100 contiennent la vraie valeur. Un intervalle déjà calculé la contient ou non — on ne dit pas « μ a 95 % de chances d’être dedans ».
        {props.mode === 'diff' && ' Le même principe vaut pour une différence de moyennes ou de proportions : la vraie valeur est alors μ₁ − μ₂.'}
      </p>
    </div>
  )
}

// ------------------------------------------------------------------ biais (n vs n − 1)

export function BiasSimulator() {
  const [n, setN] = useState(5)
  const [reps, setReps] = useState(0)
  const [acc, setAcc] = useState({ biased: 0, corrected: 0, k: 0 })
  const seed = useRef(99)
  const sigma2 = 4
  const run = (k: number) => {
    const rng = createRng(seed.current++)
    let b = 0
    let c = 0
    for (let j = 0; j < k; j++) {
      const xs = Array.from({ length: n }, () => randNormal(rng, 10, 2))
      const m = xs.reduce((a, x) => a + x, 0) / n
      const ss = xs.reduce((a, x) => a + (x - m) ** 2, 0)
      b += ss / n
      c += ss / (n - 1)
    }
    setAcc((a) => ({ biased: a.biased + b, corrected: a.corrected + c, k: a.k + k }))
    setReps((r) => r + k)
  }
  const mb = acc.k ? acc.biased / acc.k : NaN
  const mc = acc.k ? acc.corrected / acc.k : NaN
  const f = frame(0, 3, 0, 5, 640, 200, { t: 14, r: 16, b: 30, l: 44 })
  const bars = [
    { label: 'S²n (divise par n)', v: mb, col: 'var(--coral)' },
    { label: 'S*² (divise par n − 1)', v: mc, col: 'var(--teal)' },
  ]
  return (
    <div>
      <p className="small muted" style={{ marginTop: 0 }}>
        Population <Tex>{'\\mathcal N(10 ; 2^2)'}</Tex> : la vraie variance vaut <Tex>{'\\sigma^2 = 4'}</Tex>. On tire beaucoup d’échantillons de taille n et on fait la moyenne de chaque estimateur.
      </p>
      <Svg f={f} label="Moyenne des deux estimateurs de la variance">
        <Axes f={f} xTicks={[]} yTicks={[0, 1, 2, 3, 4, 5]} />
        <line x1={f.m.l} x2={f.w - f.m.r} y1={sy(f, sigma2)} y2={sy(f, sigma2)} stroke="var(--ink)" strokeDasharray="5 4" />
        <text x={f.w - f.m.r} y={sy(f, sigma2) - 6} textAnchor="end" style={{ fill: 'var(--ink)' }}>
          σ² = 4
        </text>
        {bars.map((b, i) => (
          <g key={i}>
            <rect x={sx(f, 0.55 + i * 1.3)} width={sx(f, 1.4) - sx(f, 0.55)} y={sy(f, Number.isFinite(b.v) ? b.v : 0)} height={sy(f, 0) - sy(f, Number.isFinite(b.v) ? b.v : 0)} fill={b.col} opacity={0.75} rx={4} />
            <text x={sx(f, 0.97 + i * 1.3)} y={f.h - 10} textAnchor="middle">
              {b.label}
            </text>
          </g>
        ))}
      </Svg>
      <div className="viz-controls">
        <Slider label="Taille n" value={n} min={2} max={30} step={1} onChange={(v) => { setN(v); setAcc({ biased: 0, corrected: 0, k: 0 }); setReps(0) }} display={String(n)} />
        <div className="row">
          <button className="btn btn-sm" type="button" onClick={() => run(1000)}>
            Simuler 1 000 échantillons
          </button>
        </div>
      </div>
      <div className="viz-readout">
        <span>Échantillons : <b>{reps}</b></span>
        <span>Moyenne de S²n : <b>{fmt(mb, 3)}</b> (théorie <Tex>{`\\tfrac{n-1}{n}\\sigma^2 = ${fmt(((n - 1) / n) * 4, 3)}`}</Tex>)</span>
        <span>Moyenne de S*² : <b>{fmt(mc, 3)}</b> (théorie 4)</span>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ vraisemblance

export function Likelihood() {
  const [model, setModel] = useState<'bernoulli' | 'poisson' | 'exponential'>('bernoulli')
  const [theta, setTheta] = useState(0.5)
  const data = useMemo(() => {
    if (model === 'bernoulli') return [1, 0, 1, 1, 0, 1, 0, 1, 1, 0]
    if (model === 'poisson') return [2, 4, 3, 1, 5, 3, 2, 4]
    return [0.8, 2.1, 0.4, 1.6, 0.9, 3.2, 1.1, 0.5]
  }, [model])
  const n = data.length
  const sum = data.reduce((a, b) => a + b, 0)
  const mle = model === 'exponential' ? n / sum : sum / n
  const logL = (t: number) => {
    if (t <= 0) return NaN
    if (model === 'bernoulli') return t >= 1 ? NaN : sum * Math.log(t) + (n - sum) * Math.log(1 - t)
    if (model === 'poisson') return sum * Math.log(t) - n * t
    return n * Math.log(t) - t * sum
  }
  const range: [number, number] = model === 'bernoulli' ? [0.02, 0.98] : model === 'poisson' ? [0.5, 6] : [0.1, 2.5]
  const vals = Array.from({ length: 100 }, (_, i) => logL(range[0] + ((range[1] - range[0]) * i) / 99)).filter(Number.isFinite)
  const ymin = Math.min(...vals)
  const ymax = logL(mle)
  const f = frame(range[0], range[1], ymin, ymax + (ymax - ymin) * 0.08, 640, 260, { t: 14, r: 16, b: 34, l: 52 })
  const t = Math.min(Math.max(theta, range[0]), range[1])
  const lawTex = { bernoulli: '\\mathcal B(p)', poisson: '\\mathcal P(\\lambda)', exponential: '\\mathcal E(\\alpha)' }[model]
  const mleTex = { bernoulli: '\\hat p = \\bar x', poisson: '\\hat\\lambda = \\bar x', exponential: '\\hat\\alpha = 1/\\bar x' }[model]
  return (
    <div>
      <div className="row" style={{ marginBottom: 8 }}>
        <Seg label="Modèle" value={model} onChange={(m) => { setModel(m); setTheta(m === 'bernoulli' ? 0.5 : m === 'poisson' ? 2 : 1) }} options={[{ id: 'bernoulli', label: 'Bernoulli' }, { id: 'poisson', label: 'Poisson' }, { id: 'exponential', label: 'Exponentielle' }]} />
      </div>
      <p className="small" style={{ margin: '0 0 6px' }}>
        Données observées (<Tex>{`X \\sim ${lawTex}`}</Tex>, n = {n}) : {data.join(' ; ')}
      </p>
      <Svg f={f} label="Log-vraisemblance en fonction du paramètre">
        <Axes f={f} yFmt={(v) => fmt(v, 1)} xLabel="θ" />
        <path d={curvePath(f, logL, range[0], range[1])} fill="none" stroke="var(--majorelle)" strokeWidth={2.5} />
        <line x1={sx(f, mle)} x2={sx(f, mle)} y1={sy(f, f.y0)} y2={sy(f, ymax)} stroke="var(--teal)" strokeDasharray="4 3" />
        <circle cx={sx(f, mle)} cy={sy(f, ymax)} r={5} fill="var(--teal)" />
        {Number.isFinite(logL(t)) && <circle cx={sx(f, t)} cy={sy(f, logL(t))} r={6} fill="var(--saffron)" stroke="var(--surface)" strokeWidth={2} />}
      </Svg>
      <div className="viz-controls">
        <Slider label="Paramètre essayé θ" value={t} min={range[0]} max={range[1]} step={0.01} onChange={setTheta} />
      </div>
      <div className="viz-readout">
        <span>ln L(θ) = <b>{fmt(logL(t), 3)}</b></span>
        <span>
          Maximum en <Tex>{mleTex}</Tex> = <b>{fmt(mle, 3)}</b>
        </span>
      </div>
      <p className="small muted mt">L’EMV est la valeur du paramètre qui rend les données observées les plus vraisemblables : le sommet de la courbe, là où la dérivée de ln L s’annule (et la dérivée seconde est négative).</p>
    </div>
  )
}
