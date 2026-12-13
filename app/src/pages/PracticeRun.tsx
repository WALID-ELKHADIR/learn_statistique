/** Série d'entraînement : par leçon, par chapitre, par erreur (exercices ciblés) ou par notion. */
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { QuizRunner } from '../components/exercise/QuizRunner'
import { PageHead } from '../components/Layout'
import { conceptById } from '../content/concepts'
import { chapterById } from '../content/curriculum'
import { describeErrorTag, errorTagLabel } from '../content/errorTags'
import { buildQuiz, generatorById, generators } from '../content/exercises'
import { useStore } from '../store/useStore'
import { lessonById } from '../content/lessons'
import type { AttemptContext } from '../engine/learning/types'

const salt = Math.floor(Math.random() * 1e9)

function resolve(kind: string, id: string, fromAttempts: string[]): { title: string; gens: string[]; context: AttemptContext; back: { to: string; label: string } } | null {
  if (kind === 'lecon') {
    const l = lessonById(id)
    if (!l) return null
    return { title: l.title, gens: l.practice, context: 'practice', back: { to: '/entrainement', label: 'Entraînement' } }
  }
  if (kind === 'chapitre') {
    const c = chapterById[id]
    if (!c) return null
    return { title: `${c.number} — ${c.title}`, gens: c.lessonIds.flatMap((l) => lessonById(l)?.practice ?? []), context: 'practice', back: { to: '/entrainement', label: 'Entraînement' } }
  }
  if (kind === 'erreur') {
    const info = describeErrorTag(id)
    // générateurs associés à l'erreur, sinon ceux où elle a effectivement été commise, sinon ceux de la leçon concernée
    let gens = (info?.generators ?? []).filter((g) => generatorById[g])
    if (!gens.length) gens = fromAttempts
    if (!gens.length && info) gens = generators.filter((g) => g.lessonId === info.lessonId).map((g) => g.id)
    return { title: `Exercices ciblés : ${errorTagLabel(id)}`, gens, context: 'weakness', back: { to: '/faiblesses', label: 'Mes faiblesses' } }
  }
  if (kind === 'notion') {
    const c = conceptById[id]
    if (!c) return null
    const gens = generators.filter((g) => g.concepts.includes(id)).map((g) => g.id)
    return { title: `Notion : ${c.label}`, gens: gens.length ? gens : (lessonById(c.lessonId)?.practice ?? []), context: 'weakness', back: { to: '/faiblesses', label: 'Mes faiblesses' } }
  }
  return null
}

export default function PracticeRun() {
  const { kind = '', id = '' } = useParams()
  // figé à l'ouverture : la série ne doit pas changer pendant qu'on y répond
  const [fromAttempts] = useState(() => [
    ...new Set(useStore.getState().attempts.filter((a) => a.errorTags.includes(id) && a.generatorId && generatorById[a.generatorId]).map((a) => a.generatorId!)),
  ])
  const r = useMemo(() => resolve(kind, id, kind === 'erreur' ? fromAttempts : []), [kind, id, fromAttempts])
  const [round, setRound] = useState(0)
  const exercises = useMemo(() => (r ? buildQuiz(r.gens, 8, `${kind}:${id}:${round}:${salt}`) : []), [kind, id, round, r])
  if (!r) return <p className="empty">Série introuvable.</p>
  return (
    <div className="page-narrow">
      <PageHead title={r.title} crumbs={[r.back]} />
      {exercises.length === 0 ? (
        <p className="empty">
          Pas encore d’exercice automatique pour ce point. <Link to={r.back.to}>Retour</Link>
        </p>
      ) : (
        <QuizRunner
          exercises={exercises}
          mode="learn"
          context={r.context}
          actions={() => (
            <>
              <button className="btn" type="button" onClick={() => setRound((x) => x + 1)}>
                Nouvelle série
              </button>
              <Link className="btn btn-ghost" to={r.back.to}>
                {r.back.label}
              </Link>
            </>
          )}
        />
      )}
    </div>
  )
}
