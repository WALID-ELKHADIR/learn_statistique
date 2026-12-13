/** Données d'apprentissage persistées. Toutes les décisions (déverrouillage, maîtrise, révision) en dérivent. */

export type AttemptContext = 'check' | 'practice' | 'validation' | 'assessment' | 'professor' | 'daily' | 'revision' | 'weakness'

export interface Attempt {
  id: string
  ts: number
  exerciseId: string
  generatorId?: string
  lessonId?: string
  concepts: string[]
  correct: boolean
  errorTags: string[]
  context: AttemptContext
  difficulty: 1 | 2 | 3
  timeMs: number
}

export interface LessonProgress {
  startedAt: number
  /** étape la plus avancée atteinte (0..10) */
  step: number
  validations: { ts: number; score: number }[]
  bestValidation: number
  completedAt?: number
}

export interface AssessmentRecord {
  ts: number
  score: number
  correct: number
  total: number
  passed: boolean
  perConcept: Record<string, { correct: number; total: number }>
}

export interface SrsCard {
  conceptId: string
  /** boîte de Leitner 1..6 */
  box: number
  due: number
  reviews: number
  lapses: number
  lastReview?: number
}

export interface ProfessorProgress {
  /** résultat de chaque sous-question (dernière tentative) */
  parts: Record<string, boolean>
  attempts: number
  completedAt?: number
  /** première tentative entièrement juste */
  firstTryPerfect?: boolean
}

export interface XpEvent {
  ts: number
  amount: number
  reason: string
}

export interface LearningState {
  attempts: Attempt[]
  lessons: Record<string, LessonProgress>
  assessments: Record<string, AssessmentRecord[]>
  srs: Record<string, SrsCard>
  professor: Record<string, ProfessorProgress>
  xpLog: XpEvent[]
  achievements: Record<string, number>
  /** jours (AAAA-MM-JJ) où le défi quotidien a été réussi */
  dailyDone: string[]
  /** minutes d'activité par jour */
  activity: Record<string, number>
  /** mode examen : tout le contenu est accessible (la maîtrise reste calculée normalement) */
  openAccess: boolean
}

export const emptyLearningState = (): LearningState => ({
  attempts: [],
  lessons: {},
  assessments: {},
  srs: {},
  professor: {},
  xpLog: [],
  achievements: {},
  dailyDone: [],
  activity: {},
  openAccess: false,
})

export type Status = 'locked' | 'available' | 'in-progress' | 'completed' | 'mastered'

export const PASS = 0.8
export const MASTER = 0.9
