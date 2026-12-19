/** Primitives de tracé SVG partagées par toutes les visualisations (pas de dépendance graphique lourde). */
import { useId, type ReactNode } from 'react'

export interface Frame {
  w: number
  h: number
  m: { t: number; r: number; b: number; l: number }
  x0: number
  x1: number
  y0: number
  y1: number
}

export const frame = (x0: number, x1: number, y0: number, y1: number, w = 640, h = 300, m = { t: 14, r: 16, b: 34, l: 44 }): Frame => ({ w, h, m, x0, x1, y0, y1 })
export const sx = (f: Frame, x: number) => f.m.l + ((x - f.x0) / (f.x1 - f.x0)) * (f.w - f.m.l - f.m.r)
export const sy = (f: Frame, y: number) => f.h - f.m.b - ((y - f.y0) / (f.y1 - f.y0)) * (f.h - f.m.t - f.m.b)

/** graduations « propres » */
export function ticks(a: number, b: number, n = 6): number[] {
  const span = b - a
  if (!(span > 0)) return [a]
  const step0 = span / n
  const mag = 10 ** Math.floor(Math.log10(step0))
  const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => span / s <= n) ?? 10 * mag
  const out: number[] = []
  for (let v = Math.ceil(a / step) * step; v <= b + 1e-9; v += step) out.push(Number(v.toFixed(10)))
  return out
}

export const fmt = (x: number, d = 2) => Number(x.toFixed(d)).toLocaleString('fr-FR', { maximumFractionDigits: d })

/** on coupe les courbes qui partent à l'infini un peu au-dessus du cadre (valable aussi quand l'axe est négatif) */
const cap = (f: Frame) => f.y1 + (f.y1 - f.y0) / 2

export function curvePath(f: Frame, fn: (x: number) => number, a = f.x0, b = f.x1, n = 240): string {
  let d = ''
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n
    const y = Math.min(fn(x), cap(f))
    if (!Number.isFinite(y)) continue
    d += `${d ? 'L' : 'M'}${sx(f, x).toFixed(1)},${sy(f, y).toFixed(1)}`
  }
  return d
}

/** aire sous la courbe entre a et b */
export function areaPath(f: Frame, fn: (x: number) => number, a: number, b: number, n = 120): string {
  const lo = Math.max(a, f.x0)
  const hi = Math.min(b, f.x1)
  if (hi <= lo) return ''
  let d = `M${sx(f, lo).toFixed(1)},${sy(f, 0).toFixed(1)}`
  for (let i = 0; i <= n; i++) {
    const x = lo + ((hi - lo) * i) / n
    const y = Math.min(fn(x), cap(f))
    if (Number.isFinite(y)) d += `L${sx(f, x).toFixed(1)},${sy(f, y).toFixed(1)}`
  }
  return d + `L${sx(f, hi).toFixed(1)},${sy(f, 0).toFixed(1)}Z`
}

export function Axes({ f, xTicks, yTicks, xLabel, yLabel, xFmt = (v) => fmt(v), yFmt = (v) => fmt(v, 3), grid = true }: { f: Frame; xTicks?: number[]; yTicks?: number[]; xLabel?: string; yLabel?: string; xFmt?: (v: number) => string; yFmt?: (v: number) => string; grid?: boolean }) {
  const xt = xTicks ?? ticks(f.x0, f.x1)
  const yt = yTicks ?? ticks(f.y0, f.y1, 4)
  return (
    <g>
      {grid && yt.map((v) => <line key={`gy${v}`} className="gridline" x1={f.m.l} x2={f.w - f.m.r} y1={sy(f, v)} y2={sy(f, v)} />)}
      <line className="axis" x1={f.m.l} x2={f.w - f.m.r} y1={sy(f, f.y0)} y2={sy(f, f.y0)} />
      <line className="axis" x1={f.m.l} x2={f.m.l} y1={f.m.t} y2={f.h - f.m.b} />
      {xt.map((v) => (
        <text key={`x${v}`} x={sx(f, v)} y={f.h - f.m.b + 16} textAnchor="middle">
          {xFmt(v)}
        </text>
      ))}
      {yt.map((v) => (
        <text key={`y${v}`} x={f.m.l - 6} y={sy(f, v) + 4} textAnchor="end">
          {yFmt(v)}
        </text>
      ))}
      {xLabel && (
        <text x={f.w - f.m.r} y={f.h - 2} textAnchor="end">
          {xLabel}
        </text>
      )}
      {yLabel && (
        <text x={4} y={f.m.t - 2}>
          {yLabel}
        </text>
      )}
    </g>
  )
}

export function Svg({ f, children, label }: { f: Frame; children: ReactNode; label: string }) {
  const id = useId()
  return (
    <svg viewBox={`0 0 ${f.w} ${f.h}`} role="img" aria-labelledby={id}>
      <title id={id}>{label}</title>
      {children}
    </svg>
  )
}

export function Slider({ label, value, min, max, step, onChange, display }: { label: ReactNode; value: number; min: number; max: number; step: number; onChange: (v: number) => void; display?: string }) {
  const id = useId()
  return (
    <div className="range-field">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{display ?? fmt(value, 3)}</output>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  )
}

export function Seg<T extends string>({ value, options, onChange, label }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export const palette = ['var(--t1)', 'var(--t4)', 'var(--t3)', 'var(--t2)', 'var(--t5)', 'var(--t6)', 'var(--saffron)', 'var(--muted)']
