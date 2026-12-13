/** Défi quotidien : 5 questions tirées (de façon reproductible pour la journée) parmi les concepts faibles et les leçons déjà vues. */
import { lessons } from '../../content/lessons'
import { hashString, createRng, shuffle } from '../stats/random'
import { isLessonCompleted, lessonLockReason } from './progress'
import type { LearningState } from './types'
import { weakConcepts } from './weakness'
import { conceptById } from '../../content/concepts'
import { lessonById } from '../../content/lessons'

export const dayKey = (ts: number) => {
  const d = new Date(ts)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const prevDay = (key: string) => {
  const [y, m, d] = key.split('-').map(Number)
  return dayKey(new Date(y, m - 1, d - 1, 12).getTime())
}

/** Nombre de jours consécutifs réussis, en comptant aujourd'hui s'il est fait (sinon à partir d'hier). */
export function dailyStreak(done: string[], today: string): number {
  const set = new Set(done)
  let k = set.has(today) ? today : prevDay(today)
  let n = 0
  while (set.has(k)) {
    n++
    k = prevDay(k)
  }
  return n
}

export const DAILY_COUNT = 5

/** Générateurs du défi : priorité aux concepts faibles, puis révision des leçons validées, sinon leçon en cours. */
export function dailyGenerators(s: LearningState, today: string): string[] {
  const rng = createRng(hashString(`daily:${today}`))
  const weakGen = weakConcepts(s.attempts)
    .map((w) => lessonById(conceptById[w.conceptId]?.lessonId ?? ''))
    .flatMap((l) => l?.practice.slice(0, 2) ?? [])
  const reviewGen = lessons.filter((l) => isLessonCompleted(s, l.id)).flatMap((l) => l.practice)
  let pool = [...new Set([...weakGen, ...shuffle(rng, reviewGen)])]
  if (pool.length < DAILY_COUNT) {
    const current = lessons.find((l) => !isLessonCompleted(s, l.id) && !lessonLockReason(s, l.id))
    if (current) pool = [...new Set([...pool, ...current.practice])]
  }
  return pool.slice(0, Math.max(DAILY_COUNT, 3))
}
