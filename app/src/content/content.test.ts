/**
 * Tests d'intégrité du contenu pédagogique : chaque référence doit exister,
 * chaque exercice généré doit être corrigeable sans ambiguïté.
 */
import { describe, expect, it } from 'vitest'
import { chapters } from './curriculum'
import { lessons, lessonById } from './lessons'
import { generators, generatorById, buildQuiz } from './exercises'
import { conceptById } from './concepts'
import { documentById } from './documents'
import { professorExercises } from './professor'
import type { Exercise } from './types'

function checkExercise(ex: Exercise, where: string) {
  expect(ex.prompt, where).toBeTruthy()
  expect(ex.solution, where).toBeTruthy()
  if (ex.options) {
    expect(ex.options.length, where).toBeGreaterThanOrEqual(2)
    expect(ex.options.some((o) => o.correct), `${where}: aucune bonne réponse`).toBe(true)
    if (ex.type !== 'multi') expect(ex.options.filter((o) => o.correct).length, `${where}: plusieurs bonnes réponses`).toBe(1)
    const texts = ex.options.map((o) => o.text)
    expect(new Set(texts).size, `${where}: options en double ${texts.join(' | ')}`).toBe(texts.length)
  }
  if (ex.type === 'numeric') {
    expect(ex.answer, where).toBeDefined()
    expect(Number.isFinite(ex.answer!.value), `${where}: valeur non finie`).toBe(true)
    for (const t of ex.answer!.traps ?? []) {
      const tolT = t.tolerance ?? ex.answer!.tolerance
      // un piège ne doit pas pouvoir capturer la bonne réponse
      expect(Math.abs(t.value - ex.answer!.value) > Math.max(tolT, ex.answer!.tolerance), `${where}: piège ${t.value} ≈ réponse ${ex.answer!.value}`).toBe(true)
    }
  }
  if (ex.type === 'complete') {
    expect(ex.blanks?.length, where).toBeGreaterThan(0)
    for (const b of ex.blanks!) {
      expect(b.options, where).toContain(b.answer)
      expect(ex.template, where).toContain(`?${b.id}`)
    }
  }
  if (ex.type === 'steps' || ex.type === 'problem') {
    expect(ex.parts?.length, where).toBeGreaterThan(0)
    ex.parts!.forEach((p, i) => checkExercise(p, `${where}/part${i}`))
  }
}

describe('curriculum', () => {
  it('chaque leçon référencée existe et appartient au bon chapitre', () => {
    for (const ch of chapters) {
      for (const id of ch.lessonIds) {
        const l = lessonById(id)
        expect(l, `leçon manquante ${id}`).toBeDefined()
        expect(l!.chapterId).toBe(ch.id)
      }
      for (const g of ch.assessment.generators) expect(generatorById[g], `générateur ${g} (${ch.id})`).toBeDefined()
      for (const p of ch.prerequisites) expect(chapters.some((c) => c.id === p)).toBe(true)
      for (const s of ch.sources) expect(documentById[s.docId], s.docId).toBeDefined()
    }
  })
  it('chaque leçon a la structure pédagogique obligatoire', () => {
    for (const l of lessons) {
      const types = l.steps.map((s) => s.type)
      for (const t of ['why', 'intuition', 'definition', 'example', 'mistakes', 'check', 'practice', 'validation'] as const) expect(types, `${l.id} sans ${t}`).toContain(t)
      expect(l.steps.find((s) => s.type === 'intuition')!.blocks.some((b) => b.kind === 'darija'), `${l.id} sans darija`).toBe(true)
      for (const g of [...l.practice, ...l.validation.generators]) expect(generatorById[g], `${l.id} → ${g}`).toBeDefined()
      for (const c of l.concepts) expect(conceptById[c], `${l.id} concept ${c}`).toBeDefined()
      for (const s of l.sources) expect(documentById[s.docId], s.docId).toBeDefined()
      if (l.origin === 'official') expect(l.sources.length, `${l.id} officiel sans source`).toBeGreaterThan(0)
      for (const st of l.steps) for (const b of st.blocks) {
        if (b.kind === 'check') checkExercise(b.exercise, `${l.id}/check`)
        if ((b.kind === 'definition' || b.kind === 'formula' || b.kind === 'example') && b.source) expect(documentById[b.source.docId]).toBeDefined()
      }
    }
  })
  it('chaque concept pointe vers une leçon existante', () => {
    for (const c of Object.values(conceptById)) expect(lessonById(c.lessonId), c.id).toBeDefined()
  })
})

describe('générateurs', () => {
  it('produisent des exercices valides et variés', () => {
    for (const g of generators) {
      expect(lessonById(g.lessonId), `${g.id} → ${g.lessonId}`).toBeDefined()
      const prompts = new Set<string>()
      for (let seed = 1; seed <= 40; seed++) {
        const ex = g.make(seed * 7919)
        checkExercise(ex, `${g.id}#${seed}`)
        prompts.add(ex.prompt + JSON.stringify(ex.options?.map((o) => o.text)) + JSON.stringify(ex.blanks))
      }
      expect(prompts.size, `${g.id} ne varie pas`).toBeGreaterThan(1)
    }
  }, 30_000)
  it('buildQuiz est déterministe et respecte le nombre demandé', () => {
    const a = buildQuiz(['g.mean-simple', 'g.median'], 6, 'x')
    const b = buildQuiz(['g.mean-simple', 'g.median'], 6, 'x')
    expect(a.map((e) => e.id)).toEqual(b.map((e) => e.id))
    expect(a).toHaveLength(6)
    expect(buildQuiz(['g.mean-simple', 'g.median'], 6, 'y').map((e) => e.id)).not.toEqual(a.map((e) => e.id))
  })
})

describe('recueil du professeur', () => {
  it('exercices complets', () => {
    expect(professorExercises.length).toBe(17)
    for (const p of professorExercises) {
      expect(documentById[p.docId]).toBeDefined()
      expect(chapters.some((c) => c.id === p.chapterId)).toBe(true)
      expect(p.officialCorrection || p.proposedCorrection, p.id).toBeTruthy()
      expect(p.parts.length, p.id).toBeGreaterThan(0)
      p.parts.forEach((x, i) => checkExercise(x, `${p.id}/${i}`))
    }
  })
})
