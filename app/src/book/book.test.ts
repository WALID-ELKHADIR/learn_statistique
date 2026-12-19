import katex from 'katex'
import { describe, expect, it } from 'vitest'
import { chiSquare, chi2, normal, poisson, student, t, z, binomial, F } from '../engine/stats/distributions'
import { groupedCumulative, groupedMean, groupedMedian, groupedMode, groupedQuantile, groupedVariance, quartilesCourse, variancePop, varianceCorrected, mean, median, modes, weightedMean, weightedVariance } from '../engine/stats/descriptive'
import { ciDiffMeansPooled, ciMeanKnownSigma, ciMeanUnknownSigma, ciProportion, ciVariance } from '../engine/stats/intervals'
import { chiSquareIndependence, zTestMean, zTestProportion } from '../engine/stats/hypothesis'
import { chapters, definitions, examById, exams, formulas, sections } from './index'
import { figureIds } from '../components/book/figures'
import { search } from './search'
import { cellText, tableById } from './tables'
import { frTex } from './tex'

const allText = () => [
  ...sections.flatMap((s) =>
    s.blocks.flatMap((b) => {
      if (b.t === 'md') return [[s.id, b.md]]
      if (b.t === 'box') return [[s.id, b.md]]
      if (b.t === 'quiz') return b.questions.flatMap((q) => [q.text, q.answer, ...(q.choices ?? []).map((c) => c.text), ...(q.fields ?? []).map((f) => f.label)].map((x) => [q.id, x]))
      return [[s.id, b.caption]]
    }),
  ),
  ...exams.flatMap((e) => e.exercises.flatMap((x) => [[e.id, x.statement], ...x.questions.flatMap((q) => [q.text, q.answer, ...(q.fields ?? []).map((f) => f.label)].map((y) => [q.id, y]))])),
  ...definitions.flatMap((d) => [[d.id, d.term], [d.id, d.md]]),
  ...formulas.flatMap((g) => g.items.flatMap((i) => [[g.title, i.name], [g.title, i.tex]])),
]

/** toutes les questions : quiz du cours et examens */
const questions = [
  ...sections.flatMap((s) => s.blocks.flatMap((b) => (b.t === 'quiz' ? b.questions : []))),
  ...exams.flatMap((e) => e.exercises.flatMap((x) => x.questions)),
]
/** valeurs attendues d'une question, dans l'ordre */
const vals = (qid: string) => questions.find((q) => q.id === qid)!.fields!.map((f) => ({ v: f.value, tol: f.tol }))
const checked = new Set<string>()
const check = (qid: string, computed: number[]) => {
  checked.add(qid)
  const expected = vals(qid)
  expect(computed.length).toBe(expected.length)
  computed.forEach((c, i) => expect(Math.abs(c - expected[i].v), `${qid} champ ${i + 1} : ${c} / ${expected[i].v}`).toBeLessThanOrEqual(expected[i].tol + 1e-9))
}

describe('structure du cours', () => {
  it('suit le plan du résumé', () => {
    expect(chapters.map((c) => c.sections.length)).toEqual([3, 6, 7, 9, 9, 11])
    for (const c of chapters) c.sections.forEach((s, i) => expect(s.num).toBe(`${c.n}.${i + 1}`))
  })
  it('chaque chapitre a son mini-examen et l’examen blanc est sur 20', () => {
    for (const c of chapters.slice(1)) expect(examById(c.examId!)?.chapter).toBe(c.n)
    expect(examById('blanc')!.total).toBe(20)
    expect(examById('blanc')!.exercises.map((e) => e.questions.reduce((a, q) => a + q.points!, 0))).toEqual([3, 6, 5, 3, 3])
  })
  it('toutes les formules KaTeX sont valides', () => {
    for (const [where, text] of allText()) {
      const rest = text.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (_m, d, i) => {
        expect(() => katex.renderToString(frTex(d ?? i), { throwOnError: true, strict: 'ignore' }), `${where} : ${d ?? i}`).not.toThrow()
        return ''
      })
      expect(rest.includes('$'), `${where} : $ non fermé dans « ${rest.slice(0, 80)} »`).toBe(false)
    }
  })
  it('chaque question a un identifiant unique, et chaque QCM une seule bonne réponse', () => {
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length)
    for (const q of questions) {
      if (q.choices) expect(q.choices.filter((c) => c.correct).length, q.id).toBe(1)
      expect(q.answer, q.id).not.toBe('')
    }
  })
  it('les définitions sont extraites et uniques', () => {
    expect(definitions.length).toBeGreaterThan(50)
    expect(new Set(definitions.map((d) => d.id)).size).toBe(definitions.length)
  })
})

