import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { QuizRunner } from '../components/exercise/QuizRunner'
import { PageHead } from '../components/Layout'
import { Icon } from '../components/ui/Icon'
import { buildQuiz } from '../content/exercises'
import { DAILY_COUNT, dailyGenerators, dailyStreak, dayKey } from '../engine/learning/daily'
import { useStore } from '../store/useStore'

const DAILY_PASS = 0.6

export default function Daily() {
  const today = dayKey(Date.now())
  const dailyDone = useStore((s) => s.dailyDone)
  const complete = useStore((s) => s.completeDaily)
  // figé à l'ouverture : le défi ne change pas pendant qu'on y répond
  const [gens] = useState(() => dailyGenerators(useStore.getState(), today))
  const [round, setRound] = useState(0)
  const [started, setStarted] = useState(false)
  const exercises = useMemo(() => buildQuiz(gens, DAILY_COUNT, `daily:${today}:${round}`), [gens, today, round])
  const done = dailyDone.includes(today)
  const streak = dailyStreak(dailyDone, today)

  return (
    <div className="page-narrow">
      <PageHead title="Défi du jour">
        <p>
          {DAILY_COUNT} questions choisies d’après vos notions faibles et vos leçons validées. Réussi à partir de {Math.round(DAILY_PASS * 100)} %. Série actuelle : <b>{streak} jour{streak > 1 ? 's' : ''}</b>.
        </p>
      </PageHead>
      {/* calendrier des 14 derniers jours */}
      <div className="row" style={{ gap: 6, marginBottom: 20 }} aria-label="Défis des 14 derniers jours">
        {Array.from({ length: 14 }, (_, i) => {
          const d = new Date()
          d.setDate(d.getDate() - (13 - i))
          const k = dayKey(d.getTime())
          const ok = dailyDone.includes(k)
          return (
            <div key={k} title={`${d.toLocaleDateString('fr-FR')} : ${ok ? 'réussi' : 'non fait'}`} style={{ width: 26, height: 26, borderRadius: 6, background: ok ? 'var(--saffron)' : 'var(--surface-2)', border: k === today ? '2px solid var(--ink)' : '1px solid var(--line)', display: 'grid', placeItems: 'center' }}>
              {ok && <Icon name="flame" width={14} height={14} style={{ color: '#2a1d00' }} />}
            </div>
          )
        })}
      </div>
      {!started ? (
        <div className="card">
          {done ? <p style={{ marginTop: 0 }}>Défi réussi aujourd’hui. Vous pouvez en refaire une série pour vous entraîner (sans XP supplémentaire).</p> : <p style={{ marginTop: 0 }}>Environ 5 minutes. La correction s’affiche après chaque réponse.</p>}
          <button className="btn btn-saffron" type="button" onClick={() => setStarted(true)}>
            {done ? 'Refaire un défi' : 'Lancer le défi'}
          </button>
        </div>
      ) : (
        <QuizRunner
          exercises={exercises}
          mode="learn"
          context="daily"
          threshold={DAILY_PASS}
          onFinish={(sum) => {
            if (sum.score >= DAILY_PASS) complete()
          }}
          actions={() => (
            <>
              <button
                className="btn btn-ghost"
                type="button"
                onClick={() => {
                  setRound((r) => r + 1)
                  setStarted(false)
                }}
              >
                Nouvelle série
              </button>
              <Link className="btn" to="/">
                Retour à l’accueil
              </Link>
            </>
          )}
        />
      )}
    </div>
  )
}
