/** Détection des faiblesses : précision par concept et erreurs répétées. Le temps passé n'intervient jamais. */
import { conceptById } from '../../content/concepts'
import { describeErrorTag, errorTagLabel } from '../../content/errorTags'
import type { Attempt } from './types'

export interface ConceptStat {
  conceptId: string
  attempts: number
  correct: number
  accuracy: number
  /** précision sur les 6 dernières tentatives (tendance) */
  recentAccuracy: number
  lastTs: number
  level: 'weak' | 'fragile' | 'strong' | 'unknown'
}

export interface ErrorStat {
  tag: string
  label: string
  count: number
  lastTs: number
  concepts: string[]
  lessonId?: string
  generators: string[]
}

const WINDOW = 40 // tentatives récentes prises en compte par concept

export function conceptStats(attempts: Attempt[]): ConceptStat[] {
  const by = new Map<string, Attempt[]>()
  for (const a of attempts) for (const c of a.concepts) {
    if (!conceptById[c]) continue
    const arr = by.get(c) ?? []
    arr.push(a)
    by.set(c, arr)
  }
  const out: ConceptStat[] = []
  for (const [conceptId, list] of by) {
    const recentList = list.slice(-WINDOW)
    const correct = recentList.filter((a) => a.correct).length
    const accuracy = correct / recentList.length
    const last6 = list.slice(-6)
    const recentAccuracy = last6.filter((a) => a.correct).length / last6.length
    let level: ConceptStat['level'] = 'unknown'
    if (recentList.length >= 3 && accuracy < 0.6) level = 'weak'
    else if (recentList.length >= 4 && accuracy >= 0.8 && recentAccuracy >= 0.67) level = 'strong'
    else if (recentList.length >= 3) level = 'fragile'
    out.push({ conceptId, attempts: list.length, correct: list.filter((a) => a.correct).length, accuracy, recentAccuracy, lastTs: list[list.length - 1].ts, level })
  }
  return out.sort((a, b) => a.accuracy - b.accuracy)
}

export function errorStats(attempts: Attempt[], sinceTs = 0): ErrorStat[] {
  const by = new Map<string, ErrorStat>()
  for (const a of attempts) {
    if (a.correct || a.ts < sinceTs) continue
    for (const tag of a.errorTags) {
      const info = describeErrorTag(tag)
      const st = by.get(tag) ?? { tag, label: errorTagLabel(tag), count: 0, lastTs: 0, concepts: [], lessonId: info?.lessonId ?? a.lessonId, generators: info?.generators ?? (a.generatorId ? [a.generatorId] : []) }
      st.count++
      st.lastTs = Math.max(st.lastTs, a.ts)
      for (const c of a.concepts) if (!st.concepts.includes(c)) st.concepts.push(c)
      if (a.generatorId && !st.generators.includes(a.generatorId) && st.generators.length < 4) st.generators.push(a.generatorId)
      by.set(tag, st)
    }
  }
  return [...by.values()].sort((a, b) => b.count - a.count || b.lastTs - a.lastTs)
}

/** Une erreur est « active » si elle s'est répétée (≥ 2) et n'a pas été suivie d'une série de bonnes réponses sur ses concepts. */
export function activeErrors(attempts: Attempt[]): ErrorStat[] {
  return errorStats(attempts).filter((e) => {
    if (e.count < 2) return false
    const after = attempts.filter((a) => a.ts > e.lastTs && a.concepts.some((c) => e.concepts.includes(c)))
    return !(after.length >= 3 && after.slice(-3).every((a) => a.correct))
  })
}

export const weakConcepts = (attempts: Attempt[]) => conceptStats(attempts).filter((s) => s.level === 'weak')
