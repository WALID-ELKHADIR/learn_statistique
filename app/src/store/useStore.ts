/** État global persistant (localStorage). Toute la logique de décision vit dans src/engine/learning. */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { lessonById } from '../content/lessons'
import { chapterById } from '../content/curriculum'
import { professorExerciseById } from '../content/professor'
import { emptyLearningState, MASTER, PASS, type Attempt, type AssessmentRecord, type LearningState } from '../engine/learning/types'
import { newCard, penalize, reviewCard } from '../engine/learning/srs'
import { XP } from '../engine/learning/xp'
import { newlyEarned } from '../engine/learning/achievements'
import { dayKey } from '../engine/learning/daily'
import { chapterStatus } from '../engine/learning/progress'

export type Theme = 'light' | 'dark' | 'system'

export interface Profile {
  name: string
  onboarded: boolean
  /** objectif hebdomadaire en séances */
  weeklyGoal: number
  examDate?: string
  level: 'debutant' | 'moyen' | 'avance'
  showDarija: boolean
}

export interface Toast {
  id: number
  kind: 'xp' | 'achievement' | 'info' | 'level'
  title: string
  body?: string
}

interface Actions {
  setProfile: (p: Partial<Profile>) => void
  setTheme: (t: Theme) => void
  setOpenAccess: (v: boolean) => void
  recordAttempt: (a: Omit<Attempt, 'id' | 'ts'>) => void
  touchLesson: (lessonId: string, step: number) => void
  recordValidation: (lessonId: string, score: number) => void
  recordAssessment: (chapterId: string, rec: Omit<AssessmentRecord, 'ts' | 'passed'>) => void
  reviewConcept: (conceptId: string, correct: boolean) => void
  recordProfessorPart: (exId: string, partId: string, correct: boolean) => void
  finishProfessor: (exId: string, perfect: boolean) => void
  completeDaily: () => void
  addActivity: (minutes: number) => void
  updateBook: (f: (b: BookState) => Partial<BookState>) => void
  dismissToast: (id: number) => void
  resetAll: () => void
  importState: (json: string) => boolean
}

export interface ExamRun {
  timed: boolean
  startedAt: number
  submittedAt?: number
  /** réponses numériques saisies, par question */
  inputs: Record<string, string[]>
  /** points attribués, par question */
  marks: Record<string, number>
  /** corrections ouvertes */
  shown: string[]
}

/** Progression dans le cours de révision */
export interface BookState {
  done: Record<string, number>
  last?: string
  /** première réponse à chaque question de quiz */
  quiz: Record<string, boolean>
  /** définitions : sue ou à revoir */
  known: Record<string, boolean>
  runs: Record<string, ExamRun>
  /** meilleure note sur 20 par examen */
  best: Record<string, number>
  size: 0 | 1 | 2
}

export const emptyBook = (): BookState => ({ done: {}, quiz: {}, known: {}, runs: {}, best: {}, size: 1 })

export interface StoreState extends LearningState {
  book: BookState
  profile: Profile
  theme: Theme
  toasts: Toast[]
}

const defaultProfile: Profile = { name: '', onboarded: false, weeklyGoal: 5, level: 'moyen', showDarija: true }

let toastId = 1
const MAX_ATTEMPTS = 6000

