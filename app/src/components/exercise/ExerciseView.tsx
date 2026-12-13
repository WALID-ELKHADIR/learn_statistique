/**
 * Lecteur d'exercice — gère les 11 types.
 * Règles strictes : la solution n'apparaît qu'après une tentative ; une seule tentative est comptée ;
 * en mode « examen » aucune correction n'est montrée avant la fin de la série.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { conceptById } from '../../content/concepts'
import { describeErrorTag, errorTagLabel } from '../../content/errorTags'
import { lessonById } from '../../content/lessons'
import type { Exercise, ExerciseType } from '../../content/types'
import { gradeChoice, gradeComplete, gradeNumeric, type Grade } from '../../engine/learning/grading'
import type { AttemptContext } from '../../engine/learning/types'
import { useStore } from '../../store/useStore'
import { OriginBadge, SourceLabel } from '../ui/Badges'
import { Icon } from '../ui/Icon'
import { Rich, texToHtml } from '../ui/Rich'
import { Viz } from '../viz/Viz'

export const typeLabel: Record<ExerciseType, string> = {
  qcm: 'QCM',
  multi: 'Choix multiples',
  numeric: 'Calcul numérique',
  formula: 'Choisir la formule',
  method: 'Choisir la méthode',
  steps: 'Résolution guidée',
  interpret: 'Interprétation',
  mistake: 'Trouver l’erreur',
  graph: 'Lecture de graphique',
  complete: 'Compléter la formule',
  problem: 'Problème',
}

export interface ExerciseResult {
  correct: boolean
  score: number
  errorTags: string[]
  /** réponse donnée (pour la revue) */
  answer: string
}

const letters = 'ABCDEFGH'

// ------------------------------------------------------------------ saisie d'une question simple

interface AtomicProps {
  ex: Exercise
  locked: boolean
  grade: (Grade & { perBlank?: Record<string, boolean> }) | null
  reveal: boolean
  onSubmit: (g: Grade & { perBlank?: Record<string, boolean> }, answer: string) => void
  submitLabel: string
}

