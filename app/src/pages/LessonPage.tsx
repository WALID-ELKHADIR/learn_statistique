import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { QuizRunner } from '../components/exercise/QuizRunner'
import { BlockView } from '../components/lesson/Blocks'
import { PageHead } from '../components/Layout'
import { OriginBadge, SourceLabel, StatusBadge } from '../components/ui/Badges'
import { Icon } from '../components/ui/Icon'
import { chapterById } from '../content/curriculum'
import { buildQuiz } from '../content/exercises'
import { lessonById } from '../content/lessons'
import type { LessonStepType } from '../content/types'
import { assessmentLockReason, lessonLockReason, lessonStatus } from '../engine/learning/progress'
import { PASS } from '../engine/learning/types'
import { useLearning, useStore } from '../store/useStore'

/** sel de session : l'entraînement change à chaque visite */
const sessionSalt = Math.floor(Math.random() * 1e9)

export const stepLabels: Record<LessonStepType, string> = {
  why: 'Pourquoi c’est utile',
  intuition: 'Intuition',
  definition: 'Définition',
  formula: 'Formules',
  example: 'Exemple résolu',
  visual: 'Visualisation',
  interpretation: 'Interprétation',
  mistakes: 'Erreurs fréquentes',
  check: 'Vérification',
  practice: 'Entraînement',
  validation: 'Validation',
}

export default function LessonPage() {
  const { id = '' } = useParams()
  const lesson = lessonById(id)
  const s = useLearning()
  if (!lesson) return <p className="empty">Leçon introuvable.</p>
  const lock = lessonLockReason(s, lesson.id)
  if (lock)
    return (
      <div className="page-narrow">
        <PageHead title={lesson.title} crumbs={[{ to: `/chapitre/${lesson.chapterId}`, label: `Chapitre ${lesson.chapterId}` }]} />
        <div className="note note-info">
          <Icon name="lock" />
          <div>
            <b>Leçon verrouillée.</b> {lock}
          </div>
        </div>
      </div>
    )
  return <LessonInner key={lesson.id} lessonId={lesson.id} />
}

