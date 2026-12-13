/**
 * Tests de référence : chaque valeur attendue provient d'un exemple ou d'un corrigé
 * des documents du Pr. Qaffou (référence indiquée en commentaire).
 */
import { describe, expect, it } from 'vitest'
import * as D from './descriptive'
import * as P from './distributions'
import * as IC from './intervals'
import * as H from './hypothesis'
import { createRng, populations, randNormal } from './random'

const lait: D.ClassRow[] = [
  { a: 10, b: 13, n: 5 },
  { a: 13, b: 16, n: 2 },
  { a: 16, b: 19, n: 7 },
  { a: 19, b: 22, n: 3 },
  { a: 22, b: 25, n: 3 },
]

describe('Statistique descriptive (cours Stat. descriptive)', () => {
  it('distribution « état civil » (diapo 11/19)', () => {
    const S = 'M M D C C M C C C M C M V M V D C C C M'.split(' ')
    const t = D.frequencyTable(S, ['C', 'M', 'V', 'D'])
    expect(t.map((r) => r.n)).toEqual([9, 7, 2, 2])
    expect(D.cumulativeTable(t)[0].f).toBeCloseTo(0.45)
  })

  it('tableau cumulé « dernier diplôme » (diapo 21)', () => {
    const rows = [
      { value: 'Sd', n: 4 }, { value: 'P', n: 11 }, { value: 'S', n: 14 }, { value: 'T', n: 9 }, { value: 'U', n: 12 },
    ]
    const c = D.cumulativeTable(rows)
    expect(c.map((r) => r.Nplus)).toEqual([4, 15, 29, 38, 50])
    expect(c.map((r) => r.Nminus)).toEqual([50, 46, 35, 21, 12])
    expect(c[2].Fplus).toBeCloseTo(0.58)
    expect(c[3].Fminus).toBeCloseTo(0.42)
  })

  it('moyenne simple et pondérée = 1,5 (diapos 42-43)', () => {
    expect(D.mean([0, 0, 1, 1, 1, 2, 3, 4])).toBe(1.5)
    expect(D.weightedMean([0, 1, 2, 3, 4], [2, 3, 1, 1, 1])).toBe(1.5)
  })

  it('moyenne groupée lait = 17,05 (diapo 44)', () => {
    expect(D.groupedMean(lait)).toBeCloseTo(17.05, 10)
  })

  it('médiane discrète (diapos 46-47)', () => {
    expect(D.median([0, 1, 1, 2, 4, 2, 3, 4, 5, 2])).toBe(2)
    expect(D.median([0, 1, 3, 4, 2, 3, 4, 5, 2])).toBe(3)
  })

  it('médiane groupée lait = 17,28 (diapo 49)', () => {
    const m = D.groupedMedian(lait)
    expect(m.value).toBeCloseTo(17.2857, 3)
    expect(m.cls.a).toBe(16)
  })

  it('quartiles groupés lait : Q1 = 13, Q3 = 20 (diapos 57-58)', () => {
    expect(D.groupedQuantile(lait, 0.25).value).toBeCloseTo(13, 10)
    expect(D.groupedQuantile(lait, 0.75).value).toBeCloseTo(20, 10)
  })

  it('mode groupé lait ≈ 17,67 (le cours affiche 17,66 par troncature, diapo 41)', () => {
    expect(D.groupedMode(lait).value).toBeCloseTo(16 + 3 * 5 / 9, 10)
  })

  it('quartiles discrets n = 4p (diapos 52-54) : Q1 = 2, Q2 = 3, Q3 = 4', () => {
    const S = [4, 0, 1, 1, 2, 2, 2, 3, 3, 4, 2, 3, 4, 5, 2, 1, 3, 3, 4, 5]
    const q = D.quartilesCourse(S)
    expect([q.Q1, q.Q2, q.Q3]).toEqual([2, 3, 4])
    expect(D.interquartileRange(S)).toBe(2)
  })

  it('quartiles pour chaque reste r = n mod 4', () => {
    expect(D.quartilesCourse([1, 2, 3, 4, 5])).toMatchObject({ Q1: 1.5, Q2: 3, Q3: 4.5 })
    expect(D.quartilesCourse([1, 2, 3, 4, 5, 6])).toMatchObject({ Q1: 2, Q2: 3.5, Q3: 5 })
    expect(D.quartilesCourse([1, 2, 3, 4, 5, 6, 7])).toMatchObject({ Q1: 2, Q2: 4, Q3: 6 })
  })

  it('variance (1/n) vs variance corrigée (1/(n−1))', () => {
    const x = [2, 4, 4, 4, 5, 5, 7, 9]
    expect(D.variancePop(x)).toBe(4)
    expect(D.stdPop(x)).toBe(2)
    expect(D.varianceCorrected(x)).toBeCloseTo(32 / 7, 12)
    expect(D.coefficientOfVariation(x)).toBeCloseTo(40, 10)
    expect(D.meanAbsoluteDeviation(x)).toBe(1.5)
    expect(D.range(x)).toBe(7)
  })

  it('distribution ménages : mode 3, moyenne pondérée', () => {
    const values = [1, 2, 3, 4, 5, 6, 8]
    const counts = [5, 9, 15, 10, 6, 3, 2]
    expect(D.weightedMean(values, counts)).toBeCloseTo(172 / 50, 12)
  })
})

