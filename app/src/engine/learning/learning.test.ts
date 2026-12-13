import { describe, expect, it } from 'vitest'
import { chapters } from '../../content/curriculum'
import { generatorById } from '../../content/exercises'
import { gradeChoice, gradeComplete, gradeNumeric, parseNumber } from './grading'
import { assessmentLockReason, chapterStatus, isChapterCompleted, lessonLockReason, lessonStatus, nextAction } from './progress'
import { DAY, dueCards, newCard, reviewCard } from './srs'
import { emptyLearningState, type Attempt, type LearningState } from './types'
import { activeErrors, conceptStats } from './weakness'
import { levelInfo } from './xp'
import { dailyStreak, dailyGenerators } from './daily'
import { achievements, newlyEarned } from './achievements'

const passLesson = (s: LearningState, id: string, score = 0.85) => {
  s.lessons[id] = { startedAt: 1, step: 10, validations: [{ ts: 1, score }], bestValidation: score, completedAt: 1 }
}
const passChapter = (s: LearningState, chId: string, score = 0.85) => {
  const ch = chapters.find((c) => c.id === chId)!
  ch.lessonIds.forEach((l) => passLesson(s, l, score))
  s.assessments[chId] = [{ ts: 1, score, correct: 8, total: 10, passed: score >= 0.8, perConcept: {} }]
}

describe('progression stricte', () => {
  it('au départ, seule la première leçon de A1 est disponible', () => {
    const s = emptyLearningState()
    expect(lessonStatus(s, 'a1-vocabulaire')).toBe('available')
    expect(lessonStatus(s, 'a1-variables')).toBe('locked')
    expect(chapterStatus(s, 'A2')).toBe('locked') // A2 exige A1 terminé
    expect(chapterStatus(s, 'B1')).toBe('locked')
    expect(chapterStatus(s, 'C1')).toBe('locked')
  })
  it('79 % ne valide pas une leçon, 80 % oui', () => {
    const s = emptyLearningState()
    passLesson(s, 'a1-vocabulaire', 0.79)
    expect(lessonStatus(s, 'a1-vocabulaire')).toBe('in-progress')
    expect(lessonLockReason(s, 'a1-variables')).not.toBeNull()
    passLesson(s, 'a1-vocabulaire', 0.8)
    expect(lessonStatus(s, 'a1-vocabulaire')).toBe('completed')
    expect(lessonStatus(s, 'a1-variables')).toBe('available')
  })
  it('l’évaluation de chapitre exige toutes les leçons validées', () => {
    const s = emptyLearningState()
    passLesson(s, 'a1-vocabulaire')
    expect(assessmentLockReason(s, 'A1')).toMatch(/1 restante/)
    passLesson(s, 'a1-variables')
    expect(assessmentLockReason(s, 'A1')).toBeNull()
    expect(isChapterCompleted(s, 'A1')).toBe(false)
  })
  it('B1 se déverrouille seulement quand toute l’étape A est terminée', () => {
    const s = emptyLearningState()
    for (const id of ['A1', 'A2', 'A3', 'A4']) passChapter(s, id)
    expect(chapterStatus(s, 'B1')).toBe('locked')
    passChapter(s, 'A5')
    expect(chapterStatus(s, 'B1')).toBe('available')
  })
  it('maîtrise : ≥ 90 % partout', () => {
    const s = emptyLearningState()
    passChapter(s, 'A1', 0.85)
    expect(chapterStatus(s, 'A1')).toBe('completed')
    passChapter(s, 'A1', 0.95)
    expect(chapterStatus(s, 'A1')).toBe('mastered')
    expect(lessonStatus(s, 'a1-vocabulaire')).toBe('mastered')
  })
  it('mode examen : tout est accessible mais les statuts restent honnêtes', () => {
    const s = { ...emptyLearningState(), openAccess: true }
    expect(lessonStatus(s, 'c3-variance')).toBe('available')
    expect(isChapterCompleted(s, 'C3')).toBe(false)
  })
  it('prochaine action', () => {
    const s = emptyLearningState()
    expect(nextAction(s)).toEqual({ kind: 'lesson', lessonId: 'a1-vocabulaire', chapterId: 'A1', resume: false })
    passLesson(s, 'a1-vocabulaire')
    passLesson(s, 'a1-variables')
    expect(nextAction(s)).toEqual({ kind: 'assessment', chapterId: 'A1' })
  })
})

