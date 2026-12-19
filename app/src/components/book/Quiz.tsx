/** Questions rapides du cours. La correction n'apparaît jamais avant une tentative. */
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import type { NumField, Question } from '../../book/parse'
import { parseNumber } from '../../engine/learning/grading'
import { useStore } from '../../store/useStore'
import { Icon } from '../ui/Icon'
import { Inline, Md } from './Md'

/** Tolérance de saisie ; « 45 » ou « 45 % » sont acceptés pour 0,45. */
export function fieldOk(f: NumField, raw: string): boolean {
  const v = parseNumber(raw)
  if (v === null) return false
  const near = (x: number) => Math.abs(x - f.value) <= f.tol + 1e-9
  return near(v) || (Math.abs(f.value) < 1 && f.value !== 0 && Math.abs(v) > 1 && Math.abs(v / 100 - f.value) <= Math.max(f.tol, 0.0005) + 1e-9)
}

export function NumInputs({ fields, values, onChange, checked, disabled, onEnter }: { fields: NumField[]; values: string[]; onChange: (v: string[]) => void; checked?: boolean; disabled?: boolean; onEnter?: () => void }) {
  const id = useId()
  return (
    <div className="bk-fields">
      {fields.map((f, i) => {
        const ok = checked && values[i]?.trim() ? fieldOk(f, values[i]) : undefined
        return (
          <div key={i} className="bk-field" data-ok={ok}>
            <label htmlFor={`${id}${i}`}>
              <Inline md={f.label} />
            </label>
            <span className="bk-eq">=</span>
            <input
              id={`${id}${i}`}
              inputMode="text"
              autoComplete="off"
              value={values[i] ?? ''}
              disabled={disabled}
              aria-invalid={ok === false}
              onChange={(e) => {
                const next = fields.map((_, j) => values[j] ?? '')
                next[i] = e.target.value
                onChange(next)
              }}
              onKeyDown={(e) => e.key === 'Enter' && onEnter?.()}
            />
            {ok !== undefined && <Icon name={ok ? 'check' : 'x'} width={18} height={18} aria-label={ok ? 'juste' : 'faux'} />}
          </div>
        )
      })}
    </div>
  )
}

export function Reveal({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }} style={{ overflow: 'hidden' }}>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function QuizItem({ q, n }: { q: Question; n: number }) {
  const first = useStore((s) => s.book.quiz[q.id])
  const update = useStore((s) => s.updateBook)
  const [picked, setPicked] = useState<number | null>(null)
  const [values, setValues] = useState<string[]>([])
  const [checked, setChecked] = useState(false)
  const [shown, setShown] = useState(false)
  const [empty, setEmpty] = useState(false)

  const record = (ok: boolean) => {
    if (first === undefined) update((b) => ({ quiz: { ...b.quiz, [q.id]: ok } }))
    else if (ok && !first) update((b) => ({ quiz: { ...b.quiz, [q.id]: true } }))
  }
  const right = q.choices ? picked !== null && q.choices[picked].correct : checked && q.fields!.every((f, i) => fieldOk(f, values[i] ?? ''))
  const tried = q.choices ? picked !== null : checked

  const verify = () => {
    if (q.fields!.some((_, i) => parseNumber(values[i] ?? '') === null)) return setEmpty(true)
    setEmpty(false)
    setChecked(true)
    record(q.fields!.every((f, i) => fieldOk(f, values[i])))
  }

  return (
    <li className="bk-q">
      <div className="bk-q-text">
        <span className="bk-q-n" data-state={first === undefined ? undefined : first ? 'ok' : 'ko'}>
          {first ? <Icon name="check" width={15} height={15} aria-label="réussie" /> : n}
        </span>
        <Md md={q.text} />
      </div>
      {q.choices && (
        <div className="bk-choices">
          {q.choices.map((c, i) => {
            const state = picked === i ? (c.correct ? 'ok' : 'ko') : right || shown ? (c.correct ? 'ok' : 'off') : undefined
            return (
              <button
                key={i}
                type="button"
                data-state={state}
                disabled={right || shown}
                onClick={() => {
                  setPicked(i)
                  record(c.correct)
                }}
              >
                <Inline md={c.text} />
                {(state === 'ok' || state === 'ko') && <Icon name={state === 'ok' ? 'check' : 'x'} width={18} height={18} />}
              </button>
            )
          })}
        </div>
      )}
      {q.fields && (
        <>
          <NumInputs
            fields={q.fields}
            values={values}
            checked={checked}
            disabled={right || shown}
            onEnter={verify}
            onChange={(v) => {
              setValues(v)
              setChecked(false)
            }}
          />
          {empty && (
            <p className="bk-hint" role="alert">
              Entre un nombre dans chaque case (virgule ou fraction acceptées).
            </p>
          )}
        </>
      )}
      <div aria-live="polite">
        {!right && !shown && (
          <div className="bk-q-actions">
            {q.fields && !checked && (
              <button type="button" className="btn btn-sm" onClick={verify}>
                Vérifier
              </button>
            )}
            {tried && (
              <>
                <span className="bk-ko">Pas encore. Essaie une autre réponse.</span>
                <button type="button" className="btn btn-quiet btn-sm" onClick={() => setShown(true)}>
                  Voir la correction
                </button>
              </>
            )}
          </div>
        )}
        <Reveal show={right || shown}>
          <div className="bk-answer" data-ok={right}>
            <b>{right ? 'Juste.' : 'Correction.'}</b>
            <Md md={q.answer} />
          </div>
        </Reveal>
      </div>
    </li>
  )
}

export function Quiz({ questions }: { questions: Question[] }) {
  const quiz = useStore((s) => s.book.quiz)
  const ok = questions.filter((q) => quiz[q.id]).length
  return (
    <section className="bk-quiz" aria-label="Quiz">
      <header>
        <h2>Quiz</h2>
        <span className="muted small">
          {ok} / {questions.length} réussie{ok > 1 ? 's' : ''}
        </span>
      </header>
      <ol>
        {questions.map((q, i) => (
          <QuizItem key={q.id} q={q} n={i + 1} />
        ))}
      </ol>
    </section>
  )
}
