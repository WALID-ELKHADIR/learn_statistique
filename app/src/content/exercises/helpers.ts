import type { Blank, Exercise, ExerciseType, Generator, NumericAnswer, Option, Origin, Rich, SourceRef, VizSpec } from '../types'
import { createRng, shuffle, type Rng } from '../../engine/stats/random'

export { createRng, pick, randInt, round, shuffle } from '../../engine/stats/random'
export type { Rng }

/** Format français pour l'affichage : 3,14 */
export const fr = (x: number, d = 4) => {
  const r = Number(x.toFixed(d))
  return r.toLocaleString('fr-FR', { maximumFractionDigits: d }).replace(/ /g, ' ')
}
/** Format LaTeX : 3{,}14 */
export const tex = (x: number, d = 4) => fr(x, d).replace(/ /g, '\\,').replace(',', '{,}')

interface Base {
  id: string
  concepts: string[]
  prompt: Rich
  solution: Rich
  difficulty?: 1 | 2 | 3
  origin?: Origin
  source?: SourceRef
  knowledge?: string[]
  lessonId?: string
  viz?: VizSpec
  errorTag?: string
}

type Opt = [text: Rich, correct: boolean, feedback?: Rich, errorTag?: string]

const toOptions = (opts: Opt[]): Option[] =>
  opts.map(([text, correct, feedback, errorTag], i) => ({ id: String.fromCharCode(97 + i), text, correct, feedback, errorTag }))

export function choice(type: Extract<ExerciseType, 'qcm' | 'multi' | 'formula' | 'method' | 'interpret' | 'mistake' | 'graph'>, b: Base, opts: Opt[]): Exercise {
  return { ...b, type, origin: b.origin ?? 'supplementary', difficulty: b.difficulty ?? 1, options: toOptions(opts) }
}

export const qcm = (b: Base, opts: Opt[]) => choice('qcm', b, opts)

export function numeric(b: Base, answer: NumericAnswer): Exercise {
  // un piège qui coïncide avec la bonne réponse (données générées) est retiré
  const traps = answer.traps?.filter((t) => Math.abs(t.value - answer.value) > Math.max(t.tolerance ?? answer.tolerance, answer.tolerance))
  return { ...b, type: 'numeric', origin: b.origin ?? 'supplementary', difficulty: b.difficulty ?? 2, answer: { ...answer, traps } }
}

export function complete(b: Base, template: string, blanks: Blank[]): Exercise {
  return { ...b, type: 'complete', origin: b.origin ?? 'supplementary', difficulty: b.difficulty ?? 2, template, blanks }
}

export function steps(type: 'steps' | 'problem', b: Base, parts: Exercise[]): Exercise {
  return { ...b, type, origin: b.origin ?? 'supplementary', difficulty: b.difficulty ?? 3, parts }
}

/** tolérance d'arrondi à d décimales (± une demi-unité, plus une marge) */
export const tol = (d: number) => 0.6 * 10 ** -d

/** Mélange les options d'un exercice à choix (pour varier les tentatives) */
export function shuffled(ex: Exercise, rng: Rng): Exercise {
  if (ex.blanks) return { ...ex, blanks: ex.blanks.map((b) => ({ ...b, options: shuffle(rng, b.options) })) }
  if (!ex.options) return ex
  const opts = shuffle(rng, ex.options).map((o, i) => ({ ...o, id: String.fromCharCode(97 + i) }))
  return { ...ex, options: opts }
}

export function gen(id: string, concepts: string[], lessonId: string, make: (rng: Rng, seed: number) => Exercise): Generator {
  return {
    id,
    concepts,
    lessonId,
    make: (seed: number) => {
      const rng = createRng(seed)
      const ex = make(rng, seed)
      return shuffled({ ...ex, id: `${id}#${seed}`, lessonId: ex.lessonId ?? lessonId, concepts: ex.concepts.length ? ex.concepts : concepts }, rng)
    },
  }
}

/** Générateur à partir d'un « pool » de questions équivalentes : une question tirée au hasard, options mélangées. */
export function pool(id: string, concepts: string[], lessonId: string, items: Exercise[]): Generator {
  return gen(id, concepts, lessonId, (rng) => items[Math.floor(rng() * items.length)])
}
