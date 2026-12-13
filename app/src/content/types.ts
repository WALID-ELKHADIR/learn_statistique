/**
 * Modèle de contenu de LearnStatistique.
 * Le contenu (leçons, exercices, documents) est séparé de la logique applicative :
 * tout ce qui est pédagogique vit dans src/content et respecte ces types.
 *
 * Texte enrichi (« Rich ») : markdown minimal —
 *   **gras**, *italique*, $formule en ligne$, $$formule en bloc$$, listes « - », sauts de ligne.
 */
export type Rich = string

/** Officiel = dérivé des documents du professeur ; supplémentaire = créé pour aider à les comprendre. */
export type Origin = 'official' | 'supplementary'

export interface SourceRef {
  docId: string
  /** ex. « diapos 38-41 », « Exercice 3 », « p. 2 » */
  location: string
}

export interface SourceDocument {
  id: string
  title: string
  file: string
  kind: 'cours' | 'td'
  author: string
  year: string
  pages: number
  /** chapitres / sections tels qu'extraits du document */
  outline: string[]
  /** limites constatées lors de l'audit (figures non extractibles, notations, etc.) */
  limitations: string[]
  addedAt: string
}

// ---------------------------------------------------------------- curriculum

export type StageId = 'A' | 'B' | 'C'

export interface Stage {
  id: StageId
  title: string
  subtitle: string
  kind: 'prerequisite' | 'main'
}

export interface Territory {
  id: string
  stage: StageId
  name: string
  tagline: string
  color: string
  chapterIds: string[]
}

export interface Chapter {
  id: string
  stage: StageId
  territoryId: string
  number: string
  title: string
  origin: Origin
  sources: SourceRef[]
  summary: Rich
  /** chapitres qui doivent être « Terminés » (évaluation réussie) avant déverrouillage */
  prerequisites: string[]
  lessonIds: string[]
  /** générateurs utilisés pour l'évaluation de chapitre */
  assessment: { generators: string[]; questionCount: number }
  /** chapitre prévu mais sans document officiel disponible */
  pendingOfficialDocs?: boolean
}

// ---------------------------------------------------------------- leçons

export type VizId =
  | 'normal-explorer'
  | 'clt-simulator'
  | 'ci-visualizer'
  | 'hypothesis-visualizer'
  | 'distribution-explorer'
  | 'descriptive-explorer'
  | 'bar-chart'
  | 'pie-chart'
  | 'histogram'
  | 'cumulative-curve'
  | 'box-plot'
  | 'dispersion-compare'
  | 'discrete-law'
  | 'bias-simulator'
  | 'venn'
  | 'likelihood'

export interface VizSpec {
  id: VizId
  props?: Record<string, unknown>
  caption?: Rich
}

export type Block =
  | { kind: 'text'; md: Rich }
  | { kind: 'darija'; md: Rich }
  | { kind: 'definition'; term: string; md: Rich; origin: Origin; source?: SourceRef }
  | {
      kind: 'formula'
      title: string
      latex: string
      calculates: Rich
      symbols: { sym: string; meaning: Rich }[]
      when: Rich
      assumptions?: Rich
      interpretation?: Rich
      origin: Origin
      source?: SourceRef
    }
  | { kind: 'example'; title: string; statement: Rich; steps: Rich[]; result: Rich; origin: Origin; source?: SourceRef }
  | { kind: 'viz'; viz: VizSpec }
  | { kind: 'table'; headers: string[]; rows: (string | number)[][]; caption?: Rich }
  | { kind: 'mistakes'; items: { wrong: Rich; right: Rich }[] }
  | { kind: 'note'; tone: 'info' | 'warning' | 'source'; md: Rich }
  | { kind: 'check'; exercise: Exercise }

export type LessonStepType =
  | 'why'
  | 'intuition'
  | 'definition'
  | 'formula'
  | 'example'
  | 'visual'
  | 'interpretation'
  | 'mistakes'
  | 'check'
  | 'practice'
  | 'validation'

export interface LessonStep {
  type: LessonStepType
  blocks: Block[]
}

export interface Lesson {
  id: string
  chapterId: string
  title: string
  origin: Origin
  sources: SourceRef[]
  concepts: string[]
  minutes: number
  steps: LessonStep[]
  /** exercices d'entraînement progressifs (générateurs) */
  practice: string[]
  /** validation de leçon : questions tirées de ces générateurs, seuil 80 % */
  validation: { generators: string[]; count: number }
}

// ---------------------------------------------------------------- exercices

export type ExerciseType =
  | 'qcm'
  | 'multi'
  | 'numeric'
  | 'formula'
  | 'method'
  | 'steps'
  | 'interpret'
  | 'mistake'
  | 'graph'
  | 'complete'
  | 'problem'

export interface Option {
  id: string
  text: Rich
  correct: boolean
  /** explication affichée si l'étudiant choisit cette option */
  feedback?: Rich
  /** type d'erreur détecté si choisie à tort (moteur de faiblesses) */
  errorTag?: string
}

export interface NumericAnswer {
  value: number
  /** tolérance absolue */
  tolerance: number
  unit?: string
  /** réponses fausses typiques reconnues (ex. n au lieu de n − 1) */
  traps?: { value: number; tolerance?: number; errorTag: string; feedback: Rich }[]
}

export interface Blank {
  id: string
  options: string[]
  answer: string
}

export interface Exercise {
  id: string
  type: ExerciseType
  origin: Origin
  source?: SourceRef
  concepts: string[]
  difficulty: 1 | 2 | 3
  /** connaissances requises (affichées avant de répondre) */
  knowledge?: string[]
  prompt: Rich
  viz?: VizSpec
  options?: Option[]
  answer?: NumericAnswer
  /** pour « complete » : formule LaTeX contenant \\boxed{?id} */
  template?: string
  blanks?: Blank[]
  /** pour « steps » / « problem » : sous-questions validées une par une */
  parts?: Exercise[]
  /** raisonnement correct, montré après la tentative */
  solution: Rich
  /** erreur générique si faux sans piège identifié */
  errorTag?: string
  /** leçon recommandée en cas d'échec */
  lessonId?: string
}

export interface Generator {
  id: string
  concepts: string[]
  lessonId: string
  make: (seed: number) => Exercise
}

export interface Concept {
  id: string
  label: string
  lessonId: string
  /** carte de révision */
  card: { front: Rich; back: Rich }
}

export interface ErrorTagInfo {
  id: string
  label: string
  concept: string
  lessonId: string
  explanation: Rich
  comparison?: { headers: string[]; rows: string[][] }
  generators: string[]
}

// ---------------------------------------------------------------- recueil du professeur

export interface ProfessorExercise {
  id: string
  docId: string
  number: number
  title: string
  chapterId: string
  concepts: string[]
  difficulty: 1 | 2 | 3
  formulas: string[]
  /** énoncé fidèle au document */
  statement: Rich
  /** questions interactives, une par étape */
  parts: Exercise[]
  /** corrigé officiel (texte du document, nettoyé de l'extraction PDF) */
  officialCorrection?: Rich
  /** correction proposée si aucune correction officielle n'existe */
  proposedCorrection?: Rich
  auditNotes?: string[]
}
