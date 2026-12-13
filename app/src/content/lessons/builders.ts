import type { Block, Exercise, Lesson, LessonStepType, Origin, SourceRef, VizId } from '../types'

export const src = (docId: string, location: string): SourceRef => ({ docId, location })
export const T = (md: string): Block => ({ kind: 'text', md })
export const DJ = (md: string): Block => ({ kind: 'darija', md })
export const DEF = (term: string, md: string, origin: Origin, source?: SourceRef): Block => ({ kind: 'definition', term, md, origin, source })
export const F = (f: Omit<Extract<Block, { kind: 'formula' }>, 'kind'>): Block => ({ kind: 'formula', ...f })
export const EX = (e: Omit<Extract<Block, { kind: 'example' }>, 'kind'>): Block => ({ kind: 'example', ...e })
export const V = (id: VizId, props?: Record<string, unknown>, caption?: string): Block => ({ kind: 'viz', viz: { id, props, caption } })
export const TBL = (headers: string[], rows: (string | number)[][], caption?: string): Block => ({ kind: 'table', headers, rows, caption })
export const MIS = (items: [string, string][]): Block => ({ kind: 'mistakes', items: items.map(([wrong, right]) => ({ wrong, right })) })
export const NOTE = (tone: 'info' | 'warning' | 'source', md: string): Block => ({ kind: 'note', tone, md })
export const CHK = (exercise: Exercise): Block => ({ kind: 'check', exercise })

const ORDER: LessonStepType[] = ['why', 'intuition', 'definition', 'formula', 'example', 'visual', 'interpretation', 'mistakes', 'check']

type Content = Partial<Record<(typeof ORDER)[number], Block[]>>

export function lesson(meta: Omit<Lesson, 'steps'>, content: Content): Lesson {
  const steps = ORDER.filter((t) => content[t]?.length).map((type) => ({ type, blocks: content[type]! }))
  steps.push({ type: 'practice', blocks: [] }, { type: 'validation', blocks: [] })
  return { ...meta, steps }
}
