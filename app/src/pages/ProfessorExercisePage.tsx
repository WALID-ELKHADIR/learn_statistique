import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ExerciseView } from '../components/exercise/ExerciseView'
import { PageHead } from '../components/Layout'
import { OriginBadge } from '../components/ui/Badges'
import { Icon } from '../components/ui/Icon'
import { Rich, Tex } from '../components/ui/Rich'
import { chapterById } from '../content/curriculum'
import { documentById } from '../content/documents'
import { professorExerciseById, professorExercises } from '../content/professor'
import type { Exercise } from '../content/types'
import { chapterLockReasons, isChapterUnlocked } from '../engine/learning/progress'
import { useLearning, useStore } from '../store/useStore'

export default function ProfessorExercisePage() {
  const { id = '' } = useParams()
  const p = professorExerciseById[id]
  const s = useLearning()
  const recordPart = useStore((st) => st.recordProfessorPart)
  const finish = useStore((st) => st.finishProfessor)
  const [round, setRound] = useState(0)
  const [done, setDone] = useState<{ score: number } | null>(null)
  const [showCorr, setShowCorr] = useState(false)

  const ex: Exercise | null = useMemo(
    () =>
      p
        ? {
            id: `${p.id}#${round}`,
            type: 'problem',
            origin: 'official',
            source: { docId: p.docId, location: `Exercice ${p.number}` },
            concepts: p.concepts,
            difficulty: p.difficulty,
            prompt: 'Résolvez l’exercice étape par étape. Chaque étape est corrigée avant de passer à la suivante.',
            parts: p.parts,
            solution: 'Comparez votre démarche au corrigé officiel ci-dessous.',
          }
        : null,
    [p, round],
  )
  if (!p || !ex) return <p className="empty">Exercice introuvable.</p>
  const ch = chapterById[p.chapterId]
  const doc = documentById[p.docId]
  const unlocked = isChapterUnlocked(s, ch)
  const prog = s.professor[p.id]
  const canSeeCorrection = !!prog?.completedAt || !!done
  const siblings = professorExercises.filter((x) => x.docId === p.docId)
  const next = siblings[siblings.findIndex((x) => x.id === p.id) + 1]

  return (
    <div className="page-narrow">
      <PageHead title={p.title} crumbs={[{ to: '/professeur', label: 'Exercices du professeur' }]}>
        <div className="row">
          <OriginBadge origin="official" />
          <span className="small muted">
            {doc?.title}, exercice {p.number} · chapitre {ch.number}
          </span>
        </div>
      </PageHead>

      {!unlocked ? (
        <div className="note note-info">
          <Icon name="lock" />
          <div>
            <b>Exercice verrouillé : son chapitre n’est pas encore ouvert.</b>
            <ul style={{ margin: '4px 0', paddingLeft: '1.2em' }}>
              {chapterLockReasons(s, ch).slice(0, 3).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            Si vous préparez l’examen et maîtrisez déjà les prérequis, activez le mode examen dans les <Link to="/parametres">paramètres</Link>.
          </div>
        </div>
      ) : (
        <>
          <section className="card">
            <h3>Énoncé</h3>
            <Rich md={p.statement} />
            {p.formulas.length > 0 && (
              <details style={{ marginTop: 10 }}>
                <summary className="small" style={{ cursor: 'pointer' }}>
                  Formules utiles (à ouvrir si vous bloquez)
                </summary>
                <div className="stack" style={{ marginTop: 8 }}>
                  {p.formulas.map((f, i) => (
                    <Tex key={i} display>
                      {f}
                    </Tex>
                  ))}
                </div>
              </details>
            )}
          </section>

          <section className="section" style={{ marginTop: 20 }}>
            <ExerciseView
              key={ex.id}
              ex={ex}
              mode="learn"
              context="professor"
              onPart={(pid, ok) => recordPart(p.id, pid, ok)}
              doneLabel="Terminer l’exercice"
              onDone={(r) => {
                setDone({ score: r.score })
                finish(p.id, r.correct)
                setShowCorr(true)
              }}
            />
          </section>

          {done && (
            <div className="card mt" style={{ borderTop: `4px solid ${done.score === 1 ? 'var(--teal)' : 'var(--saffron)'}` }}>
              <b>
                {Math.round(done.score * p.parts.length)}/{p.parts.length} étapes justes.
              </b>
              <div className="row mt">
                <button
                  className="btn btn-ghost"
                  type="button"
                  onClick={() => {
                    setDone(null)
                    setShowCorr(false)
                    setRound((r) => r + 1)
                  }}
                >
                  Refaire l’exercice
                </button>
                {next && (
                  <Link className="btn" to={`/professeur/${next.id}`}>
                    Exercice {next.number}
                  </Link>
                )}
              </div>
            </div>
          )}

          <section className="section">
            <h2>Corrigé officiel</h2>
            {!canSeeCorrection ? (
              <p className="muted">Le corrigé s’affichera quand vous aurez tenté toutes les étapes.</p>
            ) : (
              <>
                {!showCorr && (
                  <button className="btn btn-ghost" type="button" onClick={() => setShowCorr(true)}>
                    <Icon name="eye" width={18} height={18} /> Afficher le corrigé
                  </button>
                )}
                {showCorr && (
                  <div className="card">
                    {p.officialCorrection ? (
                      <>
                        <div className="row" style={{ marginBottom: 6 }}>
                          <OriginBadge origin="official" short />
                          <span className="small muted">Texte du document, nettoyé de l’extraction PDF</span>
                        </div>
                        <Rich md={p.officialCorrection} />
                      </>
                    ) : (
                      <>
                        <div className="row" style={{ marginBottom: 6 }}>
                          <OriginBadge origin="supplementary" short />
                          <span className="small muted">Aucun corrigé officiel : correction proposée</span>
                        </div>
                        <Rich md={p.proposedCorrection ?? ''} />
                      </>
                    )}
                  </div>
                )}
              </>
            )}
            {p.auditNotes && p.auditNotes.length > 0 && (
              <div className="note note-source mt">
                <Icon name="source" />
                <div>
                  <b className="small">Notes d’audit</b>
                  <ul className="small" style={{ margin: '4px 0 0', paddingLeft: '1.2em' }}>
                    {p.auditNotes.map((n, i) => (
                      <li key={i}>
                        <Rich md={n} inline />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}
