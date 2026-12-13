/**
 * Statistique descriptive — implémentation fidèle aux définitions du cours
 * « Statistique descriptive » (Pr. A. Qaffou, Bachelor IIASD 2026-2027).
 *
 * Conventions du cours :
 *  - variance descriptive V(x) = (1/n) Σ (xi − x̄)²  (variance « simple », dénominateur n)
 *  - médiane discrète : n = 2k → (x(k) + x(k+1))/2 ; n impair → x((n+1)/2)
 *  - quartiles discrets : règle n = 4p + r (diapo 51)
 *  - cas continu : interpolation linéaire dans la classe (médiane, quartiles), formule du mode
 */

export interface FreqRow {
  value: number | string
  n: number
}

export interface CumulativeRow<T = number | string> {
  value: T
  n: number
  f: number
  Nplus: number
  Nminus: number
  Fplus: number
  Fminus: number
}

export interface ClassRow {
  /** borne inférieure (incluse) */
  a: number
  /** borne supérieure (exclue) */
  b: number
  n: number
}

const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0)

export function sorted(xs: number[]): number[] {
  return [...xs].sort((a, b) => a - b)
}

/** Distribution statistique : regroupe une série par valeurs (ordre croissant pour les nombres). */
export function frequencyTable<T extends number | string>(series: T[], order?: T[]): FreqRow[] {
  const counts = new Map<T, number>()
  for (const x of series) counts.set(x, (counts.get(x) ?? 0) + 1)
  let keys = [...counts.keys()]
  if (order) keys = order.filter((k) => counts.has(k))
  else if (keys.every((k) => typeof k === 'number')) keys.sort((a, b) => (a as number) - (b as number))
  return keys.map((k) => ({ value: k, n: counts.get(k)! }))
}

/** Tableau complet : ni, fi, Ni+, Ni−, Fi+, Fi− (diapos 20-23). */
export function cumulativeTable(rows: FreqRow[]): CumulativeRow[] {
  const n = sum(rows.map((r) => r.n))
  let acc = 0
  return rows.map((r) => {
    const Nminus = n - acc
    acc += r.n
    return {
      value: r.value,
      n: r.n,
      f: r.n / n,
      Nplus: acc,
      Nminus,
      Fplus: acc / n,
      Fminus: Nminus / n,
    }
  })
}

// ---------------------------------------------------------------- moyenne

export function mean(xs: number[]): number {
  if (xs.length === 0) throw new Error('Série vide')
  return sum(xs) / xs.length
}

/** Moyenne pondérée x̄ = (1/n) Σ ni xi */
export function weightedMean(values: number[], counts: number[]): number {
  const n = sum(counts)
  return sum(values.map((x, i) => x * counts[i])) / n
}

export const classCenter = (c: ClassRow) => (c.a + c.b) / 2

/** Moyenne d'une distribution groupée en classes : x̄ = (1/n) Σ ni ci */
export function groupedMean(classes: ClassRow[]): number {
  return weightedMean(classes.map(classCenter), classes.map((c) => c.n))
}

// ---------------------------------------------------------------- médiane & quartiles (discret)

/** Médiane selon le cours (diapos 45-47). */
export function median(xs: number[]): number {
  const s = sorted(xs)
  const n = s.length
  if (n === 0) throw new Error('Série vide')
  if (n % 2 === 0) {
    const k = n / 2
    return (s[k - 1] + s[k]) / 2
  }
  return s[(n + 1) / 2 - 1]
}

/**
 * Quartiles selon la règle du cours (diapo 51) : n = 4p + r.
 * x(i) désigne la i-ème valeur de la série ordonnée (rang commençant à 1).
 */
export function quartilesCourse(xs: number[]): { Q1: number; Q2: number; Q3: number; p: number; r: number } {
  const s = sorted(xs)
  const n = s.length
  if (n < 4) throw new Error('Il faut au moins 4 observations')
  const x = (i: number) => s[i - 1]
  const p = Math.floor(n / 4)
  const r = n % 4
  switch (r) {
    case 0:
      return { Q1: (x(p) + x(p + 1)) / 2, Q2: (x(2 * p) + x(2 * p + 1)) / 2, Q3: (x(3 * p) + x(3 * p + 1)) / 2, p, r }
    case 1:
      return { Q1: (x(p) + x(p + 1)) / 2, Q2: x(2 * p + 1), Q3: (x(3 * p + 1) + x(3 * p + 2)) / 2, p, r }
    case 2:
      return { Q1: x(p + 1), Q2: (x(2 * p + 1) + x(2 * p + 2)) / 2, Q3: x(3 * p + 2), p, r }
    default:
      return { Q1: x(p + 1), Q2: x(2 * p + 2), Q3: x(3 * p + 3), p, r }
  }
}

