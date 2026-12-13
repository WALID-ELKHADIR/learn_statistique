/** Succès : obtenus à partir des données persistées ; un succès obtenu n'est jamais retiré. */
import { chapters } from '../../content/curriculum'
import { professorExercises } from '../../content/professor'
import { chapterStatus, isChapterCompleted, isLessonCompleted } from './progress'
import type { LearningState } from './types'
import { dailyStreak } from './daily'

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  check: (s: LearningState, today: string) => boolean
}

const done = (s: LearningState, ids: string[]) => ids.every((id) => isChapterCompleted(s, id))
const mastered = (s: LearningState, ids: string[]) => ids.every((id) => chapterStatus(s, id) === 'mastered')

export const achievements: Achievement[] = [
  { id: 'statistics-beginner', title: 'Statistics Beginner', description: 'Valider une première leçon.', icon: 'seed', check: (s) => Object.keys(s.lessons).some((l) => isLessonCompleted(s, l)) },
  { id: 'descriptive-master', title: 'Descriptive Statistics Master', description: 'Terminer toute l’étape A (statistique descriptive).', icon: 'bars', check: (s) => done(s, ['A1', 'A2', 'A3', 'A4', 'A5']) },
  { id: 'probability-explorer', title: 'Probability Explorer', description: 'Terminer les chapitres B1 à B3 (événements, variables aléatoires).', icon: 'dice', check: (s) => done(s, ['B1', 'B2', 'B3']) },
  { id: 'distribution-specialist', title: 'Distribution Specialist', description: 'Maîtriser (≥ 90 %) les chapitres des lois B4, B5 et B6.', icon: 'bell', check: (s) => mastered(s, ['B4', 'B5', 'B6']) },
  { id: 'tcl-explorer', title: 'TCL Explorer', description: 'Terminer le chapitre C1 (distributions d’échantillonnage, TCL).', icon: 'wave', check: (s) => done(s, ['C1']) },
  { id: 'estimation-artisan', title: 'Estimation Artisan', description: 'Terminer le chapitre C2 (estimation ponctuelle).', icon: 'target', check: (s) => done(s, ['C2']) },
  { id: 'ci-expert', title: 'Confidence Interval Expert', description: 'Maîtriser (≥ 90 %) le chapitre C3 des intervalles de confiance.', icon: 'interval', check: (s) => mastered(s, ['C3']) },
  { id: 'hypothesis-specialist', title: 'Hypothesis Testing Specialist', description: 'Terminer le chapitre C4 (tests d’hypothèses).', icon: 'scale', check: (s) => done(s, ['C4']) },
  { id: 'reasoning-master', title: 'Statistical Reasoning Master', description: 'Terminer tous les chapitres du parcours.', icon: 'crown', check: (s) => chapters.every((c) => isChapterCompleted(s, c.id)) },
  { id: 'td1-complete', title: 'TD 1 résolu', description: 'Résoudre les 9 exercices du TD N°1 (estimation ponctuelle).', icon: 'scroll', check: (s) => professorExercises.filter((p) => p.docId === 'td1-ep').every((p) => s.professor[p.id]?.completedAt) },
  { id: 'td2-complete', title: 'TD 2 résolu', description: 'Résoudre les 8 exercices du TD N°2 (intervalles de confiance).', icon: 'scroll', check: (s) => professorExercises.filter((p) => p.docId === 'td2-ic').every((p) => s.professor[p.id]?.completedAt) },
  { id: 'streak-7', title: 'Régularité', description: 'Réussir le défi quotidien 7 jours de suite.', icon: 'flame', check: (s, today) => dailyStreak(s.dailyDone, today) >= 7 },
  { id: 'revision-50', title: 'Mémoire longue', description: 'Faire 50 révisions espacées.', icon: 'cards', check: (s) => Object.values(s.srs).reduce((a, c) => a + c.reviews, 0) >= 50 },
]

/** Succès nouvellement obtenus. */
export const newlyEarned = (s: LearningState, today: string) => achievements.filter((a) => !s.achievements[a.id] && a.check(s, today))
