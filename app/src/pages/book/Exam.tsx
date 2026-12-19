/** Mini-examens et examen blanc : avec corrections au fil de l'eau, ou en temps réel comme le jour J. */
import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { chapters, examById, exams } from '../../book'
import type { Exam, Question } from '../../book/parse'
import { Md } from '../../components/book/Md'
import { fieldOk, NumInputs, Reveal } from '../../components/book/Quiz'
import { PageHead } from '../../components/Layout'
import { Icon } from '../../components/ui/Icon'
import { useStore, type ExamRun } from '../../store/useStore'

const fr = (x: number) => x.toLocaleString('fr-FR', { maximumFractionDigits: 2 })
const questionsOf = (e: Exam) => e.exercises.flatMap((x) => x.questions)
const pts = (q: Question) => q.points ?? 1
const allRight = (q: Question, values?: string[]) => !!q.fields && q.fields.every((f, i) => fieldOk(f, values?.[i] ?? ''))
export const examScore = (e: Exam, run: ExamRun) => {
  const sum = questionsOf(e).reduce((s, q) => s + (run.marks[q.id] ?? 0), 0)
  return Math.round((sum / e.total) * 20 * 4) / 4
}

export function ExamList() {
  const book = useStore((s) => s.book)
  return (
    <div className="page-narrow">
      <PageHead title="Examens">
        <p>Écris d’abord ta réponse sur papier, comme le jour J. Compare ensuite avec le corrigé et note-toi honnêtement.</p>
      </PageHead>
      <div className="list exam-list">
        {[...exams].reverse().sort((a, b) => (a.chapter === 0 ? -1 : b.chapter === 0 ? 1 : a.chapter - b.chapter)).map((e) => (
          <Link key={e.id} to={`/examen/${e.id}`} className="list-row" style={{ '--ch': chapters[e.chapter].color } as React.CSSProperties}>
            <span className="exam-dot">{e.chapter || 20}</span>
            <span style={{ flex: 1 }}>
              <b>{e.title}</b>
              <br />
              <span className="small muted">
                {e.minutes} min, {questionsOf(e).length} questions
              </span>
            </span>
            <span className="small muted">{book.best[e.id] !== undefined ? `${fr(book.best[e.id])} / 20` : book.runs[e.id] ? 'en cours' : ''}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

function Clock({ run, minutes, onEnd }: { run: ExamRun; minutes: number; onEnd: () => void }) {
  const [now, setNow] = useState(Date.now)
  const left = Math.max(0, Math.ceil((run.startedAt + minutes * 60_000 - now) / 1000))
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    if (left === 0) onEnd()
  }, [left, onEnd])
  const h = Math.floor(left / 3600)
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    <span className="exam-clock" role="timer" data-low={left < 300 || undefined}>
      {h > 0 && `${h} h `}
      {pad(Math.floor((left % 3600) / 60))} min {pad(left % 60)}
    </span>
  )
}

function QuestionRow({ q, n, run, open, patch }: { q: Question; n: number; run: ExamRun; open: boolean; patch: (f: (r: ExamRun) => Partial<ExamRun>) => void }) {
  const [checked, setChecked] = useState(false)
  const shown = run.shown.includes(q.id) || !!run.submittedAt
  const values = run.inputs[q.id] ?? []
  const mark = run.marks[q.id]
  const setMark = (m: number) => patch((r) => ({ marks: { ...r.marks, [q.id]: m } }))
  return (
    <li className="exam-q">
      <div className="exam-q-text">
        <span className="exam-q-n">{n}</span>
        <div>
          <Md md={q.text} />
        </div>
        {q.points !== undefined && <span className="exam-pts">{fr(q.points)} pt{q.points >= 2 ? 's' : ''}</span>}
      </div>
      {q.fields && (
        <NumInputs
          fields={q.fields}
          values={values}
          checked={shown || (open && checked)}
          disabled={!!run.submittedAt}
          onChange={(v) => {
            setChecked(false)
            patch((r) => ({ inputs: { ...r.inputs, [q.id]: v } }))
          }}
          onEnter={() => open && setChecked(true)}
        />
      )}
      {open && !shown && (
        <div className="bk-q-actions">
          {q.fields && (
            <button type="button" className="btn btn-sm" disabled={!values.some((v) => v.trim())} onClick={() => setChecked(true)}>
              Vérifier mes nombres
            </button>
          )}
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => patch((r) => ({ shown: [...r.shown, q.id], marks: allRight(q, values) ? { ...r.marks, [q.id]: r.marks[q.id] ?? pts(q) } : r.marks }))}
          >
            Voir la correction
          </button>
        </div>
      )}
      <Reveal show={shown}>
        <div className="bk-answer exam-answer">
          <b>Corrigé</b>
          <Md md={q.answer} />
          <div className="exam-mark" role="group" aria-label={`Note pour la question ${n}`}>
            <span>Ta réponse :</span>
            {(
              [
                ['fausse', 0],
                ['à moitié juste', pts(q) / 2],
                ['juste', pts(q)],
              ] as const
            ).map(([label, v]) => (
              <button key={label} type="button" aria-pressed={mark === v} onClick={() => setMark(v)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </li>
  )
}

export function ExamPage() {
  const { id = '' } = useParams()
  const exam = examById(id)
  if (!exam) return <Navigate to="/examens" replace />
  return <Runner key={id} exam={exam} />
}

function Runner({ exam }: { exam: Exam }) {
  const run = useStore((s) => s.book.runs[exam.id]) as ExamRun | undefined
  const best = useStore((s) => s.book.best[exam.id]) as number | undefined
  const update = useStore((s) => s.updateBook)
  const [confirm, setConfirm] = useState<'rendre' | 'refaire' | null>(null)
  const qs = questionsOf(exam)

  const patch = (f: (r: ExamRun) => Partial<ExamRun>) =>
    update((b) => {
      const cur = b.runs[exam.id]
      if (!cur) return {}
      const r = { ...cur, ...f(cur) }
      const complete = qs.every((q) => r.marks[q.id] !== undefined)
      return { runs: { ...b.runs, [exam.id]: r }, ...(complete && { best: { ...b.best, [exam.id]: Math.max(b.best[exam.id] ?? 0, examScore(exam, r)) } }) }
    })
  const start = (timed: boolean) => update((b) => ({ runs: { ...b.runs, [exam.id]: { timed, startedAt: Date.now(), inputs: {}, marks: {}, shown: [] } } }))
  const submit = () => {
    setConfirm(null)
    patch((r) => (r.submittedAt ? {} : { submittedAt: Date.now(), marks: { ...r.marks, ...Object.fromEntries(qs.filter((q) => allRight(q, r.inputs[q.id])).map((q) => [q.id, pts(q)])) } }))
  }
  const restart = () => {
    setConfirm(null)
    update((b) => {
      const runs = { ...b.runs }
      delete runs[exam.id]
      return { runs }
    })
    window.scrollTo(0, 0)
  }

  const ch = chapters[exam.chapter]
  const crumbs = [{ to: '/examens', label: 'Examens' }]
  if (!run)
    return (
      <div className="page-narrow" style={{ '--ch': ch.color } as React.CSSProperties}>
        <PageHead title={exam.title} crumbs={crumbs}>
          <p>
            {exam.minutes >= 120 ? '2 heures' : `${exam.minutes} minutes`}, {exam.exercises.length} exercices, {qs.length} questions. Prends une feuille, une calculatrice et de quoi écrire.
            {best !== undefined && ` Ta meilleure note : ${fr(best)} / 20.`}
          </p>
        </PageHead>
        <div className="exam-modes">
          <button type="button" onClick={() => start(true)}>
            <b>Conditions d’examen</b>
            <span>Le chrono tourne. Les corrigés s’ouvrent quand tu rends ta copie.</span>
          </button>
          <button type="button" onClick={() => start(false)}>
            <b>À mon rythme</b>
            <span>Pas de chrono. Tu ouvres le corrigé d’une question quand tu veux.</span>
          </button>
        </div>
        {exam.id === 'blanc' && (
          <ul className="exam-scale">
            {exam.exercises.map((e) => (
              <li key={e.title}>
                <span>{e.title}</span>
                <b>{fr(e.questions.reduce((s, q) => s + pts(q), 0))} points</b>
              </li>
            ))}
          </ul>
        )}
      </div>
    )

  const open = !run.timed || !!run.submittedAt
  const marked = qs.filter((q) => run.marks[q.id] !== undefined).length
  const score = examScore(exam, run)
  return (
    <div className="page-narrow exam" style={{ '--ch': ch.color } as React.CSSProperties}>
      <PageHead title={exam.title} crumbs={crumbs} />
      <div className="exam-bar">
        {open ? (
          <span aria-live="polite">
            <b className="exam-score">{fr(score)} / 20</b>{' '}
            <span className="small muted">
              {marked < qs.length ? `${marked} question${marked > 1 ? 's' : ''} notée${marked > 1 ? 's' : ''} sur ${qs.length}` : 'copie entièrement notée'}
            </span>
          </span>
        ) : (
          <Clock run={run} minutes={exam.minutes} onEnd={submit} />
        )}
        <span className="spacer" />
        {confirm ? (
          <>
            <span className="small">{confirm === 'rendre' ? 'Rendre ta copie ?' : 'Effacer tes réponses et recommencer ?'}</span>
            <button type="button" className="btn btn-sm" onClick={confirm === 'rendre' ? submit : restart}>
              {confirm === 'rendre' ? 'Rendre' : 'Recommencer'}
            </button>
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => setConfirm(null)}>
              Annuler
            </button>
          </>
        ) : open ? (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirm('refaire')}>
            <Icon name="refresh" width={16} height={16} /> Recommencer
          </button>
        ) : (
          <button type="button" className="btn btn-sm" onClick={() => setConfirm('rendre')}>
            Rendre la copie
          </button>
        )}
      </div>
      {run.submittedAt && marked < qs.length && <p className="fig-say">Copie rendue. Les réponses numériques justes sont déjà notées : compare le reste avec le corrigé et note chaque question.</p>}
      {exam.exercises.map((e) => (
        <section key={e.title} className="exam-ex">
          <h2>{e.title}</h2>
          {e.statement && <Md md={e.statement} />}
          <ol>
            {e.questions.map((q, i) => (
              <QuestionRow key={q.id} q={q} n={i + 1} run={run} open={open} patch={patch} />
            ))}
          </ol>
        </section>
      ))}
      {!open && (
        <button type="button" className="btn btn-lg" onClick={submit}>
          Rendre la copie et voir le corrigé
        </button>
      )}
      {open && marked === qs.length && (
        <div className="exam-end">
          <b>{fr(score)} / 20</b>
          <p>
            {score >= 16 ? 'Tu es prêt sur ces notions.' : score >= 10 ? 'La base est là. Reprends les questions ratées, puis refais le sujet dans deux jours.' : 'Relis les fiches résumés, puis les exemples corrigés, et recommence à ton rythme.'}
          </p>
          <div className="row">
            {exam.chapter > 0 ? (
              <Link to={`/cours/${exam.chapter}`} className="btn btn-ghost">
                Revenir au chapitre {exam.chapter}
              </Link>
            ) : (
              <Link to="/definitions" className="btn btn-ghost">
                Réciter les définitions
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
