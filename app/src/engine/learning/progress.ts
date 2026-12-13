/** Règles de progression et de maîtrise (strictes, calculées uniquement à partir des données persistées). */
import { chapters, chapterById, stages } from '../../content/curriculum'
import { lessonById } from '../../content/lessons'
import type { Chapter, StageId } from '../../content/types'
import { MASTER, PASS, type LearningState, type Status } from './types'

export const bestAssessment = (s: LearningState, chapterId: string) =>
  Math.max(0, ...(s.assessments[chapterId] ?? []).map((a) => a.score))

export const isLessonCompleted = (s: LearningState, lessonId: string) => (s.lessons[lessonId]?.bestValidation ?? 0) >= PASS

/** Chapitre « terminé » : toutes ses leçons validées et évaluation ≥ 80 %. */
export function isChapterCompleted(s: LearningState, chapterId: string): boolean {
  const ch = chapterById[chapterId]
  return ch.lessonIds.every((l) => isLessonCompleted(s, l)) && bestAssessment(s, chapterId) >= PASS
}

/** Raisons du verrouillage d'un chapitre (vide = déverrouillé). */
export function chapterLockReasons(s: LearningState, ch: Chapter): string[] {
  return ch.prerequisites.filter((p) => !isChapterCompleted(s, p)).map((p) => `Terminer le chapitre ${p} — ${chapterById[p].title}`)
}

export const isChapterUnlocked = (s: LearningState, ch: Chapter) => s.openAccess || chapterLockReasons(s, ch).length === 0

export function chapterStatus(s: LearningState, chapterId: string): Status {
  const ch = chapterById[chapterId]
  if (!isChapterUnlocked(s, ch)) return 'locked'
  const best = bestAssessment(s, chapterId)
  const allLessonsDone = ch.lessonIds.every((l) => isLessonCompleted(s, l))
  if (allLessonsDone && best >= MASTER && ch.lessonIds.every((l) => (s.lessons[l]?.bestValidation ?? 0) >= MASTER)) return 'mastered'
  if (allLessonsDone && best >= PASS) return 'completed'
  const started = ch.lessonIds.some((l) => s.lessons[l]) || (s.assessments[chapterId]?.length ?? 0) > 0
  return started ? 'in-progress' : 'available'
}

/** Leçon disponible si son chapitre est déverrouillé et la leçon précédente du chapitre validée. */
export function lessonLockReason(s: LearningState, lessonId: string): string | null {
  const lesson = lessonById(lessonId)
  if (!lesson) return 'Leçon inconnue'
  const ch = chapterById[lesson.chapterId]
  if (!isChapterUnlocked(s, ch)) return chapterLockReasons(s, ch)[0] ?? 'Chapitre verrouillé'
  if (s.openAccess) return null
  const i = ch.lessonIds.indexOf(lessonId)
  if (i > 0 && !isLessonCompleted(s, ch.lessonIds[i - 1])) return `Valider d’abord la leçon « ${lessonById(ch.lessonIds[i - 1])!.title} » (≥ 80 %)`
  return null
}

export function lessonStatus(s: LearningState, lessonId: string): Status {
  if (lessonLockReason(s, lessonId)) return 'locked'
  const p = s.lessons[lessonId]
  if (!p) return 'available'
  if (p.bestValidation >= PASS) {
    const ch = lessonById(lessonId)!.chapterId
    return p.bestValidation >= MASTER && bestAssessment(s, ch) >= PASS ? 'mastered' : 'completed'
  }
  return 'in-progress'
}

export function assessmentLockReason(s: LearningState, chapterId: string): string | null {
  const ch = chapterById[chapterId]
  if (!isChapterUnlocked(s, ch)) return 'Chapitre verrouillé'
  const missing = ch.lessonIds.filter((l) => !isLessonCompleted(s, l))
  if (missing.length && !s.openAccess) return `Valider toutes les leçons du chapitre (${missing.length} restante${missing.length > 1 ? 's' : ''})`
  return null
}

const statusWeight: Record<Status, number> = { locked: 0, available: 0, 'in-progress': 0.4, completed: 0.85, mastered: 1 }

/** Avancement d'une étape : moyenne pondérée des statuts des leçons + évaluations. */
export function stageProgress(s: LearningState, stage: StageId): number {
  const chs = chapters.filter((c) => c.stage === stage)
  let sum = 0
  let n = 0
  for (const c of chs) {
    for (const l of c.lessonIds) {
      sum += statusWeight[lessonStatus(s, l)]
      n++
    }
    sum += bestAssessment(s, c.id) >= PASS ? 1 : 0
    n++
  }
  return n ? sum / n : 0
}

export const overallProgress = (s: LearningState) => stages.reduce((a, st) => a + stageProgress(s, st.id), 0) / stages.length

export type NextAction =
  | { kind: 'lesson'; lessonId: string; chapterId: string; resume: boolean }
  | { kind: 'assessment'; chapterId: string }
  | { kind: 'done' }

/** Prochaine action recommandée : première leçon non validée accessible, sinon évaluation de chapitre. */
export function nextAction(s: LearningState): NextAction {
  for (const ch of chapters) {
    if (!isChapterUnlocked(s, ch)) continue
    if (isChapterCompleted(s, ch.id)) continue
    for (const l of ch.lessonIds) {
      if (!isLessonCompleted(s, l) && !lessonLockReason(s, l)) return { kind: 'lesson', lessonId: l, chapterId: ch.id, resume: !!s.lessons[l] }
    }
    if (!assessmentLockReason(s, ch.id)) return { kind: 'assessment', chapterId: ch.id }
  }
  return { kind: 'done' }
}

export const statusLabel: Record<Status, string> = {
  locked: 'Verrouillé',
  available: 'Disponible',
  'in-progress': 'En cours',
  completed: 'Terminé',
  mastered: 'Maîtrisé',
}