describe('correction', () => {
  it('lit les nombres français', () => {
    expect(parseNumber('3,14')).toBe(3.14)
    expect(parseNumber('1 288')).toBe(1288)
    expect(parseNumber('62 %')).toBe(0.62)
    expect(parseNumber('3/8')).toBe(0.375)
    expect(parseNumber('−2')).toBe(-2)
    expect(parseNumber('abc')).toBeNull()
  })
  it('vérifie la bonne réponse avant les pièges', () => {
    const ex = generatorById['g.variance'].make(42)
    expect(gradeNumeric(ex, String(ex.answer!.value)).correct).toBe(true)
    for (const t of ex.answer!.traps ?? []) {
      const g = gradeNumeric(ex, String(t.value))
      expect(g.correct).toBe(false)
      expect(g.errorTags).toContain(t.errorTag)
    }
  })
  it('choix et formules à compléter', () => {
    const ex = generatorById['g.vocab'].make(3)
    const good = ex.options!.filter((o) => o.correct).map((o) => o.id)
    expect(gradeChoice(ex, good).correct).toBe(true)
    const bad = ex.options!.find((o) => !o.correct)!.id
    expect(gradeChoice(ex, [bad]).correct).toBe(false)
    const cf = generatorById['g.var-formula'].make(1)
    const right = Object.fromEntries(cf.blanks!.map((b) => [b.id, b.answer]))
    expect(gradeComplete(cf, right).correct).toBe(true)
    expect(gradeComplete(cf, { ...right, a: 'n-1' }).correct).toBe(false)
  })
})

describe('révision espacée', () => {
  it('avance d’une boîte si juste, retourne en boîte 1 si faux', () => {
    const now = 1_000 * DAY
    let c = newCard('variance', now)
    expect(dueCards({ v: c }, now)).toHaveLength(0)
    c = reviewCard(c, true, now + DAY)
    expect(c.box).toBe(2)
    expect(c.due).toBe(now + DAY + 3 * DAY)
    c = reviewCard(c, false, now + 5 * DAY)
    expect(c.box).toBe(1)
    expect(dueCards({ v: c }, now + 5 * DAY)).toHaveLength(1)
  })
})

describe('faiblesses', () => {
  const mk = (i: number, correct: boolean, concept: string, tag?: string): Attempt => ({ id: String(i), ts: i, exerciseId: 'x', concepts: [concept], correct, errorTags: tag ? [tag] : [], context: 'practice', difficulty: 1, timeMs: 1000 })
  it('concept faible si précision < 60 % sur ≥ 3 essais', () => {
    const at = [mk(1, false, 'variance', 'variance-n-vs-n1'), mk(2, false, 'variance', 'variance-n-vs-n1'), mk(3, true, 'variance'), mk(4, true, 'moyenne'), mk(5, true, 'moyenne'), mk(6, true, 'moyenne'), mk(7, true, 'moyenne')]
    const st = conceptStats(at)
    expect(st.find((s) => s.conceptId === 'variance')!.level).toBe('weak')
    expect(st.find((s) => s.conceptId === 'moyenne')!.level).toBe('strong')
    expect(activeErrors(at).map((e) => e.tag)).toEqual(['variance-n-vs-n1'])
  })
  it('une erreur corrigée par 3 réussites cesse d’être active', () => {
    const at = [mk(1, false, 'variance', 'variance-n-vs-n1'), mk(2, false, 'variance', 'variance-n-vs-n1'), mk(3, true, 'variance'), mk(4, true, 'variance'), mk(5, true, 'variance')]
    expect(activeErrors(at)).toHaveLength(0)
  })
})

describe('gamification', () => {
  it('niveaux', () => {
    expect(levelInfo(0).level).toBe(1)
    expect(levelInfo(100).level).toBe(2)
    expect(levelInfo(399).level).toBe(2)
    expect(levelInfo(400).level).toBe(3)
  })
  it('série quotidienne', () => {
    expect(dailyStreak(['2026-12-11', '2026-12-12', '2026-12-13'], '2026-12-13')).toBe(3)
    expect(dailyStreak(['2026-12-11', '2026-12-12'], '2026-12-13')).toBe(2)
    expect(dailyStreak(['2026-12-10'], '2026-12-13')).toBe(0)
  })
  it('défi quotidien reproductible et non vide', () => {
    const s = emptyLearningState()
    const a = dailyGenerators(s, '2026-12-13')
    expect(a.length).toBeGreaterThan(0)
    expect(dailyGenerators(s, '2026-12-13')).toEqual(a)
    a.forEach((g) => expect(generatorById[g]).toBeDefined())
  })
  it('succès', () => {
    const s = emptyLearningState()
    expect(newlyEarned(s, '2026-12-13')).toHaveLength(0)
    passLesson(s, 'a1-vocabulaire')
    expect(newlyEarned(s, '2026-12-13').map((a) => a.id)).toContain('statistics-beginner')
    expect(achievements.length).toBeGreaterThanOrEqual(8)
  })
})