function AtomicInput({ ex, locked, grade, reveal, onSubmit, submitLabel }: AtomicProps) {
  const [sel, setSel] = useState<string[]>([])
  const [num, setNum] = useState('')
  const [blanks, setBlanks] = useState<Record<string, string>>({})
  const [warn, setWarn] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setSel([])
    setNum('')
    setBlanks({})
    setWarn(null)
  }, [ex.id])

  const isChoice = !!ex.options
  const multi = ex.type === 'multi'

  const submit = () => {
    if (locked) return
    if (ex.answer) {
      const g = gradeNumeric(ex, num)
      if (g.invalid) {
        setWarn(g.feedback ?? 'Réponse non reconnue.')
        inputRef.current?.focus()
        return
      }
      onSubmit(g, num)
    } else if (ex.blanks) {
      if (ex.blanks.some((b) => !blanks[b.id])) {
        setWarn('Complétez toutes les cases avant de valider.')
        return
      }
      onSubmit(gradeComplete(ex, blanks), ex.blanks.map((b) => blanks[b.id]).join(' | '))
    } else if (isChoice) {
      if (!sel.length) {
        setWarn('Choisissez une réponse.')
        return
      }
      onSubmit(gradeChoice(ex, sel), sel.map((id) => letters[ex.options!.findIndex((o) => o.id === id)]).join(', '))
    }
    setWarn(null)
  }

  // raccourcis clavier : A-H pour choisir, Entrée pour valider
  useEffect(() => {
    if (locked || !isChoice) return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return
      const i = letters.indexOf(e.key.toUpperCase())
      if (i >= 0 && i < (ex.options?.length ?? 0) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const id = ex.options![i].id
        setSel((s) => (multi ? (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]) : [id]))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [locked, isChoice, multi, ex.options])

  return (
    <div>
      {isChoice && (
        <div className="options" role={multi ? 'group' : 'radiogroup'} aria-label="Réponses possibles">
          {multi && !locked && <p className="small muted" style={{ margin: 0 }}>Plusieurs réponses possibles.</p>}
          {ex.options!.map((o, i) => {
            const picked = sel.includes(o.id)
            const cls = reveal ? (o.correct ? 'is-correct' : picked ? 'is-wrong' : '') : ''
            return (
              <button
                key={o.id}
                type="button"
                className={`option ${cls}`}
                role={multi ? 'checkbox' : 'radio'}
                aria-checked={picked}
                aria-pressed={picked}
                disabled={locked}
                onClick={() => setSel((s) => (multi ? (s.includes(o.id) ? s.filter((x) => x !== o.id) : [...s, o.id]) : [o.id]))}
              >
                <span className="key">{letters[i]}</span>
                <span style={{ flex: 1 }}>
                  <Rich md={o.text} inline />
                </span>
                {reveal && o.correct && <Icon name="check" width={20} height={20} style={{ color: 'var(--teal)', flex: 'none' }} />}
                {reveal && picked && !o.correct && <Icon name="x" width={20} height={20} style={{ color: 'var(--coral)', flex: 'none' }} />}
              </button>
            )
          })}
        </div>
      )}

      {ex.answer && (
        <div className="numeric-row">
          <input
            ref={inputRef}
            className="input"
            inputMode="decimal"
            aria-label="Votre réponse numérique"
            placeholder="ex. 0,375"
            value={num}
            disabled={locked}
            onChange={(e) => setNum(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            style={reveal ? { borderColor: grade?.correct ? 'var(--teal)' : 'var(--coral)' } : undefined}
          />
          {ex.answer.unit && <span className="muted">{ex.answer.unit}</span>}
          <span className="tiny muted">Virgule ou point acceptés ; fractions (3/8) et % aussi.</span>
        </div>
      )}

      {ex.blanks && ex.template && <CompleteTemplate ex={ex} values={blanks} onChange={(id, v) => setBlanks((b) => ({ ...b, [id]: v }))} locked={locked} perBlank={reveal ? grade?.perBlank : undefined} />}

      {warn && (
        <p className="small" role="alert" style={{ color: 'var(--coral)', margin: '8px 0 0' }}>
          {warn}
        </p>
      )}
      {!locked && (
        <div className="row mt">
          <button className="btn" type="button" onClick={submit}>
            {submitLabel}
          </button>
          {isChoice && <span className="tiny muted">Touches {letters.slice(0, ex.options!.length).split('').join(', ')} pour choisir</span>}
        </div>
      )}
    </div>
  )
}

/** formule avec cases à compléter : le template contient \boxed{?id} */
function CompleteTemplate({ ex, values, onChange, locked, perBlank }: { ex: Exercise; values: Record<string, string>; onChange: (id: string, v: string) => void; locked: boolean; perBlank?: Record<string, boolean> }) {
  const parts = useMemo(() => ex.template!.split(/(\\boxed\{\?[a-z0-9]+\})/i), [ex.template])
  return (
    <div className="card-flat" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4, fontSize: '1.1rem' }}>
      {parts.map((p, i) => {
        const m = p.match(/^\\boxed\{\?([a-z0-9]+)\}$/i)
        if (!m) return p.trim() ? <span key={i} dangerouslySetInnerHTML={{ __html: texToHtml(p) }} /> : null
        const b = ex.blanks!.find((x) => x.id === m[1])
        if (!b) return null
        const state = perBlank ? (perBlank[b.id] ? 'var(--teal)' : 'var(--coral)') : undefined
        return (
          <select key={i} className="select blank-select" aria-label={`Case ${b.id}`} value={values[b.id] ?? ''} disabled={locked} onChange={(e) => onChange(b.id, e.target.value)} style={state ? { borderColor: state, borderWidth: 2 } : undefined}>
            <option value="">?</option>
            {b.options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        )
      })}
      {perBlank &&
        ex.blanks!.some((b) => !perBlank[b.id]) &&
        ex.blanks!.map((b) => (
          <span key={b.id} className="tiny" style={{ width: '100%' }}>
            Case {b.id} : réponse attendue <b>{b.answer}</b>
          </span>
        ))}
    </div>
  )
}

// ------------------------------------------------------------------ retour après correction

export function MistakeHelp({ tags, lessonId }: { tags: string[]; lessonId?: string }) {
  const info = tags.map((t) => ({ t, i: describeErrorTag(t) }))
  const lesson = lessonId ? lessonById(lessonId) : undefined
  return (
    <div className="stack" style={{ gap: 8, marginTop: 10 }}>
      {info.map(({ t, i }) =>
        i ? (
          <div key={t} className="small">
            <b>Erreur repérée : {i.label}.</b> <Rich md={i.explanation} inline />
          </div>
        ) : (
          <div key={t} className="small">
            <b>Point à retravailler : {errorTagLabel(t)}.</b>
          </div>
        ),
      )}
      {lesson && (
        <Link to={`/lecon/${lesson.id}`} className="btn btn-quiet btn-sm" style={{ alignSelf: 'flex-start', whiteSpace: 'normal', textAlign: 'left' }}>
          <Icon name="book" width={16} height={16} /> Revoir la leçon « {lesson.title} »
        </Link>
      )}
    </div>
  )
}

function Feedback({ ex, grade, showSolution = true }: { ex: Exercise; grade: Grade; showSolution?: boolean }) {
  const lessonId = ex.lessonId ?? (grade.errorTags[0] ? describeErrorTag(grade.errorTags[0])?.lessonId : undefined) ?? conceptById[ex.concepts[0]]?.lessonId
  return (
    <div className={`feedback ${grade.correct ? 'ok' : 'ko'}`} role="status">
      <h4>{grade.correct ? 'Correct.' : 'Pas tout à fait.'}</h4>
      {grade.feedback && <Rich md={grade.feedback} />}
      {!grade.correct && ex.answer && (
        <p className="small" style={{ margin: '4px 0 0' }}>
          Réponse attendue : <b>{String(Number(ex.answer.value.toFixed(6))).replace('.', ',')}</b>
          {ex.answer.unit ? ` ${ex.answer.unit}` : ''} (tolérance ± {String(ex.answer.tolerance).replace('.', ',')})
        </p>
      )}
      {!grade.correct && <MistakeHelp tags={grade.errorTags} lessonId={lessonId} />}
      {showSolution && (
        <div className="solution">
          <b className="small">Raisonnement</b>
          <Rich md={ex.solution} />
        </div>
      )}
    </div>
  )
}

// ------------------------------------------------------------------ exercice complet

export interface ExerciseViewProps {
  ex: Exercise
  mode: 'learn' | 'exam'
  context: AttemptContext
  /** ne pas enregistrer la tentative (aperçu) */
  noRecord?: boolean
  onDone: (r: ExerciseResult) => void
  doneLabel?: string
  header?: React.ReactNode
  /** pour les exercices du professeur : enregistrer chaque sous-question */
  onPart?: (partId: string, correct: boolean) => void
}

export function ExerciseView({ ex, mode, context, noRecord, onDone, doneLabel = 'Continuer', header, onPart }: ExerciseViewProps) {
  const recordAttempt = useStore((s) => s.recordAttempt)
  const start = useRef(Date.now())
  const parts = ex.parts ?? null

  const [grade, setGrade] = useState<(Grade & { perBlank?: Record<string, boolean> }) | null>(null)
  const [answer, setAnswer] = useState('')
  const [partIdx, setPartIdx] = useState(0)
  const [partGrades, setPartGrades] = useState<Grade[]>([])

  useEffect(() => {
    start.current = Date.now()
    setGrade(null)
    setAnswer('')
    setPartIdx(0)
    setPartGrades([])
  }, [ex.id])

  const record = (correct: boolean, errorTags: string[], target: Exercise = ex) => {
    if (noRecord) return
    recordAttempt({
      exerciseId: target.id,
      generatorId: ex.id.split('#')[0],
      lessonId: target.lessonId ?? ex.lessonId,
      concepts: target.concepts.length ? target.concepts : ex.concepts,
      correct,
      errorTags,
      context,
      difficulty: target.difficulty ?? ex.difficulty,
      timeMs: Date.now() - start.current,
    })
  }

  const finish = (g: Grade, ans: string, score: number) => {
    const r: ExerciseResult = { correct: g.correct, score, errorTags: g.errorTags, answer: ans }
    if (mode === 'exam') onDone(r)
  }

  // --- question simple
  if (!parts) {
    const locked = !!grade
    return (
      <article className="exercise">
        <Meta ex={ex} header={header} />
        <ExerciseBody ex={ex} />
        <AtomicInput
          ex={ex}
          locked={locked}
          grade={grade}
          reveal={locked && mode === 'learn'}
          submitLabel={mode === 'exam' ? 'Valider la réponse' : 'Vérifier'}
          onSubmit={(g, ans) => {
            setGrade(g)
            setAnswer(ans)
            record(g.correct, g.errorTags)
            finish(g, ans, g.correct ? 1 : 0)
          }}
        />
        {grade && mode === 'learn' && (
          <>
            <Feedback ex={ex} grade={grade} />
            <div className="row mt">
              <button className="btn" type="button" autoFocus onClick={() => onDone({ correct: grade.correct, score: grade.correct ? 1 : 0, errorTags: grade.errorTags, answer })}>
                {doneLabel}
              </button>
            </div>
          </>
        )}
      </article>
    )
  }

  // --- résolution par étapes : chaque sous-question est validée avant de passer à la suivante
  const allDone = partGrades.length === parts.length
  const nCorrect = partGrades.filter((g) => g.correct).length
  const overall: Grade = { correct: allDone && nCorrect === parts.length, errorTags: partGrades.flatMap((g) => g.errorTags) }
  return (
    <article className="exercise">
      <Meta ex={ex} header={header} />
      <ExerciseBody ex={ex} />
      <div className="parts">
        {parts.map((p, i) => {
          if (i > partIdx) return null
          const g = partGrades[i]
          return (
            <section key={p.id} className={`part ${i === partIdx && !g ? 'active' : g ? 'done' : ''}`} aria-label={`Étape ${i + 1}`}>
              <div className="small muted" style={{ marginBottom: 4 }}>
                Étape {i + 1} sur {parts.length}
                {p.origin !== ex.origin && (
                  <span style={{ marginLeft: 8 }}>
                    <OriginBadge origin={p.origin} short />
                  </span>
                )}
              </div>
              <ExerciseBody ex={p} small />
              <AtomicInput
                ex={p}
                locked={!!g}
                grade={g ?? null}
                reveal={!!g && mode === 'learn'}
                submitLabel={mode === 'exam' ? 'Valider cette étape' : 'Vérifier cette étape'}
                onSubmit={(pg) => {
                  const next = [...partGrades, pg]
                  setPartGrades(next)
                  onPart?.(p.id, pg.correct)
                  if (context === 'professor') record(pg.correct, pg.errorTags, p)
                  if (next.length === parts.length) {
                    const ok = next.every((x) => x.correct)
                    const tags = next.flatMap((x) => x.errorTags)
                    if (context !== 'professor') record(ok, tags)
                    if (mode === 'exam') onDone({ correct: ok, score: next.filter((x) => x.correct).length / parts.length, errorTags: tags, answer: `${next.filter((x) => x.correct).length}/${parts.length} étapes` })
                  }
                }}
              />
              {g && mode === 'learn' && (
                <>
                  <Feedback ex={p} grade={g} />
                  {i === partIdx && i + 1 < parts.length && (
                    <div className="row mt">
                      <button className="btn btn-sm" type="button" autoFocus onClick={() => setPartIdx(i + 1)}>
                        Étape suivante
                      </button>
                    </div>
                  )}
                </>
              )}
              {g && mode === 'exam' && i === partIdx && i + 1 < parts.length && (
                <div className="row mt">
                  <button className="btn btn-sm" type="button" onClick={() => setPartIdx(i + 1)}>
                    Étape suivante
                  </button>
                </div>
              )}
            </section>
          )
        })}
      </div>
      {allDone && mode === 'learn' && (
        <div className={`feedback ${overall.correct ? 'ok' : 'ko'}`}>
          <h4>
            {nCorrect}/{parts.length} étapes réussies
          </h4>
          <div className="solution">
            <b className="small">Synthèse</b>
            <Rich md={ex.solution} />
          </div>
          <div className="row mt">
            <button className="btn" type="button" onClick={() => onDone({ correct: overall.correct, score: nCorrect / parts.length, errorTags: overall.errorTags, answer: `${nCorrect}/${parts.length} étapes` })}>
              {doneLabel}
            </button>
          </div>
        </div>
      )}
    </article>
  )
}

function Meta({ ex, header }: { ex: Exercise; header?: React.ReactNode }) {
  return (
    <div className="exercise-meta">
      {header}
      <span className="badge badge-neutral">{typeLabel[ex.type]}</span>
      <OriginBadge origin={ex.origin} short />
      <span className="tiny muted" title="Difficulté">
        {'●'.repeat(ex.difficulty)}
        {'○'.repeat(3 - ex.difficulty)} difficulté
      </span>
      {ex.source && <SourceLabel source={ex.source} />}
    </div>
  )
}

function ExerciseBody({ ex, small }: { ex: Exercise; small?: boolean }) {
  return (
    <>
      {ex.knowledge && ex.knowledge.length > 0 && (
        <div className="knowledge">
          À mobiliser : <Rich md={ex.knowledge.join(' ; ')} inline />
        </div>
      )}
      <div className="prompt" style={small ? { fontSize: '1rem', marginBottom: 10 } : undefined}>
        <Rich md={ex.prompt} />
      </div>
      {ex.viz && (
        <div style={{ marginBottom: 16 }}>
          <Viz spec={ex.viz} />
        </div>
      )}
    </>
  )
}
