import katex from 'katex'
import { describe, expect, it } from 'vitest'
import { chiSquare, chi2, normal, poisson, student, t, z, binomial, F } from '../engine/stats/distributions'
import { groupedMean, groupedMedian, groupedMode, groupedQuantile, groupedVariance, quartilesCourse, variancePop, varianceCorrected, mean } from '../engine/stats/descriptive'
import { ciDiffMeansPooled, ciMeanUnknownSigma, ciProportion, ciVariance } from '../engine/stats/intervals'
import { chiSquareIndependence } from '../engine/stats/hypothesis'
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

/** valeurs attendues d'une question d'examen, dans l'ordre */
const vals = (qid: string) =>
  exams
    .flatMap((e) => e.exercises.flatMap((x) => x.questions))
    .find((q) => q.id === qid)!
    .fields!.map((f) => ({ v: f.value, tol: f.tol }))
const check = (qid: string, computed: number[]) => {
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
    const num = (r: unknown) => (typeof r === 'number' ? r : (r as { value: number }).value)
    check('mini-1-2-3', [num(groupedMedian(c)), num(groupedQuantile(c, 0.25)), num(groupedQuantile(c, 0.75)), num(groupedMode(c))])
  })
  it('mini-examen 2', () => {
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
    const d = ciDiffMeansPooled({ x1: 78, x2: 72, s1Star2: 64, s2Star2: 49, n1: 15, n2: 12, level: 0.95 })
    check('mini-4-3-2', [d.lower!, d.upper!])
  })
  it('mini-examen 5', () => {
    const zz = 0.03 / Math.sqrt((0.05 * 0.95) / 300)
    check('mini-5-2-1', [zz, 1 - normal.cdf(zz)])
    const k = chiSquareIndependence([[30, 45, 25], [20, 25, 55]], 0.05)
    check('mini-5-3-1', [k.statistic, 2])
  })
  it('examen blanc', () => {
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