function LessonInner({ lessonId }: { lessonId: string }) {
  const lesson = lessonById(lessonId)!
  const s = useLearning()
  const touchLesson = useStore((st) => st.touchLesson)
  const recordValidation = useStore((st) => st.recordValidation)
  const progress = s.lessons[lessonId]
  const steps = lesson.steps
  const last = steps.length - 1
  const [cur, setCur] = useState(() => Math.min(progress?.step ?? 0, last))
  const [reached, setReached] = useState(() => progress?.step ?? 0)
  const checkIdx = steps.findIndex((st) => st.type === 'check')
  const practiceIdx = steps.findIndex((st) => st.type === 'practice')
  const nChecks = checkIdx >= 0 ? steps[checkIdx].blocks.filter((b) => b.kind === 'check').length : 0
  const [checksDone, setChecksDone] = useState<Set<number>>(() => new Set())
  const [practiceRound, setPracticeRound] = useState(0)
  const [practiceDone, setPracticeDone] = useState(false)
  const [valRound, setValRound] = useState(() => progress?.validations.length ?? 0)
  const [valScore, setValScore] = useState<number | null>(null)

  const chapter = chapterById[lesson.chapterId]
  const status = lessonStatus(s, lessonId)
  const step = steps[cur]

  const alreadyPast = (idx: number) => (progress?.step ?? 0) > idx
  const canLeave = (idx: number) => {
    if (idx === checkIdx) return checksDone.size >= nChecks || alreadyPast(idx)
    if (idx === practiceIdx) return practiceDone || alreadyPast(idx)
    return true
  }

  const go = (i: number) => {
    setCur(i)
    if (i > reached) setReached(i)
    touchLesson(lessonId, i)
    window.scrollTo({ top: 0 })
  }

  const practiceSet = useMemo(
    () => buildQuiz(lesson.practice, 6, `${lessonId}:practice:${practiceRound}:${sessionSalt}`).sort((a, b) => a.difficulty - b.difficulty),
    [lessonId, practiceRound, lesson.practice],
  )
  const validationSet = useMemo(() => buildQuiz(lesson.validation.generators, lesson.validation.count, `${lessonId}:validation:${valRound}`), [lessonId, valRound, lesson.validation])

  const idx = chapter.lessonIds.indexOf(lessonId)
  const nextLessonId = chapter.lessonIds[idx + 1]

  return (
    <div>
      <div className="page" style={{ maxWidth: 1120 }}>
        <PageHead
          title={lesson.title}
          crumbs={[
            { to: '/chapitres', label: 'Chapitres' },
            { to: `/chapitre/${chapter.id}`, label: `${chapter.number} ${chapter.title}` },
          ]}
        >
          <div className="row">
            <StatusBadge status={status} />
            <OriginBadge origin={lesson.origin} />
            <span className="small muted">{lesson.minutes} min</span>
            {progress?.bestValidation ? <span className="small muted">Meilleure validation : {Math.round(progress.bestValidation * 100)} %</span> : null}
          </div>
          <div className="stack" style={{ gap: 2, marginTop: 6 }}>
            {lesson.sources.map((src, i) => (
              <SourceLabel key={i} source={src} />
            ))}
          </div>
        </PageHead>
      </div>
      <div className="lesson-layout">
        <nav className="stepper" aria-label="Étapes de la leçon">
          {steps.map((st, i) => (
            <button key={st.type} type="button" className={`${i === cur ? 'current' : ''} ${i < reached || (progress?.step ?? 0) > i ? 'done' : ''}`} disabled={i > reached + 0 && i > (progress?.step ?? 0)} onClick={() => go(i)} aria-current={i === cur ? 'step' : undefined}>
              <span className="dot">{i < reached || (progress?.step ?? 0) > i ? '✓' : i + 1}</span>
              <span className="lbl">{stepLabels[st.type]}</span>
            </button>
          ))}
        </nav>

        <div style={{ minWidth: 0 }}>
          <div className="step-title">
            <span className="step-index">
              {cur + 1}/{steps.length}
            </span>
            <h2 style={{ margin: 0 }}>{stepLabels[step.type]}</h2>
          </div>

          {step.type === 'check' && (
            <p className="muted small">
              Répondez à {nChecks > 1 ? `ces ${nChecks} questions` : 'cette question'} avant de passer à l’entraînement. La correction s’affiche après votre réponse.
            </p>
          )}

          {step.type !== 'practice' && step.type !== 'validation' && step.blocks.map((b, i) => <BlockView key={`${cur}-${i}`} block={b} onCheck={() => setChecksDone((set) => new Set(set).add(i))} />)}

          {step.type === 'practice' && (
            <div className="block">
              <p className="muted">Six exercices de difficulté croissante, avec correction détaillée après chaque réponse. Une nouvelle série est générée à chaque fois.</p>
              <QuizRunner
                exercises={practiceSet}
                mode="learn"
                context="practice"
                onFinish={() => setPracticeDone(true)}
                actions={() => (
                  <>
                    <button className="btn" type="button" onClick={() => go(cur + 1)}>
                      Passer à la validation
                    </button>
                    <button className="btn btn-ghost" type="button" onClick={() => setPracticeRound((r) => r + 1)}>
                      Nouvelle série d’entraînement
                    </button>
                  </>
                )}
              />
            </div>
          )}

          {step.type === 'validation' && (
            <div className="block">
              {valScore === null && (
                <p className="muted">
                  {lesson.validation.count} questions, sans correction avant la fin. Seuil : 80 % pour valider la leçon (90 % pour la maîtrise). Les questions changent à chaque tentative.
                </p>
              )}
              <QuizRunner
                exercises={validationSet}
                mode="exam"
                context="validation"
                threshold={PASS}
                onFinish={(sum) => {
                  setValScore(sum.score)
                  recordValidation(lessonId, sum.score)
                }}
                resultExtra={(sum) =>
                  sum.score >= PASS ? (
                    <p style={{ marginBottom: 0 }}>
                      <b>Leçon validée.</b> {sum.score >= 0.9 ? 'Niveau de maîtrise atteint.' : 'Visez 90 % pour la maîtrise.'} Ses notions entrent dans votre révision espacée.
                    </p>
                  ) : (
                    <p style={{ marginBottom: 0 }}>Revoyez les corrections ci-dessous, puis les étapes de la leçon qui correspondent aux notions les plus faibles.</p>
                  )
                }
                actions={(sum) => (
                  <>
                    {sum.score >= PASS && nextLessonId && (
                      <Link className="btn" to={`/lecon/${nextLessonId}`}>
                        Leçon suivante
                      </Link>
                    )}
                    {sum.score >= PASS && !nextLessonId && !assessmentLockReason({ ...s, lessons: { ...s.lessons, [lessonId]: { ...(s.lessons[lessonId] ?? { startedAt: 0, step: 10, validations: [] }), bestValidation: Math.max(sum.score, progress?.bestValidation ?? 0) } } }, chapter.id) && (
                      <Link className="btn" to={`/evaluation/${chapter.id}`}>
                        Passer l’évaluation du chapitre
                      </Link>
                    )}
                    <button
                      className={sum.score >= PASS ? 'btn btn-ghost' : 'btn'}
                      type="button"
                      onClick={() => {
                        setValScore(null)
                        setValRound((r) => r + 1)
                      }}
                    >
                      Nouvelle tentative
                    </button>
                    {sum.score < PASS && (
                      <button className="btn btn-ghost" type="button" onClick={() => go(0)}>
                        Revoir la leçon
                      </button>
                    )}
                  </>
                )}
              />
            </div>
          )}

          {step.type !== 'validation' && (
            <div className="step-nav">
              <button className="btn btn-ghost" type="button" disabled={cur === 0} onClick={() => go(cur - 1)}>
                <Icon name="arrowLeft" width={18} height={18} /> Précédent
              </button>
              {cur < last && (
                <button className="btn" type="button" disabled={!canLeave(cur)} onClick={() => go(cur + 1)} title={canLeave(cur) ? undefined : 'Terminez d’abord cette étape'}>
                  {stepLabels[steps[cur + 1].type]} <Icon name="arrowRight" width={18} height={18} />
                </button>
              )}
            </div>
          )}
          {!canLeave(cur) && step.type === 'check' && <p className="tiny muted" style={{ textAlign: 'right' }}>Répondez aux questions puis cliquez sur « Valider » pour continuer.</p>}
        </div>
      </div>
    </div>
  )
}
