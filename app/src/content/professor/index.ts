import type { ProfessorExercise } from '../types'
import { td1 } from './td1'
import { td2 } from './td2'

/** Recueil des exercices du professeur, dans l'ordre des documents. */
export const professorExercises: ProfessorExercise[] = [...td1, ...td2]
export const professorExerciseById: Record<string, ProfessorExercise> = Object.fromEntries(professorExercises.map((p) => [p.id, p]))
