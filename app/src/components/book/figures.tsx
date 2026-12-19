/** Figures interactives propres au cours de révision. */
import { useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { chiSquareIndependence } from '../../engine/stats/hypothesis'
import { normal } from '../../engine/stats/distributions'
import { createRng, randNormal } from '../../engine/stats/random'
import { areaPath, Axes, curvePath, fmt, frame, Seg, Slider, Svg, sx, sy } from '../viz/plot'
import { Inline } from './Md'

/** abscisse (en unités du graphique) d'un évènement pointeur */
function pointerX(e: PointerEvent, svg: Element, f: ReturnType<typeof frame>) {
  const r = svg.getBoundingClientRect()
  const px = ((e.clientX - r.left) / r.width) * f.w
  return f.x0 + ((px - f.m.l) / (f.w - f.m.l - f.m.r)) * (f.x1 - f.x0)
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

/* ------------------------------------------------------------------ fil rouge */
export function Batteries() {
  const [mu0, setMu0] = useState(860)
  const [drag, setDrag] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const f = frame(828, 876, 0, 0.1, 640, 250, { t: 34, r: 14, b: 58, l: 14 })
  const pdf = (x: number) => normal.pdf(x, mu0, 5)
  const zz = (850 - mu0) / 5
  const reject = Math.abs(zz) > 1.96
  const [lo, hi] = [850 - 9.8, 850 + 9.8]
  const base = sy(f, 0)
  const move = (e: PointerEvent) => drag && setMu0(clamp(Math.round(pointerX(e, box.current!.querySelector('svg')!, f) * 2) / 2, 834, 870))
  return (
    <div
      className="fig-batteries"
      ref={box}
      onPointerMove={move}
      onPointerUp={() => setDrag(false)}
      onPointerLeave={() => setDrag(false)}
    >
      <Svg f={f} label={`Annonce du fabricant ${fmt(mu0, 1)} h, moyenne observée 850 h, intervalle de confiance de 840,2 à 859,8 h. ${reject ? 'On rejette.' : 'On ne rejette pas.'}`}>
        <path d={areaPath(f, pdf, mu0 - 9.8, mu0 + 9.8)} fill="var(--c4)" opacity={0.13} />
        <path d={areaPath(f, pdf, f.x0, mu0 - 9.8)} fill="var(--coral)" opacity={0.55} />
        <path d={areaPath(f, pdf, mu0 + 9.8, f.x1)} fill="var(--coral)" opacity={0.55} />
        <path d={curvePath(f, pdf)} fill="none" stroke="var(--ink-2)" strokeWidth={2} />
        <line x1={f.m.l} x2={f.w - f.m.r} y1={base} y2={base} className="axis" />
        {[830, 840, 850, 860, 870].map((v) => (
          <text key={v} x={sx(f, v)} y={base + 48} textAnchor="middle">
            {v} h
          </text>
        ))}
        <rect x={sx(f, lo)} y={base + 10} width={sx(f, hi) - sx(f, lo)} height={14} rx={7} fill="var(--majorelle)" />
        <circle cx={sx(f, 850)} cy={base + 17} r={10} fill="var(--surface)" stroke="var(--majorelle)" strokeWidth={4} />
        <line x1={sx(f, 850)} x2={sx(f, 850)} y1={base + 6} y2={f.m.t + 4} stroke="var(--majorelle)" strokeWidth={2} strokeDasharray="4 4" />
        <text x={sx(f, 850)} y={f.m.t - 4} textAnchor="middle" style={{ fill: 'var(--majorelle)', fontWeight: 700, fontSize: 14 }}>
          observé : 850 h
        </text>
        <g onPointerDown={() => setDrag(true)} style={{ cursor: drag ? 'grabbing' : 'grab', touchAction: 'none' }}>
          <rect x={sx(f, mu0) - 26} y={f.m.t} width={52} height={base - f.m.t + 30} fill="transparent" />
          <line x1={sx(f, mu0)} x2={sx(f, mu0)} y1={base + 28} y2={sy(f, pdf(mu0))} stroke={reject ? 'var(--coral)' : 'var(--teal)'} strokeWidth={3} />
          <circle cx={sx(f, mu0)} cy={sy(f, pdf(mu0))} r={9} fill={reject ? 'var(--coral)' : 'var(--teal)'} stroke="var(--surface)" strokeWidth={3} />
        </g>
      </Svg>
      <Slider label="Durée annoncée par le fabricant" value={mu0} min={834} max={870} step={0.5} onChange={setMu0} display={`${fmt(mu0, 1)} h`} />
      <dl className="fig-three">
        <div>
          <dt>Combien ?</dt>
          <dd>850 h</dd>
        </div>
        <div>
          <dt>Entre quoi et quoi ?</dt>
          <dd>840,2 à 859,8 h</dd>
        </div>
        <div data-verdict={reject ? 'ko' : 'ok'} aria-live="polite">
          <dt>{fmt(mu0, 1)} h, c’est plausible ?</dt>
          <dd>{reject ? 'Non, on rejette' : 'Oui, on ne rejette pas'}</dd>
          <small>
            Z = {fmt(zz, 2).replace('-', '−')}, seuil ±1,96
          </small>
        </div>
      </dl>
    </div>
  )
}

/* ------------------------------------------------------------------ sondages */
function Sondage() {
  const [n, setN] = useState(500)
  const [draws, setDraws] = useState<number[]>([])
  const p = 0.6
  const draw = (k: number) =>
    setDraws((d) => [
      ...d,
      ...Array.from({ length: k }, () => {
        let s = 0
        for (let i = 0; i < n; i++) if (Math.random() < p) s++
        return s / n
      }),
    ].slice(-400))
  const f = frame(0.45, 0.75, 0, 1, 640, 230, { t: 24, r: 14, b: 34, l: 14 })
  const bins = new Map<number, number>()
  const step = Math.min(9, (f.h - f.m.t - f.m.b - 8) / Math.max(1, ...countBins(draws)))
  const last = draws.at(-1)
  return (
    <>
      <Svg f={f} label={`${draws.length} sondages simulés autour de la vraie proportion 60 %`}>
        <Axes f={f} xTicks={[0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75]} yTicks={[]} xFmt={(v) => `${Math.round(v * 100)} %`} grid={false} />
        <line x1={sx(f, p)} x2={sx(f, p)} y1={f.m.t} y2={sy(f, 0)} stroke="var(--teal)" strokeWidth={2} strokeDasharray="5 4" />
        <text x={sx(f, p)} y={f.m.t - 8} textAnchor="middle" style={{ fill: 'var(--teal)', fontWeight: 700 }}>
          vraie proportion : 60 %
        </text>
        {draws.map((v, i) => {
          const b = Math.round(v * 200)
          const k = bins.get(b) ?? 0
          bins.set(b, k + 1)
          return <circle key={i} className="fig-drop" cx={sx(f, clamp(b / 200, 0.452, 0.748))} cy={sy(f, 0) - 6 - k * step} r={4.4} fill={i === draws.length - 1 ? 'var(--saffron)' : 'var(--majorelle)'} />
        })}
      </Svg>
      <div className="fig-controls">
        <div className="row">
          <button type="button" className="btn btn-sm" onClick={() => draw(1)}>
            Tirer un sondage
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => draw(50)}>
            50 d’un coup
          </button>
          <button type="button" className="btn btn-quiet btn-sm" onClick={() => setDraws([])} disabled={!draws.length}>
            Effacer
          </button>
        </div>
        <Slider
          label="Étudiants interrogés par sondage"
          value={n}
          min={50}
          max={2000}
          step={50}
          onChange={(v) => {
            setN(v)
            setDraws([])
          }}
          display={String(n)}
        />
      </div>
      <p className="fig-say" aria-live="polite">
        {last === undefined ? 'Lance un premier sondage.' : `Dernier sondage : ${fmt(last * 100, 1)} %. ${draws.length > 20 ? `Les ${draws.length} résultats vont de ${fmt(Math.min(...draws) * 100, 1)} à ${fmt(Math.max(...draws) * 100, 1)} %.` : 'Encore quelques-uns pour voir la forme.'}`}
      </p>
    </>
  )
}
function countBins(xs: number[]) {
  const m = new Map<number, number>()
  for (const v of xs) m.set(Math.round(v * 200), (m.get(Math.round(v * 200)) ?? 0) + 1)
  return [...m.values()]
}

/* ------------------------------------------------------------------ moyenne / médiane */
function Balance() {
  const start = [2, 2, 3, 8, 10]
  const [xs, setXs] = useState(start)
  const [drag, setDrag] = useState<number | null>(null)
  const box = useRef<HTMLDivElement>(null)
  const f = frame(0, 40, 0, 1, 640, 190, { t: 14, r: 20, b: 34, l: 20 })
  const beam = 96
  const s = [...xs].sort((a, b) => a - b)
  const mean = xs.reduce((a, b) => a + b, 0) / xs.length
  const med = s[2]
  const seen = new Map<number, number>()
  return (
    <div ref={box} onPointerMove={(e) => drag !== null && setXs(xs.map((x, i) => (i === drag ? clamp(Math.round(pointerX(e, box.current!.querySelector('svg')!, f)), 0, 40) : x)))} onPointerUp={() => setDrag(null)} onPointerLeave={() => setDrag(null)}>
      <Svg f={f} label={`Valeurs ${s.join(', ')} ; moyenne ${fmt(mean)} ; médiane ${med}`}>
        <line x1={sx(f, 0)} x2={sx(f, 40)} y1={beam} y2={beam} stroke="var(--ink-2)" strokeWidth={4} strokeLinecap="round" />
        {[0, 10, 20, 30, 40].map((v) => (
          <text key={v} x={sx(f, v)} y={f.h - 8} textAnchor="middle">
            {v}
          </text>
        ))}
        <g style={{ transition: drag === null ? 'transform .3s' : undefined, transform: `translateX(${sx(f, mean)}px)` }}>
          <path d={`M0,${beam + 3}l14,24h-28z`} fill="var(--coral)" />
          <text y={beam + 44} textAnchor="middle" style={{ fill: 'var(--coral)', fontWeight: 700, fontSize: 14 }}>
            moyenne {fmt(mean, 1)}
          </text>
        </g>
        <g style={{ transition: 'transform .3s', transform: `translateX(${sx(f, med)}px)` }}>
          <line y1={18} y2={beam} stroke="var(--majorelle)" strokeWidth={2} strokeDasharray="4 4" />
          <text y={13} textAnchor="middle" style={{ fill: 'var(--majorelle)', fontWeight: 700, fontSize: 14 }}>
            médiane {med}
          </text>
        </g>
        {xs.map((x, i) => {
          const k = seen.get(x) ?? 0
          seen.set(x, k + 1)
          return (
            <circle
              key={i}
              cx={sx(f, x)}
              cy={beam - 14 - k * 24}
              r={12}
              fill={i === 4 ? 'var(--saffron)' : 'var(--ink-2)'}
              stroke="var(--surface)"
              strokeWidth={2}
              style={{ cursor: 'grab', touchAction: 'none' }}
              onPointerDown={() => setDrag(i)}
            />
          )
        })}
      </Svg>
      <div className="fig-controls">
        <Slider label="Position du dernier point" value={xs[4]} min={0} max={40} step={1} onChange={(v) => setXs(xs.map((x, i) => (i === 4 ? v : x)))} display={String(xs[4])} />
        <button type="button" className="btn btn-quiet btn-sm" onClick={() => setXs(start)}>
          Revenir à 2, 2, 3, 8, 10
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ fléchettes */
function Flechettes() {
  const [bias, setBias] = useState(0)
  const [sd, setSd] = useState(2)
  const [seed, setSeed] = useState(3)
  const rng = createRng(seed)
  const darts = Array.from({ length: 36 }, () => [randNormal(rng), randNormal(rng)])
  const k = 19
  const eqm = sd * sd + bias * bias
  const f = frame(0, 1, 0, 1, 640, 280, { t: 0, r: 0, b: 0, l: 0 })
  const bar = (v: number) => Math.min(250, v * 14)
  return (
    <>
      <Svg f={f} label={`Cible : biais ${fmt(bias)}, variance ${fmt(sd * sd)}, EQM ${fmt(eqm)}`}>
        {[132, 100, 68, 36].map((r, i) => (
          <circle key={r} cx={150} cy={140} r={r} fill={i % 2 ? 'var(--surface)' : 'var(--c3)'} fillOpacity={i % 2 ? 1 : 0.14} stroke="var(--c3)" strokeOpacity={0.35} />
        ))}
        <circle cx={150} cy={140} r={5} fill="var(--c3)" />
        {darts.map(([a, b], i) => (
          <circle key={i} cx={clamp(150 + (bias + a * sd) * k, 4, 320)} cy={clamp(140 + b * sd * k, 4, 276)} r={5} fill="var(--saffron)" stroke="var(--ink)" strokeWidth={1.2} style={{ transition: 'cx .35s, cy .35s' }} />
        ))}
        <g transform="translate(352,0)">
          {(
            [
              ['Variance', sd * sd, 0, 'var(--majorelle)'],
              ['Biais au carré', bias * bias, 1, 'var(--coral)'],
            ] as const
          ).map(([label, v, i, c]) => (
            <g key={label}>
              <text x={0} y={58 + i * 58} style={{ fontSize: 14 }}>
                {label} : {fmt(v)}
              </text>
              <rect x={0} y={66 + i * 58} height={18} width={bar(v)} rx={3} fill={c} style={{ transition: 'width .3s' }} />
            </g>
          ))}
          <text x={0} y={178} style={{ fontSize: 16, fontWeight: 700, fill: 'var(--ink)' }}>
            EQM : {fmt(eqm)}
          </text>
          <rect x={0} y={186} height={18} width={Math.min(bar(sd * sd), 250)} fill="var(--majorelle)" style={{ transition: 'width .3s' }} />
          <rect x={bar(sd * sd)} y={186} height={18} width={Math.max(0, Math.min(bar(bias * bias), 270 - bar(sd * sd)))} fill="var(--coral)" style={{ transition: 'width .3s, x .3s' }} />
        </g>
      </Svg>
      <div className="fig-controls">
        <Slider label="Biais" value={bias} min={0} max={4} step={0.25} onChange={setBias} />
        <Slider label="Écart-type (dispersion)" value={sd} min={0.25} max={3} step={0.25} onChange={setSd} />
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSeed(seed + 1)}>
          Relancer les fléchettes
        </button>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ Cramér-Rao */
function Cramer() {
  const [n, setN] = useState(10)
  const [l, setL] = useState(4)
  const f = frame(2, 60, 0, 3.2, 640, 270)
  const floor = (x: number) => l / x
  return (
    <>
      <Svg f={f} label={`Loi de Poisson, n=${n} : borne ${fmt(l / n, 3)}`}>
        <Axes f={f} xLabel="taille n" yLabel="variance" yFmt={(v) => fmt(v, 1)} />
        <path d={areaPath(f, floor, 2, 60)} fill="var(--coral)" opacity={0.14} />
        <path d={curvePath(f, floor)} fill="none" stroke="var(--coral)" strokeWidth={2.5} />
        <text x={sx(f, 3.4)} y={sy(f, 0.12)} style={{ fill: 'var(--coral)', fontWeight: 700 }}>
          zone impossible
        </text>
        <line x1={sx(f, 2)} x2={sx(f, 60)} y1={sy(f, l / 2)} y2={sy(f, l / 2)} stroke="var(--muted)" strokeWidth={2} strokeDasharray="6 5" />
        <text x={sx(f, 60)} y={sy(f, l / 2) - 7} textAnchor="end">
          (X₁ + Xₙ)/2 : sans biais, mais ne s’améliore jamais
        </text>
        <line x1={sx(f, n)} x2={sx(f, n)} y1={sy(f, 0)} y2={sy(f, l / 2)} stroke="var(--line-strong)" />
        <circle cx={sx(f, n)} cy={sy(f, l / 2)} r={6} fill="var(--muted)" />
        <circle cx={sx(f, n)} cy={sy(f, floor(n))} r={8} fill="var(--teal)" stroke="var(--surface)" strokeWidth={2} />
        <text x={sx(f, n) + 12} y={sy(f, floor(n)) - 10} style={{ fill: 'var(--teal)', fontWeight: 700 }}>
          la moyenne touche le plancher
        </text>
      </Svg>
      <div className="fig-controls">
        <Slider label="Taille n" value={n} min={2} max={60} step={1} onChange={setN} display={String(n)} />
        <Slider label={<Inline md="Paramètre $\lambda$ (Poisson)" />} value={l} min={1} max={6} step={0.5} onChange={setL} />
      </div>
      <p className="fig-say">
        <Inline md={`$I_n = \\dfrac n\\lambda = ${fmt(n / l, 2)}$ et $BCR = \\dfrac\\lambda n = ${fmt(l / n, 3)}$`} />
      </p>
    </>
  )
}

/* ------------------------------------------------------------------ taille d'échantillon */
function Marge() {
  const [c, setC] = useState(5)
  const raw = ((1.96 * 40) / c) ** 2
  const n = Math.ceil(raw - 1e-9)
  const f = frame(0, 1000, 0, 16, 640, 270)
  const e = (x: number) => (1.96 * 40) / Math.sqrt(Math.max(x, 1))
  return (
    <>
      <Svg f={f} label={`Marge ${fmt(c)} h : ${n} batteries`}>
        <Axes f={f} xLabel="nombre de batteries n" yLabel="marge (h)" />
        <path d={curvePath(f, e, 24, 1000)} fill="none" stroke="var(--c4)" strokeWidth={3} />
        <path d={`M${f.m.l},${sy(f, c)}H${sx(f, n)}V${sy(f, 0)}`} fill="none" stroke="var(--ink-2)" strokeDasharray="5 4" />
        <circle cx={sx(f, n)} cy={sy(f, c)} r={8} fill="var(--c4)" stroke="var(--surface)" strokeWidth={2} />
        <text x={sx(f, n) + (n > 800 ? -12 : 12)} y={sy(f, c) - 12} textAnchor={n > 800 ? 'end' : 'start'} style={{ fill: 'var(--ink)', fontWeight: 700, fontSize: 14 }}>
          n = {n}
        </text>
      </Svg>
      <div className="fig-controls">
        <Slider label="Marge voulue C (heures)" value={c} min={2.5} max={15} step={0.5} onChange={setC} display={`± ${fmt(c)} h`} />
        <div className="row">
          {[10, 5, 2.5].map((v) => (
            <button key={v} type="button" className="btn btn-ghost btn-sm" onClick={() => setC(v)}>
              ± {fmt(v)} h
            </button>
          ))}
        </div>
      </div>
      <p className="fig-say">
        <Inline md={`$n \\ge \\left(\\dfrac{1,96 \\times 40}{${fmt(c)}}\\right)^2 = ${fmt(raw, 2).replace(/\s/g, '\\,')}$, donc **${n} batteries**.`} />
      </p>
    </>
  )
}

/* ------------------------------------------------------------------ choix de la formule */
type Node = { q: string; a: [string, Node | Leaf][] }
type Leaf = { law: string; tex: string; note: string }
const leaf = (law: string, tex: string, note: string): Leaf => ({ law, tex, note })
const tree: Node = {
  q: 'Combien de populations ?',
  a: [
    [
      'Une seule',
      {
        q: 'Quel paramètre ?',
        a: [
          [
            'Moyenne $\\mu$',
            {
              q: 'L’écart-type $\\sigma$ est-il connu ?',
              a: [
                ['Oui', leaf('$\\mathcal N(0 ; 1)$', '\\bar x \\pm z_{1-\\alpha/2}\\,\\dfrac\\sigma{\\sqrt n}', 'Population normale ou $n \\ge 30$.')],
                ['Non', leaf('Student $t(n-1)$', '\\bar x \\pm t_{n-1;\\,1-\\alpha/2}\\,\\dfrac{s^*}{\\sqrt n}', 'Corrige d’abord la variance si elle est biaisée. Si $n \\ge 30$, $t \\approx z$.')],
              ],
            },
          ],
          ['Proportion $p$', leaf('$\\mathcal N(0 ; 1)$', 'F \\pm z_{1-\\alpha/2}\\sqrt{\\dfrac{F(1-F)}n}', 'Conditions : $n \\ge 30$, $nF \\ge 5$, $n(1-F) \\ge 5$.')],
          ['Variance $\\sigma^2$', leaf('$\\chi^2(n-1)$', '\\left[\\dfrac{(n-1)s^{*2}}{\\chi^2_{n-1;\\,1-\\alpha/2}}\\ ;\\ \\dfrac{(n-1)s^{*2}}{\\chi^2_{n-1;\\,\\alpha/2}}\\right]', 'Population normale. Le grand quantile va sous la borne inférieure.')],
        ],
      },
    ],
    [
      'Deux',
      {
        q: 'Que compares-tu ?',
        a: [
          [
            'Deux moyennes',
            {
              q: 'Les écarts-types sont-ils connus ?',
              a: [
                ['Oui', leaf('$\\mathcal N(0 ; 1)$', '(\\bar x_1-\\bar x_2) \\pm z_{1-\\alpha/2}\\sqrt{\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}}', 'Regarde si 0 est dans l’intervalle.')],
                ['Non, mais égaux', leaf('Student $t(n_1+n_2-2)$', '(\\bar x_1-\\bar x_2) \\pm t\\;s_p\\sqrt{\\dfrac1{n_1}+\\dfrac1{n_2}}', 'Calcule d’abord la variance groupée $s_p^2$.')],
              ],
            },
          ],
          ['Deux proportions', leaf('$\\mathcal N(0 ; 1)$', '(F_1-F_2) \\pm z_{1-\\alpha/2}\\sqrt{\\dfrac{F_1(1-F_1)}{n_1}+\\dfrac{F_2(1-F_2)}{n_2}}', '$n_1, n_2 \\ge 30$. Regarde si 0 est dans l’intervalle.')],
          ['Deux variances', leaf('Fisher', '\\left[\\dfrac{s_1^{*2}}{s_2^{*2}} \\cdot \\dfrac1{F_{n_1-1,\\,n_2-1}}\\ ;\\ \\dfrac{s_1^{*2}}{s_2^{*2}} \\cdot F_{n_2-1,\\,n_1-1}\\right]', 'Populations normales. Quantiles d’ordre $1-\\alpha/2$. Regarde si 1 est dans l’intervalle.')],
        ],
      },
    ],
  ],
}

function Choisir() {
  const [path, setPath] = useState<number[]>([])
  const rows: ReactNode[] = []
  let node: Node | Leaf = tree
  for (let d = 0; 'q' in node; d++) {
    const cur: Node = node
    rows.push(
      <div key={d} className="fig-ask">
        <span>
          <Inline md={cur.q} />
        </span>
        <div className="row" role="group" aria-label={cur.q}>
          {cur.a.map(([label], i) => (
            <button key={i} type="button" className="fig-pick" aria-pressed={path[d] === i} onClick={() => setPath([...path.slice(0, d), i])}>
              <Inline md={label} />
            </button>
          ))}
        </div>
      </div>,
    )
    if (path[d] === undefined) break
    node = cur.a[path[d]][1]
  }
  return (
    <div>
      {rows}
      <div className="fig-result" aria-live="polite">
        {'law' in node ? (
          <>
            <p>
              <Inline md={`Loi à utiliser : ${node.law}`} />
            </p>
            <div className="fig-formula">
              <Inline md={`$$${node.tex}$$`} />
            </div>
            <p className="small muted">
              <Inline md={node.note} />
            </p>
          </>
        ) : (
          <p className="muted">La formule apparaît ici.</p>
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ deux erreurs */
function Erreurs() {
  const [n, setN] = useState(25)
  const [alpha, setAlpha] = useState(0.05)
  const [d, setD] = useState(4)
  const se = 10 / Math.sqrt(n)
  const crit = normal.inv(1 - alpha) * se
  const beta = normal.cdf((crit - d) / se)
  const f = frame(-7, 14, 0, normal.pdf(0, 0, se) * 1.12, 640, 270, { t: 26, r: 14, b: 34, l: 14 })
  const h0 = (x: number) => normal.pdf(x, 0, se)
  const h1 = (x: number) => normal.pdf(x, d, se)
  return (
    <>
      <Svg f={f} label={`alpha ${fmt(alpha * 100)} %, beta ${fmt(beta * 100)} %, puissance ${fmt((1 - beta) * 100)} %`}>
        <Axes f={f} yTicks={[]} xLabel="moyenne observée (écart à µ₀)" />
        <path d={areaPath(f, h1, f.x0, crit)} fill="var(--saffron)" opacity={0.5} />
        <path d={areaPath(f, h0, crit, f.x1)} fill="var(--coral)" opacity={0.65} />
        <path d={curvePath(f, h0)} fill="none" stroke="var(--ink-2)" strokeWidth={2} />
        <path d={curvePath(f, h1)} fill="none" stroke="var(--teal)" strokeWidth={2} />
        <line x1={sx(f, crit)} x2={sx(f, crit)} y1={f.m.t - 8} y2={sy(f, 0)} stroke="var(--coral)" strokeWidth={2} strokeDasharray="5 4" />
        <text x={sx(f, crit) + 6} y={f.m.t - 10} style={{ fill: 'var(--coral)', fontWeight: 700 }}>
          on rejette à partir d’ici
        </text>
      </Svg>
      <div className="fig-legend">
        <span style={{ color: 'var(--ink-2)' }}>si H₀ est vraie</span>
        <span style={{ color: 'var(--teal)' }}>si H₀ est fausse</span>
      </div>
      <dl className="fig-three">
        <div>
          <dt>α, rejeter à tort</dt>
          <dd style={{ color: 'var(--coral)' }}>{fmt(alpha * 100)} %</dd>
        </div>
        <div>
          <dt>β, ne pas rejeter à tort</dt>
          <dd style={{ color: 'var(--supp)' }}>{fmt(beta * 100, 1)} %</dd>
        </div>
        <div>
          <dt>Puissance 1 − β</dt>
          <dd style={{ color: 'var(--teal)' }}>{fmt((1 - beta) * 100, 1)} %</dd>
        </div>
      </dl>
      <div className="fig-controls">
        <Slider label="Taille n" value={n} min={5} max={100} step={1} onChange={setN} display={String(n)} />
        <Slider label="Seuil α" value={alpha} min={0.01} max={0.2} step={0.01} onChange={setAlpha} display={`${fmt(alpha * 100)} %`} />
        <Slider label="Vrai écart à µ₀" value={d} min={1} max={7} step={0.5} onChange={setD} />
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ khi-deux */
const khiPresets = {
  ia: { label: 'Genre et IA', rows: ['Hommes', 'Femmes'], cols: ['utilise l’IA', 'n’utilise pas'], o: [[60, 40], [45, 55]] },
  outil: { label: 'Filière et outil', rows: ['Filière IA', 'Filière Gestion'], cols: ['R', 'Python', 'Excel'], o: [[30, 45, 25], [20, 25, 55]] },
}
function Khi2() {
  const [key, setKey] = useState<keyof typeof khiPresets>('ia')
  const [o, setO] = useState(khiPresets.ia.o)
  const p = khiPresets[key]
  const ok = o.every((r) => r.some((v) => v > 0)) && p.cols.every((_, j) => o.some((r) => r[j] > 0))
  const r = ok ? chiSquareIndependence(o, 0.05) : null
  const small = r?.expected.some((row) => row.some((e) => e < 5))
  return (
    <>
      <Seg
        label="Exemple"
        value={key}
        options={Object.entries(khiPresets).map(([id, v]) => ({ id: id as keyof typeof khiPresets, label: v.label }))}
        onChange={(k) => {
          setKey(k)
          setO(khiPresets[k].o)
        }}
      />
      <div className="bk-table">
        <table className="fig-khi">
          <thead>
            <tr>
              <th />
              {p.cols.map((c) => (
                <th key={c}>{c}</th>
              ))}
              <th>total</th>
            </tr>
          </thead>
          <tbody>
            {o.map((row, i) => (
              <tr key={i}>
                <th>{p.rows[i]}</th>
                {row.map((v, j) => {
                  const e = r?.expected[i][j] ?? 0
                  const part = e ? (v - e) ** 2 / e : 0
                  return (
                    <td key={j} style={{ background: `color-mix(in srgb, var(--coral) ${Math.min(60, part * 12)}%, transparent)` }}>
                      <input
                        type="number"
                        min={0}
                        max={999}
                        value={v}
                        aria-label={`Effectif observé, ${p.rows[i]}, ${p.cols[j]}`}
                        onChange={(ev) => setO(o.map((x, a) => x.map((y, b) => (a === i && b === j ? clamp(Math.round(Number(ev.target.value)) || 0, 0, 999) : y))))}
                      />
                      <small>attendu {fmt(e, 1)}</small>
                    </td>
                  )
                })}
                <td>{row.reduce((a, b) => a + b, 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="fig-say" aria-live="polite">
        {r ? (
          <>
            <Inline md={`$\\chi^2 = ${fmt(r.statistic, 2)}$, $\\nu = ${r.df}$, valeur critique $${fmt(r.critical[0], 3)}$ : **${r.reject ? 'on rejette l’indépendance' : 'on ne rejette pas l’indépendance'}** au seuil 5 %.`} />
            {small && ' Attention : un effectif attendu est inférieur à 5, le test n’est pas valide.'}
          </>
        ) : (
          'Chaque ligne et chaque colonne doit contenir au moins une observation.'
        )}
      </p>
    </>
  )
}

const registry: Record<string, () => ReactNode> = {
  batteries: () => <Batteries />,
  sondage: () => <Sondage />,
  balance: () => <Balance />,
  flechettes: () => <Flechettes />,
  cramer: () => <Cramer />,
  marge: () => <Marge />,
  choisir: () => <Choisir />,
  erreurs: () => <Erreurs />,
  khi2: () => <Khi2 />,
}
export const figureIds = Object.keys(registry)

export function Figure({ id }: { id: string }) {
  return <div className="viz">{registry[id]?.()}</div>
}
