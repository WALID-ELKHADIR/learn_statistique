import type { Exercise, Generator } from '../types'
import { descriptiveGenerators } from './genDescriptive'
import { probabilityGenerators } from './genProbability'
import { inferenceGenerators } from './genInference'
import { testGenerators } from './genTests'
import { hashString, shuffle, createRng } from '../../engine/stats/random'

export const generators: Generator[] = [...descriptiveGenerators, ...probabilityGenerators, ...inferenceGenerators, ...testGenerators]
export const generatorById: Record<string, Generator> = Object.fromEntries(generators.map((g) => [g.id, g]))

/**
 * Construit une série de questions équivalentes à partir de générateurs.
 * Chaque tentative utilise une graine différente : les questions ne se répètent pas à l'identique.
 */
export function buildQuiz(generatorIds: string[], count: number, seedKey: string): Exercise[] {
  const rng = createRng(hashString(seedKey))
  const ids = generatorIds.filter((id) => generatorById[id])
  if (ids.length === 0) return []
  const order: string[] = []
  while (order.length < count) order.push(...shuffle(rng, ids))
  return order.slice(0, count).map((id, i) => generatorById[id].make(hashString(`${seedKey}:${i}:${id}`)))
}
