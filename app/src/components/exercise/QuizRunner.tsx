/** Enchaîne une série de questions (entraînement, validation, évaluation, défi, révision) puis affiche le bilan. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { conceptById } from '../../content/concepts'
import type { Exercise } from '../../content/types'
import type { AttemptContext } from '../../engine/learning/types'
import { Progress } from '../ui/Badges'
import { Icon } from '../ui/Icon'
import { Rich } from '../ui/Rich'
import { ExerciseView, MistakeHelp, type ExerciseResult } from './ExerciseView'

export interface QuizSummary {
  score: number
  correct: number
  total: number
  results: ExerciseResult[]
  perConcept: Record<string, { correct: number; total: number }>
}

export function summarize(exercises: Exercise[], results: ExerciseResult[]): QuizSummary {
  const perConcept: QuizSummary['perConcept'] = {}
  exercises.forEach((ex, i) => {
    const r = results[i]
    if (!r) return
    for (const c of ex.concepts) {
      const pc = (perConcept[c] ??= { correct: 0, total: 0 })
      pc.total++
      pc.correct += r.score
    }
  })
  const total = exercises.length
  const correct = results.reduce((a, r) => a + r.score, 0)
  return { score: total ? correct / total : 0, correct, total, results, perConcept }
}

interface Props {
  exercises: Exercise[]
  mode: 'learn' | 'exam'
  context: AttemptContext
  title?: ReactNode
  /** seuil de réussite affiché dans le bilan */
  threshold?: number
  onFinish?: (s: QuizSummary) => void
  /** actions sous le bilan */
  actions?: (s: QuizSummary) => ReactNode
  /** contenu du bilan au-dessus de la revue */
  resultExtra?: (s: QuizSummary) => ReactNode
}

export function QuizRunner({ exercises, mode, context, title, threshold, onFinish, actions, resultExtra }: Props) {
  const [i, setI] = useState(0)
  const [results, setResults] = useState<ExerciseResult[]>([])
  const finished = results.length === exercises.length && exercises.length > 0
  const summary = useMemo(() => summarize(exercises, results), [exercises, results])
  const sent = useRef(false)
  const top = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setI(0)
    setResults([])
    sent.current = false
  }, [exercises])

  useEffect(() => {
    if (finished && !sent.current) {
      sent.current = true
      onFinish?.(summary)
    }
  }, [finished, summary, onFinish])

  useEffect(() => {
    top.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [i, finished])

  if (!exercises.length) return <p className="empty">Aucune question disponible pour cette série.</p>

  if (finished) return <QuizResults exercises={exercises} summary={summary} threshold={threshold} actions={actions?.(summary)} extra={resultExtra?.(summary)} />

  const ex = exercises[i]
  return (
    <div ref={top}>
      <div className="quiz-head">
        {title && <div style={{ fontWeight: 700 }}>{title}</div>}
        <Progress value={results.length / exercises.length} label="Progression dans la série" />
        <span className="small muted" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {Math.min(i + 1, exercises.length)} / {exercises.length}
        </span>
      </div>
      {mode === 'exam' && <p className="small muted" style={{ marginTop: -6 }}>Évaluation : les corrections s’affichent à la fin de la série.</p>}
      <ExerciseView
        key={`${ex.id}-${i}`}
        ex={ex}
        mode={mode}
        context={context}
        onDone={(r) => {
          setResults((rs) => [...rs, r])
          setI((k) => k + 1)
        }}
        doneLabel={i + 1 < exercises.length ? 'Question suivante' : 'Voir le bilan'}
      />
    </div>
  )
}

export function QuizResults({ exercises, summary, threshold, actions, extra }: { exercises: Exercise[]; summary: QuizSummary; threshold?: number; actions?: ReactNode; extra?: ReactNode }) {
  const passed = threshold === undefined || summary.score >= threshold - 1e-9
  const [open, setOpen] = useState<number | null>(null)
  const weakest = Object.entries(summary.perConcept)
    .map(([c, v]) => ({ c, acc: v.correct / v.total, ...v }))
    .sort((a, b) => a.acc - b.acc)
  return (
    <div className="stack" style={{ gap: 20 }}>
      <div className="card" style={{ borderTop: `4px solid ${passed ? 'var(--teal)' : 'var(--coral)'}` }}>
        <div className="row" style={{ alignItems: 'flex-end', gap: 20 }}>
          <div className="score-big" style={{ color: passed ? 'var(--teal)' : 'var(--coral)' }}>{Math.round(summary.score * 100)} %</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>
              {Number(summary.correct.toFixed(2))} / {summary.total} réussies
            </div>
            {threshold !== undefined && (
              <div className="small muted">
                {passed ? `Seuil de ${Math.round(threshold * 100)} % atteint.` : `Seuil requis : ${Math.round(threshold * 100)} %. Une nouvelle série, avec d’autres questions, vous attend.`}
              </div>
            )}
          </div>
        </div>
        {extra}
        {actions && <div className="row mt">{actions}</div>}
      </div>

      {weakest.length > 0 && (
        <div className="card">
          <h3>Par notion</h3>
          <div className="stack" style={{ gap: 10 }}>
            {weakest.map((w) => (
              <div key={w.c} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(80px, 160px) 48px', gap: 12, alignItems: 'center' }}>
                <span className="small">{conceptById[w.c]?.label ?? w.c}</span>
                <Progress value={w.acc} tone={w.acc >= 0.8 ? 'teal' : w.acc >= 0.6 ? 'saffron' : undefined} label={conceptById[w.c]?.label} />
                <span className="small" style={{ textAlign: 'right' }}>
                  {Math.round(w.acc * 100)} %
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3>Revue des questions</h3>
        <div className="list">
          {exercises.map((ex, k) => {
            const r = summary.results[k]
            const ok = r?.correct
            return (
              <div key={k} style={{ borderBottom: '1px solid var(--line)' }}>
                <button type="button" className="list-row" style={{ width: '100%', border: 0, background: 'transparent', cursor: 'pointer', textAlign: 'left' }} aria-expanded={open === k} onClick={() => setOpen(open === k ? null : k)}>
                  <Icon name={ok ? 'check' : 'x'} width={20} height={20} style={{ color: ok ? 'var(--teal)' : 'var(--coral)', flex: 'none' }} />
                  <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <Rich md={ex.prompt.split('\n')[0].slice(0, 140)} inline />
                  </span>
                  <span className="small muted">{open === k ? 'Masquer' : 'Voir la correction'}</span>
                </button>
                {open === k && (
                  <div style={{ padding: '0 16px 16px 50px' }}>
                    <Rich md={ex.prompt} />
                    {r && <p className="small">Votre réponse : <b>{r.answer || '—'}</b></p>}
                    {ex.options && (
                      <p className="small">
                        Bonne(s) réponse(s) : {ex.options.filter((o) => o.correct).map((o, j) => <span key={j}><Rich md={o.text} inline />{j ? '' : ' '}</span>)}
                      </p>
                    )}
                    {ex.answer && <p className="small">Valeur attendue : <b>{String(Number(ex.answer.value.toFixed(6))).replace('.', ',')}</b></p>}
                    {ex.blanks && <p className="small">Cases : {ex.blanks.map((b) => `${b.id} = ${b.answer}`).join(' ; ')}</p>}
                    <div className="solution">
                      <Rich md={ex.solution} />
                    </div>
                    {r && !r.correct && <MistakeHelp tags={r.errorTags} lessonId={ex.lessonId} />}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