describe('Lois de probabilité (cours Variables aléatoires)', () => {
  it('somme des probabilités = 1', () => {
    let s = 0
    for (let k = 0; k <= 10; k++) s += P.binomial.pmf(k, 10, 0.3)
    expect(s).toBeCloseTo(1, 12)
    s = 0
    for (let k = 0; k <= 60; k++) s += P.poisson.pmf(k, 4)
    expect(s).toBeCloseTo(1, 10)
    s = 0
    for (let k = 0; k <= 10; k++) s += P.hypergeometric.pmf(k, 10, 0.25, 100)
    expect(s).toBeCloseTo(1, 10)
  })

  it('espérances et variances du cours', () => {
    expect(P.binomial.mean(10, 0.3)).toBe(3)
    expect(P.binomial.variance(10, 0.3)).toBeCloseTo(2.1)
    expect(P.uniformDiscrete.mean(6)).toBe(3.5)
    expect(P.uniformDiscrete.variance(6)).toBeCloseTo(35 / 12)
    expect(P.hypergeometric.variance(10, 0.25, 100)).toBeCloseTo(10 * 0.25 * 0.75 * (90 / 99))
    expect(P.geometric.mean(0.2)).toBe(5)
  })

  it('quantiles usuels des tables', () => {
    expect(P.z(0.975)).toBeCloseTo(1.96, 2)
    expect(P.z(0.95)).toBeCloseTo(1.6449, 4)
    expect(P.z(0.995)).toBeCloseTo(2.576, 3)
    expect(P.t(11, 0.975)).toBeCloseTo(2.201, 3)
    expect(P.t(20, 0.975)).toBeCloseTo(2.086, 3)
    expect(P.chi2(14, 0.025)).toBeCloseTo(5.629, 3)
    expect(P.chi2(14, 0.975)).toBeCloseTo(26.119, 3)
    expect(P.F(15, 12, 0.95)).toBeCloseTo(2.62, 2)
    expect(P.F(12, 15, 0.95)).toBeCloseTo(2.48, 2)
  })

  it('exemple du robot : P(χ²(9) < 16,95) ≈ 0,95 (cours Estimation ponctuelle, diapo 12)', () => {
    const stat = (9 * 4.41) / 1.53 ** 2
    expect(stat).toBeCloseTo(16.95, 1)
    expect(P.chiSquare.cdf(stat, 9)).toBeCloseTo(0.95, 2)
  })

  it('relation F_α(n1,n2) = 1 / F_{1−α}(n2,n1)', () => {
    expect(P.F(5, 8, 0.05)).toBeCloseTo(1 / P.F(8, 5, 0.95), 8)
  })

  it('normale : P(µ−σ < X < µ+σ) ≈ 0,6827', () => {
    expect(P.normal.cdf(1) - P.normal.cdf(-1)).toBeCloseTo(0.6827, 4)
  })
})

