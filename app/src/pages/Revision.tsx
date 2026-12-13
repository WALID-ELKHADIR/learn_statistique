/** Centre de révision : répétition espacée (Leitner) des notions des leçons validées. */
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ExerciseView } from '../components/exercise/ExerciseView'
import { PageHead } from '../components/Layout'
import { Icon } from '../components/ui/Icon'
import { Rich } from '../components/ui/Rich'
import { conceptById } from '../content/concepts'
import { generators } from '../content/exercises'
import { hashString } from '../engine/stats/random'
import { dueCards, INTERVALS, MAX_BOX, nextDueDate } from '../engine/learning/srs'
import { useStore } from '../store/useStore'

const salt = Math.floor(Math.random() * 1e9)

function ReviewSession({ queue, onExit }: { queue: string[]; onExit: () => void }) {
  const review = useStore((s) => s.reviewConcept)
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [results, setResults] = useState<boolean[]>([])
  const conceptId = queue[i]
  const concept = conceptById[conceptId]
  const ex = useMemo(() => {
    if (!concept) return null
    const gens = generators.filter((g) => g.concepts.includes(conceptId))
    if (!gens.length) return null
    const g = gens[(hashString(conceptId) + salt + i) % gens.length]
    return g.make(hashString(`rev:${conceptId}:${salt}:${i}`))
  }, [concept, conceptId, i])

  const answer = (ok: boolean) => {
    review(conceptId, ok)
    setResults((r) => [...r, ok])
    setFlipped(false)
    setI((k) => k + 1)
  }

  if (i >= queue.length) {
    const ok = results.filter(Boolean).length
    return (
      <div className="card">
        <h2>Séance terminée</h2>
        <p>
          {ok}/{results.length} notions retrouvées. Les notions réussies reviendront plus tard ; les autres reviennent dès aujourd’hui en boîte 1.
        </p>
        <button className="btn" type="button" onClick={onExit}>
          Retour au centre de révision
        </button>
      </div>
    )
  }

  return (
    <div className="stack" style={{ gap: 16 }}>
      <div className="row small muted">
        Notion {i + 1} / {queue.length}
      </div>
      <div className="card flashcard">
        <div className="small muted" style={{ marginBottom: 8 }}>
          {concept?.label}
        </div>
        <Rich md={concept?.card.front ?? conceptId} />
        {flipped ? (
          <div style={{ borderTop: '1px dashed var(--line-strong)', marginTop: 16, paddingTop: 16, textAlign: 'left' }}>
            <Rich md={concept?.card.back ?? ''} />
          </div>
        ) : (
          <div className="row" style={{ justifyContent: 'center', marginTop: 16 }}>
            <button className="btn btn-ghost" type="button" onClick={() => setFlipped(true)}>
              Retourner la carte
            </button>
          </div>
        )}
      </div>
      {flipped &&
        (ex ? (
          <>
            <p className="small muted" style={{ margin: 0 }}>
              Vérifiez maintenant que vous savez l’appliquer : c’est cette réponse qui décide de la prochaine révision.
            </p>
            <ExerciseView key={`${conceptId}-${i}`} ex={ex} mode="learn" context="revision" onDone={(r) => answer(r.correct)} doneLabel="Notion suivante" />
          </>
        ) : (
          <div className="row">
            <button className="btn" type="button" onClick={() => answer(true)}>
              Je la connaissais
            </button>
            <button className="btn btn-ghost" type="button" onClick={() => answer(false)}>
              Je ne la connaissais pas
            </button>
          </div>
        ))}
    </div>
  )
}

export default function Revision() {
  const srs = useStore((s) => s.srs)
  const [session, setSession] = useState<string[] | null>(null)
  const now = Date.now()
  const due = dueCards(srs, now)
  const cards = Object.values(srs).sort((a, b) => a.due - b.due)
  const nextDue = nextDueDate(srs, now)
  const byBox = Array.from({ length: MAX_BOX }, (_, b) => cards.filter((c) => c.box === b + 1).length)

  if (session)
    return (
      <div className="page-narrow">
        <PageHead title="Séance de révision" crumbs={[{ to: '/revision', label: 'Révision' }]} />
        <ReviewSession queue={session} onExit={() => setSession(null)} />
      </div>
    )

  return (
    <div className="page">
      <PageHead title="Révision espacée">
        <p>Chaque notion d’une leçon validée revient au bon moment : 1, 3, 7, 14, 30 puis 60 jours après une bonne réponse ; une erreur la ramène en boîte 1.</p>
      </PageHead>
      <div className="hero">
        <div className="card stack">
          <h2 style={{ margin: 0 }}>{due.length ? `${due.length} notion${due.length > 1 ? 's' : ''} à revoir aujourd’hui` : 'Rien à revoir aujourd’hui'}</h2>
          <p className="muted" style={{ margin: 0 }}>
            {due.length
              ? 'Une carte, puis une question d’application générée pour chaque notion (environ 1 minute par notion).'
              : nextDue
                ? `Prochaine révision le ${new Date(nextDue).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}.`
                : 'Validez une leçon pour faire entrer ses notions dans la révision.'}
          </p>
          <div className="row">
            {due.length > 0 && (
              <button className="btn" type="button" onClick={() => setSession(due.slice(0, 15).map((c) => c.conceptId))}>
                Commencer ({Math.min(due.length, 15)})
              </button>
            )}
            {cards.length > 0 && (
              <button className="btn btn-ghost" type="button" onClick={() => setSession([...cards].sort((a, b) => a.box - b.box).slice(0, 8).map((c) => c.conceptId))}>
                Révision anticipée (8 notions les plus fragiles)
              </button>
            )}
            {cards.length === 0 && (
              <Link className="btn" to="/">
                Aller à ma prochaine leçon
              </Link>
            )}
          </div>
        </div>
        <div className="card">
          <h3>Boîtes de Leitner</h3>
          <div className="stack" style={{ gap: 8 }}>
            {byBox.map((n, b) => (
              <div key={b} className="row" style={{ gap: 10 }}>
                <span className="small" style={{ width: 150 }}>
                  Boîte {b + 1} <span className="muted">({INTERVALS[b + 1]} j)</span>
                </span>
                <div style={{ flex: 1, height: 14, background: 'var(--surface-2)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${cards.length ? (100 * n) / cards.length : 0}%`, height: '100%', background: `color-mix(in srgb, var(--majorelle) ${30 + b * 14}%, var(--teal))` }} />
                </div>
                <span className="small" style={{ width: 24, textAlign: 'right' }}>
                  {n}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {cards.length > 0 && (
        <section className="section">
          <h2>Toutes les notions en révision</h2>
          <div className="list">
            {cards.map((c) => (
              <div key={c.conceptId} className="list-row">
                <Icon name="cards" width={18} height={18} style={{ color: c.due <= now ? 'var(--coral)' : 'var(--muted)' }} />
                <span style={{ flex: 1 }}>{conceptById[c.conceptId]?.label ?? c.conceptId}</span>
                <span className="small muted">boîte {c.box}</span>
                <span className="small" style={{ width: 150, textAlign: 'right' }}>
                  {c.due <= now ? 'à revoir' : new Date(c.due).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
