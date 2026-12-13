/**
 * Tests d'hypothèses — CONTENU SUPPLÉMENTAIRE.
 * Aucun document du professeur fourni à ce jour ne contient de chapitre sur les tests
 * (seule l'introduction du TD N°1 les mentionne). Ce module prépare le chapitre à venir.
 */
import { chiSquare, fisher, normal, student } from './distributions'

export type Side = 'two' | 'left' | 'right'

export interface TestResult {
  name: string
  statistic: number
  statName: string
  df?: number | [number, number]
  pValue: number
  critical: number[]
  reject: boolean
  alpha: number
  side: Side
}

function pFromCdf(stat: number, cdf: (x: number) => number, side: Side, symmetric: boolean) {
  if (side === 'left') return cdf(stat)
  if (side === 'right') return 1 - cdf(stat)
  if (symmetric) return 2 * (1 - cdf(Math.abs(stat)))
  const c = cdf(stat)
  return Math.min(1, 2 * Math.min(c, 1 - c))
}

export function zTestMean(p: { xbar: number; mu0: number; sigma: number; n: number; alpha: number; side: Side }): TestResult {
  const z = (p.xbar - p.mu0) / (p.sigma / Math.sqrt(p.n))
  const cdf = (x: number) => normal.cdf(x)
  const pValue = pFromCdf(z, cdf, p.side, true)
  const critical = p.side === 'two' ? [normal.inv(p.alpha / 2), normal.inv(1 - p.alpha / 2)] : p.side === 'left' ? [normal.inv(p.alpha)] : [normal.inv(1 - p.alpha)]
  return { name: 'Test Z sur une moyenne', statistic: z, statName: 'Z', pValue, critical, reject: pValue < p.alpha, alpha: p.alpha, side: p.side }
}

export function tTestMean(p: { xbar: number; mu0: number; sStar: number; n: number; alpha: number; side: Side }): TestResult {
  const df = p.n - 1
  const t = (p.xbar - p.mu0) / (p.sStar / Math.sqrt(p.n))
  const cdf = (x: number) => student.cdf(x, df)
  const pValue = pFromCdf(t, cdf, p.side, true)
  const critical = p.side === 'two' ? [student.inv(p.alpha / 2, df), student.inv(1 - p.alpha / 2, df)] : p.side === 'left' ? [student.inv(p.alpha, df)] : [student.inv(1 - p.alpha, df)]
  return { name: 'Test t de Student sur une moyenne', statistic: t, statName: 'T', df, pValue, critical, reject: pValue < p.alpha, alpha: p.alpha, side: p.side }
}

export function zTestProportion(p: { phat: number; p0: number; n: number; alpha: number; side: Side }): TestResult {
  const z = (p.phat - p.p0) / Math.sqrt((p.p0 * (1 - p.p0)) / p.n)
  const pValue = pFromCdf(z, (x) => normal.cdf(x), p.side, true)
  const critical = p.side === 'two' ? [normal.inv(p.alpha / 2), normal.inv(1 - p.alpha / 2)] : p.side === 'left' ? [normal.inv(p.alpha)] : [normal.inv(1 - p.alpha)]
  return { name: 'Test sur une proportion', statistic: z, statName: 'Z', pValue, critical, reject: pValue < p.alpha, alpha: p.alpha, side: p.side }
}

export function chiSquareGoodnessOfFit(observed: number[], expected: number[], alpha: number, estimatedParams = 0): TestResult {
  const stat = observed.reduce((s, o, i) => s + (o - expected[i]) ** 2 / expected[i], 0)
  const df = observed.length - 1 - estimatedParams
  const pValue = 1 - chiSquare.cdf(stat, df)
  return { name: "Test du χ² d'adéquation", statistic: stat, statName: 'χ²', df, pValue, critical: [chiSquare.inv(1 - alpha, df)], reject: pValue < alpha, alpha, side: 'right' }
}

export function chiSquareIndependence(table: number[][], alpha: number): TestResult & { expected: number[][] } {
  const rows = table.map((r) => r.reduce((a, b) => a + b, 0))
  const cols = table[0].map((_, j) => table.reduce((s, r) => s + r[j], 0))
  const N = rows.reduce((a, b) => a + b, 0)
  const expected = table.map((r, i) => r.map((_, j) => (rows[i] * cols[j]) / N))
  let stat = 0
  table.forEach((r, i) => r.forEach((o, j) => (stat += (o - expected[i][j]) ** 2 / expected[i][j])))
  const df = (table.length - 1) * (table[0].length - 1)
  const pValue = 1 - chiSquare.cdf(stat, df)
  return { name: "Test du χ² d'indépendance", statistic: stat, statName: 'χ²', df, pValue, critical: [chiSquare.inv(1 - alpha, df)], reject: pValue < alpha, alpha, side: 'right', expected }
}

export function fTestVariances(p: { s1Star2: number; s2Star2: number; n1: number; n2: number; alpha: number }): TestResult {
  const stat = p.s1Star2 / p.s2Star2
  const d1 = p.n1 - 1
  const d2 = p.n2 - 1
  const pValue = pFromCdf(stat, (x) => fisher.cdf(x, d1, d2), 'two', false)
  return {
    name: 'Test F de Fisher (égalité des variances)',
    statistic: stat,
    statName: 'F',
    df: [d1, d2],
    pValue,
    critical: [fisher.inv(p.alpha / 2, d1, d2), fisher.inv(1 - p.alpha / 2, d1, d2)],
    reject: pValue < p.alpha,
    alpha: p.alpha,
    side: 'two',
  }
}