/** Mode(s) d'une série : valeur(s) de plus grand effectif. */
export function modes<T extends number | string>(series: T[]): T[] {
  const t = frequencyTable(series)
  const max = Math.max(...t.map((r) => r.n))
  return t.filter((r) => r.n === max).map((r) => r.value as T)
}

// ---------------------------------------------------------------- cas continu (classes)

export interface GroupedCumul extends ClassRow {
  f: number
  Fplus: number
  /** F(a) : fréquence cumulée à la borne inférieure */
  Fa: number
}

export function groupedCumulative(classes: ClassRow[]): GroupedCumul[] {
  const n = sum(classes.map((c) => c.n))
  let acc = 0
  return classes.map((c) => {
    const Fa = acc / n
    acc += c.n
    return { ...c, f: c.n / n, Fplus: acc / n, Fa }
  })
}

/**
 * Quantile d'ordre p par interpolation linéaire (diapo 55) :
 * Qp = xi + ai · (p − F(xi)) / (F(xi+1) − F(xi))
 */
export function groupedQuantile(classes: ClassRow[], p: number) {
  const rows = groupedCumulative(classes)
  const eps = 1e-12
  const row = rows.find((r) => r.Fplus >= p - eps && r.n > 0)!
  const ai = row.b - row.a
  const value = row.a + (ai * (p - row.Fa)) / (row.Fplus - row.Fa)
  return { value, cls: row, ai, Fxi: row.Fa, Fxi1: row.Fplus }
}

export const groupedMedian = (classes: ClassRow[]) => groupedQuantile(classes, 0.5)

/**
 * Mode d'une distribution groupée (diapo 40) :
 * Mo = xi + ai · (ni − ni−1) / ((ni − ni−1) + (ni − ni+1))
 */
export function groupedMode(classes: ClassRow[]) {
  let idx = 0
  classes.forEach((c, i) => {
    if (c.n > classes[idx].n) idx = i
  })
  const c = classes[idx]
  const prev = idx > 0 ? classes[idx - 1].n : 0
  const next = idx < classes.length - 1 ? classes[idx + 1].n : 0
  const ai = c.b - c.a
  const d1 = c.n - prev
  const d2 = c.n - next
  const value = c.a + (ai * d1) / (d1 + d2)
  return { value, cls: c, ai, ni: c.n, niPrev: prev, niNext: next }
}

// ---------------------------------------------------------------- dispersion

export function range(xs: number[]): number {
  return Math.max(...xs) - Math.min(...xs)
}

/** Variance descriptive (cours) : V(x) = (1/n) Σ (xi − x̄)² */
export function variancePop(xs: number[]): number {
  const m = mean(xs)
  return sum(xs.map((x) => (x - m) ** 2)) / xs.length
}

/** Variance corrigée (estimateur sans biais) : S*² = (1/(n−1)) Σ (xi − x̄)² */
export function varianceCorrected(xs: number[]): number {
  if (xs.length < 2) throw new Error('n ≥ 2 requis')
  const m = mean(xs)
  return sum(xs.map((x) => (x - m) ** 2)) / (xs.length - 1)
}

export const stdPop = (xs: number[]) => Math.sqrt(variancePop(xs))
export const stdCorrected = (xs: number[]) => Math.sqrt(varianceCorrected(xs))

export function weightedVariance(values: number[], counts: number[]): number {
  const m = weightedMean(values, counts)
  return sum(values.map((x, i) => counts[i] * (x - m) ** 2)) / sum(counts)
}

export function groupedVariance(classes: ClassRow[]): number {
  return weightedVariance(classes.map(classCenter), classes.map((c) => c.n))
}

/** Coefficient de variation (en %) : CV = σ / x̄ × 100 */
export function coefficientOfVariation(xs: number[]): number {
  return (stdPop(xs) / mean(xs)) * 100
}

/** Écart absolu moyen simple : (1/n) Σ |xi − x̄| */
export function meanAbsoluteDeviation(xs: number[]): number {
  const m = mean(xs)
  return sum(xs.map((x) => Math.abs(x - m))) / xs.length
}

export function interquartileRange(xs: number[]): number {
  const q = quartilesCourse(xs)
  return q.Q3 - q.Q1
}

/** Angle du diagramme circulaire : αi = fi × 360 */
export const pieAngle = (f: number) => f * 360

/** Hauteur corrigée d'histogramme pour amplitudes inégales : nic = ni × a0 / ai */
export const correctedHeight = (ni: number, a0: number, ai: number) => (ni * a0) / ai