describe('outils', () => {
  it('toutes les figures citées existent', () => {
    const used = sections.flatMap((s) => s.blocks.flatMap((b) => (b.t === 'fig' ? [b.id] : [])))
    for (const id of used) expect(figureIds).toContain(id)
    expect(new Set(used)).toEqual(new Set(figureIds))
  })
  it('les tables donnent les valeurs du cours', () => {
    const at = (id: string, row: string, col: string) => {
      const t = tableById(id)
      return cellText(t, t.rows.findIndex((r) => r.label === row), t.cols.findIndex((c) => c.label === col))
    }
    expect(at('normale', '1,9', '0,06')).toBe('0,9750')
    expect(at('normale', '1,5', '0,00')).toBe('0,9332')
    expect(at('student', '9', '0,975')).toBe('2,262')
    expect(at('student', '∞', '0,975')).toBe('1,960')
    expect(at('khi2', '9', '0,025')).toBe('2,700')
    expect(at('khi2', '19', '0,95')).toBe('30,144')
    expect(at('fisher', '10', '5')).toBe('3,33')
  })
  it('la recherche ignore les accents et trouve les définitions', () => {
    expect(search('cramer').map((h) => h.title)).toContain('Borne de Cramér-Rao')
    expect(search('puissance')[0].title).toBe('Puissance d’un test'.replace('’', "'"))
    expect(search('zzzz')).toEqual([])
  })
})

