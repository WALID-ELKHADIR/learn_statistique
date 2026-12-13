import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { QuizRunner } from '../components/exercise/QuizRunner'
import { PageHead } from '../components/Layout'
import { Icon } from '../components/ui/Icon'
import { chapters, chapterById } from '../content/curriculum'
import { buildQuiz } from '../content/exercises'
import { assessmentLockReason, chapterStatus } from '../engine/learning/progress'
import { MASTER, PASS } from '../engine/learning/types'
import { useLearning, useStore } from '../store/useStore'

export default function AssessmentPage() {
  const { id = '' } = useParams()
  const ch = chapterById[id]
  const s = useLearning()
  const record = useStore((st) => st.recordAssessment)
  const [round, setRound] = useState(() => s.assessments[id]?.length ?? 0)
  const [started, setStarted] = useState(false)
  const exercises = useMemo(() => (ch ? buildQuiz(ch.assessment.generators, ch.assessment.questionCount, `${id}:assessment:${round}`) : []), [ch, id, round])
  if (!ch) return <p className="empty">Chapitre introuvable.</p>
  const lock = assessmentLockReason(s, id)
  const nextCh = chapters[chapters.findIndex((c) => c.id === id) + 1]

  return (
    <div className="page-narrow">
      <PageHead title={`Évaluation — ${ch.number} ${ch.title}`} crumbs={[{ to: `/chapitre/${id}`, label: `Chapitre ${ch.number}` }]} />
      {lock ? (
        <div className="note note-info">
          <Icon name="lock" />
          <div>
            <b>Évaluation verrouillée.</b> {lock}
          </div>
        </div>
      ) : !started ? (
        <div className="card">
          <ul style={{ marginTop: 0 }}>
            <li>{exercises.length} questions couvrant tout le chapitre.</li>
            <li>Aucune correction pendant l’évaluation : la revue complète s’affiche à la fin.</li>
            <li>80 % : chapitre terminé et chapitre suivant déverrouillé. 90 % : chapitre maîtrisé (si les leçons sont aussi à 90 %).</li>
            <li>Si vous échouez, une nouvelle tentative propose d’autres questions.</li>
          </ul>
          <button className="btn" type="button" onClick={() => setStarted(true)}>
            Commencer l’évaluation
          </button>
        </div>
      ) : (
        <QuizRunner
          exercises={exercises}
          mode="exam"
          context="assessment"
          threshold={PASS}
          onFinish={(sum) => record(id, { score: sum.score, correct: sum.correct, total: sum.total, perConcept: sum.perConcept })}
          resultExtra={(sum) => {
            const st = chapterStatus(s, id)
            return (
              <p style={{ marginBottom: 0 }}>
                {sum.score >= MASTER && st === 'mastered' && <b>Chapitre maîtrisé. </b>}
                {sum.score >= PASS && st !== 'mastered' && <b>Chapitre terminé. </b>}
                {sum.score >= MASTER && st !== 'mastered' && 'Pour la maîtrise, toutes les leçons doivent aussi avoir une validation ≥ 90 %. '}
                {sum.score < PASS && 'Les notions en dessous de 80 % sont listées ci-dessous : reprenez leurs leçons, puis retentez.'}
              </p>
            )
          }}
          actions={(sum) => (
            <>
              {sum.score >= PASS && nextCh && (
                <Link className="btn" to={`/chapitre/${nextCh.id}`}>
                  Chapitre suivant : {nextCh.number}
                </Link>
              )}
              <button
                className={sum.score >= PASS ? 'btn btn-ghost' : 'btn'}
                type="button"
                onClick={() => {
                  setRound((r) => r + 1)
                  setStarted(false)
                }}
              >
                Nouvelle tentative
              </button>
              <Link className="btn btn-ghost" to={`/chapitre/${id}`}>
                Retour au chapitre
              </Link>
            </>
          )}
        />
      )}
    </div>
  )
}