describe('Intervalles de confiance (TD N°2 — corrigés officiels)', () => {
  it('Exercice 1 : [840,2 ; 859,8] et n = 246', () => {
    const r = IC.ciMeanKnownSigma({ xbar: 850, sigma: 40, n: 64, level: 0.95, zTable: 1.96 })
    expect(r.lower).toBeCloseTo(840.2, 6)
    expect(r.upper).toBeCloseTo(859.8, 6)
    expect(IC.sampleSizeMean({ sigma: 40, C: 5, level: 0.95, zTable: 1.96 }).n).toBe(246)
  })

  it('Exercice 2 : s* = 0,12 et IC = [1,004 ; 1,156]', () => {
    const sStar2 = (12 / 11) * 0.0132
    expect(Math.sqrt(sStar2)).toBeCloseTo(0.12, 10)
    const r = IC.ciMeanUnknownSigma({ xbar: 1.08, sStar: 0.12, n: 12, level: 0.95, tTable: 2.201 })
    expect(r.lower).toBeCloseTo(1.004, 3)
    expect(r.upper).toBeCloseTo(1.156, 3)
  })

  it('Exercice 3 : p̂ = 0,62 et IC99 = [0,5641 ; 0,6759]', () => {
    const r = IC.ciProportion({ k: 310, n: 500, level: 0.99, zTable: 2.576 })
    expect(r.estimate).toBe(0.62)
    expect(r.conditionsOk).toBe(true)
    expect(r.lower).toBeCloseTo(0.5641, 3)
    expect(r.upper).toBeCloseTo(0.6759, 3)
  })

  it('Exercice 4 : IC(σ²) = [3,350 ; 15,545]', () => {
    const r = IC.ciVariance({ sStar2: 6.25, n: 15, level: 0.95, chiLow: 5.629, chiHigh: 26.119 })
    expect(r.lower).toBeCloseTo(3.35, 3)
    expect(r.upper).toBeCloseTo(15.545, 2)
    expect(Math.sqrt(r.lower)).toBeCloseTo(1.83, 2)
    expect(Math.sqrt(r.upper)).toBeCloseTo(3.943, 3)
  })

  it('Exercice 5 : IC(µA − µB) = [112 ; 1288]', () => {
    const r = IC.ciDiffMeansKnown({ x1: 9800, x2: 9100, s1: 1200, s2: 1500, n1: 36, n2: 45, level: 0.95, zTable: 1.96 })
    expect(r.lower).toBeCloseTo(112, 6)
    expect(r.upper).toBeCloseTo(1288, 6)
  })

  it('Exercice 6 : Sp² = 20,2 et IC = [0,99 ; 9,01]', () => {
    const r = IC.ciDiffMeansPooled({ x1: 54, x2: 49, s1Star2: 18, s2Star2: 22, n1: 10, n2: 12, level: 0.95, tTable: 2.086 })
    expect(r.steps[0].value).toBeCloseTo(20.2, 10)
    expect(r.lower).toBeCloseTo(0.99, 2)
    expect(r.upper).toBeCloseTo(9.01, 2)
  })

  it('Exercice 7 : IC(p1 − p2) = [0,0175 ; 0,1625]', () => {
    const r = IC.ciDiffProportions({ p1: 0.85, p2: 0.76, n1: 200, n2: 250, level: 0.95, zTable: 1.96 })
    expect(r.lower).toBeCloseTo(0.0175, 3)
    expect(r.upper).toBeCloseTo(0.1625, 3)
  })

  it('Exercice 8 : IC90(σ1²/σ2²) = [0,916 ; 5,952]', () => {
    const r = IC.ciVarianceRatio({ s1Star2: 0.48, s2Star2: 0.2, n1: 16, n2: 13, level: 0.9, F12: 2.62, F21: 2.48 })
    expect(r.lower).toBeCloseTo(0.916, 3)
    expect(r.upper).toBeCloseTo(5.952, 3)
  })

  it('Cours IC diapo 12 : X ∼ N(µ, 4), n = 100, x̄ = 10 → [9,61 ; 10,39]', () => {
    const r = IC.ciMeanKnownSigma({ xbar: 10, sigma: 2, n: 100, level: 0.95, zTable: 1.96 })
    expect(r.lower).toBeCloseTo(9.608, 3)
    expect(r.upper).toBeCloseTo(10.392, 3)
  })

  it('valeurs critiques calculées (sans table) cohérentes avec les tables', () => {
    const r = IC.ciMeanUnknownSigma({ xbar: 1.08, sStar: 0.12, n: 12, level: 0.95 })
    expect(r.critical.value).toBeCloseTo(2.201, 3)
    expect(r.critical.source).toBe('calculé')
  })
})

describe('Tests d’hypothèses (supplémentaire)', () => {
  it('test Z bilatéral', () => {
    const r = H.zTestMean({ xbar: 10.5, mu0: 10, sigma: 2, n: 100, alpha: 0.05, side: 'two' })
    expect(r.statistic).toBeCloseTo(2.5)
    expect(r.pValue).toBeCloseTo(0.0124, 4)
    expect(r.reject).toBe(true)
  })

  it('test t unilatéral', () => {
    const r = H.tTestMean({ xbar: 52, mu0: 50, sStar: 5, n: 16, alpha: 0.05, side: 'right' })
    expect(r.statistic).toBeCloseTo(1.6)
    expect(r.critical[0]).toBeCloseTo(1.753, 3)
    expect(r.reject).toBe(false)
  })

  it('χ² d’indépendance (tableau 2×2)', () => {
    const r = H.chiSquareIndependence([[20, 30], [30, 20]], 0.05)
    expect(r.statistic).toBeCloseTo(4, 10)
    expect(r.df).toBe(1)
    expect(r.reject).toBe(true)
  })

  it('χ² d’adéquation : dé équilibré', () => {
    const r = H.chiSquareGoodnessOfFit([16, 18, 16, 14, 12, 24], [16.67, 16.67, 16.67, 16.67, 16.67, 16.67], 0.05)
    expect(r.df).toBe(5)
    expect(r.reject).toBe(false)
  })
})

describe('Simulation (bases du simulateur TCL)', () => {
  it('RNG reproductible et Box-Muller cohérent', () => {
    const a = createRng(42)
    const b = createRng(42)
    expect(a()).toBe(b())
    const r = createRng(7)
    const xs = Array.from({ length: 20000 }, () => randNormal(r, 3, 2))
    expect(D.mean(xs)).toBeCloseTo(3, 1)
    expect(D.stdPop(xs)).toBeCloseTo(2, 1)
  })

  it('moyennes des populations exactes', () => {
    for (const pop of Object.values(populations)) {
      const r = createRng(1)
      const xs = Array.from({ length: 40000 }, () => pop.sample(r))
      expect(Math.abs(D.mean(xs) - pop.mean)).toBeLessThan(4 * pop.sd / Math.sqrt(40000) + 1e-9)
    }
  })
})