describe('corrigés recalculés par le moteur statistique', () => {
  it('mini-examen 1', () => {
    const x = [3, 7, 2, 9, 5, 4, 8, 6, 5]
    const q = quartilesCourse(x)
    check('mini-1-1-2', [mean(x), variancePop(x)])
    check('mini-1-1-3', [q.Q2, q.Q1, q.Q3, q.Q3 - q.Q1])
    const c = [
      { a: 0, b: 10, n: 8 },
      { a: 10, b: 20, n: 14 },
      { a: 20, b: 30, n: 10 },
      { a: 30, b: 50, n: 8 },
    ]
    const v = groupedVariance(c)
    check('mini-1-2-2', [groupedMean(c), v, Math.sqrt(v), (100 * Math.sqrt(v)) / groupedMean(c)])
    check('mini-1-2-1', [(8 * 10) / 20])
    const num = (r: unknown) => (typeof r === 'number' ? r : (r as { value: number }).value)
    check('mini-1-2-3', [num(groupedMedian(c)), num(groupedQuantile(c, 0.25)), num(groupedQuantile(c, 0.75)), num(groupedMode(c))])
  })
  it('mini-examen 2', () => {
    const [x, p] = [[0, 1, 2, 3], [0.1, 0.3, 0.4, 0.2]]
    check('mini-2-1-1', [p[0] + p[1], p[2] + p[3]])
    check('mini-2-1-2', [weightedMean(x, p), weightedVariance(x, p)])
    check('mini-2-1-3', [5 - 2 * weightedMean(x, p), 4 * weightedVariance(x, p)])
    check('mini-2-2-1', [binomial.pmf(0, 10, 0.2), binomial.cdf(1, 10, 0.2), 2, 1.6])
    check('mini-2-2-2', [poisson.pmf(0, 1.5), 1 - poisson.cdf(1, 1.5)])
    check('mini-2-3-1', [1 - normal.cdf(1), normal.cdf(1) - normal.cdf(-1)])
    check('mini-2-3-2', [12 + 3 * z(0.95)])
    check('mini-2-4-1', [t(12, 0.975), chi2(12, 0.025), chi2(12, 0.975)])
  })
  it('mini-examen 4', () => {
    const x = [12.1, 11.8, 12.4, 12.0, 11.6, 12.3, 12.2, 11.9, 12.5]
    const s2 = varianceCorrected(x)
    check('mini-4-1-1', [mean(x), variancePop(x), Math.sqrt(s2)])
    const m = ciMeanUnknownSigma({ xbar: mean(x), sStar: Math.sqrt(s2), n: 9, level: 0.95 })
    check('mini-4-1-2', [m.lower!, m.upper!])
    const v = ciVariance({ sStar2: s2, n: 9, level: 0.95 })
    check('mini-4-1-3', [v.lower!, v.upper!])
    const p = ciProportion({ k: 210, n: 600, level: 0.95 })
    check('mini-4-2-1', [0.35, p.lower!, p.upper!])
    check('mini-4-2-2', [Math.ceil((1.96 ** 2 * 0.25) / 0.03 ** 2)])
    check('mini-4-3-1', [(14 * 64 + 11 * 49) / 25])
    const d = ciDiffMeansPooled({ x1: 78, x2: 72, s1Star2: 64, s2Star2: 49, n1: 15, n2: 12, level: 0.95 })
    check('mini-4-3-2', [d.lower!, d.upper!])
  })
  it('mini-examen 5', () => {
    check('mini-5-1-1', [(19.2 - 20) / (2.4 / 6)])
    const zz = 0.03 / Math.sqrt((0.05 * 0.95) / 300)
    check('mini-5-2-1', [zz, 1 - normal.cdf(zz)])
    const k = chiSquareIndependence([[30, 45, 25], [20, 25, 55]], 0.05)
    check('mini-5-3-1', [k.statistic, 2])
  })
  it('examen blanc', () => {
    const [k, w] = [[1, 2, 3, 4], [1, 2, 3, 4]]
    check('blanc-1-1', [1 / 10])
    check('blanc-1-2', [weightedMean(k, w), weightedVariance(k, w)])
    check('blanc-1-3', [2 * weightedMean(k, w) - 1, 4 * weightedVariance(k, w)])
    check('blanc-1-4', [weightedMean(k, w), weightedVariance(k, w) / 25])
    check('blanc-2-6', [mean([9.2, 10.5, 11.1, 9.8, 10.4].map((x) => (x - 10) ** 2))])
    const s = Math.sqrt(24)
    const m = ciMeanUnknownSigma({ xbar: 248.6, sStar: s, n: 25, level: 0.95 })
    check('blanc-3-1', [s])
    check('blanc-3-2', [m.lower!, m.upper!])
    const v = ciVariance({ sStar2: 24, n: 25, level: 0.95 })
    check('blanc-3-3', [v.lower!, v.upper!, Math.sqrt(v.lower!), Math.sqrt(v.upper!)])
    check('blanc-3-4', [Math.ceil((1.96 * 4.9) ** 2)])
    check('blanc-4-1', [(248.6 - 250) / (s / 5)])
    check('blanc-5-1', [chiSquareIndependence([[48, 12], [36, 24]], 0.05).statistic, 1])
  })
  it('quiz des chapitres 0 et 1', () => {
    check('0-2-2', [40 / Math.sqrt(64)])
    check('0-3-2', [(5 / 4) * 8])
    const api = [4, 7, 4, 3, 2].map((n, i) => ({ a: 100 + 50 * i, b: 150 + 50 * i, n }))
    const F2 = groupedCumulative(api)[1].Fplus
    check('1-2-2', [1 - F2])
    check('1-2-3', [F2 + (4 + 3 + 2) / 20])
    check('1-3-2', [(10 * 10) / 20])
    const x = [2, 2, 3, 8, 10]
    check('1-4-1', [mean(x), median(x), modes(x)[0]])
    const v = variancePop([4, 6, 8])
    check('1-5-1', [v, Math.sqrt(v), (100 * Math.sqrt(v)) / 6])
  })
  it('quiz du chapitre 2', () => {
    const primitive = (x: number) => x ** 2 / 4
    check('2-1-1', [primitive(2) - primitive(0)])
    check('2-1-2', [primitive(1) - primitive(0)])
    check('2-2-1', [mean([2, 4]), mean([4, 16]), variancePop([2, 4])])
    check('2-2-2', [3 * mean([2, 4]) - 2, 9 * variancePop([2, 4])])
    check('2-2-3', [0.49 / 2])
    check('2-3-4', [binomial.pmf(1, 4, 0.1), 4 * 0.1, 4 * 0.1 * 0.9])
    check('2-3-5', [poisson.pmf(0, 2), 1 - poisson.pmf(0, 2)])
    check('2-4-1', [5, 10 ** 2 / 12, 3 / 10])
    check('2-4-2', [1 / 0.5, Math.exp(-0.5 * 2)])
    check('2-5-1', [normal.cdf((58 - 50) / 4), normal.cdf(1) - normal.cdf(-1)])
    check('2-5-2', [50 + 4 * z(0.95)])
    check('2-6-1', [t(20, 0.975), chi2(4, 0.95)])
  })
  it('quiz des chapitres 3 et 4', () => {
    check('3-2-1', [12 ** 2 / 36, 12 / Math.sqrt(36)])
    check('3-2-2', [(10 / 9) * 9])
    check('3-3-2', [3 + 1 ** 2])
    check('3-3-3', [5 / 2])
    check('3-5-1', [mean([1, 0, 1, 1, 0])])
    check('3-5-2', [1 / 4])
    check('3-7-2', [1 / 2])
    check('4-1-3', [z(0.95)])
    const m = ciMeanKnownSigma({ xbar: 40, sigma: 5, n: 25, level: 0.95 })
    check('4-2-1', [m.lower, m.upper])
    check('4-3-2', [Math.sqrt((9 / 8) * 8)])
    const p = ciProportion({ k: 50, n: 200, level: 0.95 })
    check('4-4-1', [p.lower, p.upper])
    check('4-6-1', [Math.ceil((1.96 * 10) ** 2)])
  })
  it('quiz du chapitre 5', () => {
    check('5-3-1', [z(0.995), z(0.95), t(9, 0.975)])
    check('5-5-1', [zTestMean({ xbar: 52, mu0: 50, sigma: 8, n: 64, alpha: 0.05, side: 'two' }).statistic])
    check('5-6-1', [zTestProportion({ phat: 0.58, p0: 0.5, n: 100, alpha: 0.05, side: 'two' }).statistic])
    check('5-7-1', [(10 * 18) / 9])
    check('5-10-1', [(3 - 1) * (4 - 1)])
    check('5-10-2', [(80 * 50) / 200])
  })
  it('aucune réponse chiffrée n’échappe au contrôle', () => {
    expect(questions.filter((q) => q.fields && !checked.has(q.id)).map((q) => q.id)).toEqual([])
  })
  it('exemples du cours', () => {
    const near = (a: number, b: number, d = 3) => expect(a).toBeCloseTo(b, d)
    near(2 * (1 - student.cdf(2, 24)), 0.057)
    near(2 * (1 - normal.cdf(2)), 0.0455)
    near(chi2(19, 0.95), 30.144)
    near(chi2(5, 0.95), 11.07, 2)
    near(F(5, 10, 0.95), 3.326)
    near(chiSquareIndependence([[60, 40], [45, 55]], 0.05).statistic, 4.511)
    expect(chiSquare.cdf((9 * 4.41) / 1.53 ** 2, 9)).toBeCloseTo(0.95, 2)
  })
})