export const useStore = create<StoreState & Actions>()(
  persist(
    (set, get) => {
      /** applique une modification, puis attribue XP et succès éventuels */
      const commit = (patch: Partial<StoreState>, xp: { amount: number; reason: string }[] = [], toasts: Omit<Toast, 'id'>[] = []) => {
        const now = Date.now()
        const before = get()
        const xpEvents = xp.filter((x) => x.amount > 0).map((x) => ({ ts: now, ...x }))
        const next = { ...before, ...patch, xpLog: [...(patch.xpLog ?? before.xpLog), ...xpEvents] }
        const earned = newlyEarned(next, dayKey(now))
        const achievements = { ...next.achievements }
        const t: Omit<Toast, 'id'>[] = [...toasts]
        for (const a of earned) {
          achievements[a.id] = now
          t.push({ kind: 'achievement', title: `Succès débloqué : ${a.title}`, body: a.description })
        }
        const total = xpEvents.reduce((s, e) => s + e.amount, 0)
        if (total > 0 && !t.length) t.push({ kind: 'xp', title: `+${total} XP`, body: xpEvents.map((e) => e.reason).join(' · ') })
        set({ ...patch, xpLog: next.xpLog, achievements, toasts: [...before.toasts, ...t.map((x) => ({ ...x, id: toastId++ }))].slice(-4) })
      }

      return {
        ...emptyLearningState(),
        openAccess: true,
        book: emptyBook(),
        profile: defaultProfile,
        theme: 'system',
        toasts: [],

        setProfile: (p) => set({ profile: { ...get().profile, ...p } }),
        setTheme: (theme) => set({ theme }),
        setOpenAccess: (openAccess) => set({ openAccess }),

        recordAttempt: (a) => {
          const s = get()
          const now = Date.now()
          const attempt: Attempt = { ...a, id: `${now}-${Math.random().toString(36).slice(2, 7)}`, ts: now }
          const srs = { ...s.srs }
          if (!a.correct) for (const c of a.concepts) if (srs[c]) srs[c] = penalize(srs[c], now)
          const gainsXp = a.correct && ['practice', 'check', 'daily', 'weakness'].includes(a.context)
          commit({ attempts: [...s.attempts, attempt].slice(-MAX_ATTEMPTS), srs }, gainsXp ? [{ amount: XP.correct(a.difficulty), reason: 'bonne réponse' }] : [])
        },

        touchLesson: (lessonId, step) => {
          const s = get()
          const p = s.lessons[lessonId]
          if (p && p.step >= step) return
          set({ lessons: { ...s.lessons, [lessonId]: p ? { ...p, step } : { startedAt: Date.now(), step, validations: [], bestValidation: 0 } } })
        },

        recordValidation: (lessonId, score) => {
          const s = get()
          const now = Date.now()
          const p = s.lessons[lessonId] ?? { startedAt: now, step: 10, validations: [], bestValidation: 0 }
          const wasCompleted = p.bestValidation >= PASS
          const wasMastered = p.bestValidation >= MASTER
          const best = Math.max(p.bestValidation, score)
          const lp = { ...p, step: Math.max(p.step, 10), validations: [...p.validations, { ts: now, score }], bestValidation: best, completedAt: p.completedAt ?? (score >= PASS ? now : undefined) }
          const xp: { amount: number; reason: string }[] = []
          const srs = { ...s.srs }
          if (!wasCompleted && score >= PASS) {
            xp.push({ amount: XP.lessonCompleted, reason: 'leçon validée' })
            for (const c of lessonById(lessonId)?.concepts ?? []) if (!srs[c]) srs[c] = newCard(c, now)
          }
          if (!wasMastered && score >= MASTER) xp.push({ amount: XP.lessonMastered, reason: 'leçon à ≥ 90 %' })
          commit({ lessons: { ...s.lessons, [lessonId]: lp }, srs }, xp)
        },

        recordAssessment: (chapterId, rec) => {
          const s = get()
          const now = Date.now()
          const prev = s.assessments[chapterId] ?? []
          const before = chapterStatus(s, chapterId)
          const full: AssessmentRecord = { ...rec, ts: now, passed: rec.score >= PASS }
          const assessments = { ...s.assessments, [chapterId]: [...prev, full] }
          const xp: { amount: number; reason: string }[] = []
          if (full.passed && !prev.some((p) => p.passed)) xp.push({ amount: XP.assessmentPassed, reason: `chapitre ${chapterId} terminé` })
          const after = chapterStatus({ ...s, assessments }, chapterId)
          if (after === 'mastered' && before !== 'mastered') xp.push({ amount: XP.chapterMastered, reason: `chapitre ${chapterId} maîtrisé` })
          const toasts: Omit<Toast, 'id'>[] = full.passed ? [{ kind: 'info', title: `${chapterById[chapterId].title} : ${after === 'mastered' ? 'maîtrisé' : 'terminé'}` }] : []
          commit({ assessments }, xp, toasts)
        },

        reviewConcept: (conceptId, correct) => {
          const s = get()
          const now = Date.now()
          const card = s.srs[conceptId] ?? newCard(conceptId, now)
          commit({ srs: { ...s.srs, [conceptId]: reviewCard(card, correct, now) } }, correct ? [{ amount: XP.revisionCard, reason: 'révision' }] : [])
        },

        recordProfessorPart: (exId, partId, correct) => {
          const s = get()
          const p = s.professor[exId] ?? { parts: {}, attempts: 0 }
          set({ professor: { ...s.professor, [exId]: { ...p, parts: { ...p.parts, [partId]: correct } } } })
        },

        finishProfessor: (exId, perfect) => {
          const s = get()
          const p = s.professor[exId] ?? { parts: {}, attempts: 0 }
          const first = !p.completedAt
          const np = { ...p, attempts: p.attempts + 1, completedAt: p.completedAt ?? Date.now(), firstTryPerfect: p.firstTryPerfect ?? (p.attempts === 0 ? perfect : false) }
          commit({ professor: { ...s.professor, [exId]: np } }, first ? [{ amount: XP.professorExercise, reason: `${professorExerciseById[exId]?.title ?? 'exercice'} résolu` }] : [])
        },

        completeDaily: () => {
          const s = get()
          const today = dayKey(Date.now())
          if (s.dailyDone.includes(today)) return
          commit({ dailyDone: [...s.dailyDone, today] }, [{ amount: XP.daily, reason: 'défi quotidien' }])
        },

        addActivity: (minutes) => {
          const s = get()
          const k = dayKey(Date.now())
          set({ activity: { ...s.activity, [k]: (s.activity[k] ?? 0) + minutes } })
        },

        updateBook: (f) => set((s) => ({ book: { ...s.book, ...f(s.book) } })),

        dismissToast: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),

        resetAll: () => set({ ...emptyLearningState(), openAccess: true, book: emptyBook(), profile: defaultProfile, toasts: [] }),

        importState: (json) => {
          try {
            const data = JSON.parse(json)
            const st = data.state ?? data
            if (!st || typeof st !== 'object' || !Array.isArray(st.attempts) || typeof st.lessons !== 'object') return false
            set({ ...emptyLearningState(), openAccess: true, ...st, book: { ...emptyBook(), ...st.book }, toasts: [] })
            return true
          } catch {
            return false
          }
        },
      }
    },
    {
      name: 'learnstatistique-v1',
      version: 2,
      // v2 : le cours de révision arrive et tout le contenu devient accessible
      migrate: (old) => ({ ...(old as StoreState), openAccess: true, book: emptyBook() }),
      partialize: (s) => {
        const { toasts: _t, ...rest } = s
        void _t
        return Object.fromEntries(Object.entries(rest).filter(([, v]) => typeof v !== 'function')) as Partial<StoreState>
      },
    },
  ),
)

/** Vue « données d'apprentissage » pour les fonctions du moteur. */
export const useLearning = (): LearningState => useStore()
