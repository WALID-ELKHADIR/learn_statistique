import { Link } from 'react-router-dom'
import { PageHead } from '../components/Layout'
import { pct, Progress } from '../components/ui/Badges'
import { Icon } from '../components/ui/Icon'
import { conceptById } from '../content/concepts'
import { chapterById, stages } from '../content/curriculum'
import { lessonById } from '../content/lessons'
import { achievements } from '../engine/learning/achievements'
import { dailyStreak, dayKey } from '../engine/learning/daily'
import { nextAction, overallProgress, stageProgress } from '../engine/learning/progress'
import { dueCards } from '../engine/learning/srs'
import { activeErrors, weakConcepts } from '../engine/learning/weakness'
import { levelInfo, levelTitle } from '../engine/learning/xp'
import { useLearning, useStore } from '../store/useStore'

function greeting() {
  const h = new Date().getHours()
  return h < 5 ? 'Bonsoir' : h < 18 ? 'Bonjour' : 'Bonsoir'
}

export default function Dashboard() {
  const s = useLearning()
  const name = useStore((st) => st.profile.name)
  const now = Date.now()
  const today = dayKey(now)
  const next = nextAction(s)
  const xp = s.xpLog.reduce((a, e) => a + e.amount, 0)
  const lv = levelInfo(xp)
  const due = dueCards(s.srs, now)
  const weak = weakConcepts(s.attempts).slice(0, 3)
  const errors = activeErrors(s.attempts).slice(0, 3)
  const streak = dailyStreak(s.dailyDone, today)
  const dailyDone = s.dailyDone.includes(today)
  const recentAch = Object.entries(s.achievements)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id]) => achievements.find((a) => a.id === id))
    .filter(Boolean)
  const last7 = s.attempts.filter((a) => a.ts > now - 7 * 86_400_000)
  const acc7 = last7.length ? last7.filter((a) => a.correct).length / last7.length : null

  let cont: { title: string; sub: string; to: string; cta: string }
  if (next.kind === 'lesson') {
    const l = lessonById(next.lessonId)!
    cont = { title: l.title, sub: `Chapitre ${next.chapterId} · ${chapterById[next.chapterId].title}`, to: `/lecon/${l.id}`, cta: next.resume ? 'Reprendre la leçon' : 'Commencer la leçon' }
  } else if (next.kind === 'assessment') {
    cont = { title: `Évaluation du chapitre ${next.chapterId}`, sub: `${chapterById[next.chapterId].title} — toutes les leçons sont validées`, to: `/evaluation/${next.chapterId}`, cta: 'Passer l’évaluation' }
  } else cont = { title: 'Parcours terminé', sub: 'Entretenez vos acquis avec la révision espacée et les TD.', to: '/revision', cta: 'Réviser' }

  return (
    <div className="page">
      <PageHead title={`${greeting()}${name ? ` ${name}` : ''}.`}>
        <p>
          {pct(overallProgress(s))} du parcours accompli · niveau {lv.level}, {levelTitle(lv.level).toLowerCase()}
        </p>
      </PageHead>

      <section className="hero">
        <div className="continue-card">
          <span className="small" style={{ opacity: 0.85 }}>
            Prochaine étape recommandée
          </span>
          <h2 style={{ margin: 0 }}>{cont.title}</h2>
          <span style={{ opacity: 0.85 }}>{cont.sub}</span>
          <div className="spacer" />
          <Link className="btn" to={cont.to}>
            {cont.cta}
          </Link>
        </div>
        <div className="card stack" style={{ gap: 14 }}>
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div className="stat">
              <b>{xp}</b>
              <span>points d’expérience</span>
            </div>
            <div className="stat">
              <b>{streak}</b>
              <span>jour{streak > 1 ? 's' : ''} de défi d’affilée</span>
            </div>
            <div className="stat">
              <b>{due.length}</b>
              <span>notion{due.length > 1 ? 's' : ''} à réviser</span>
            </div>
            <div className="stat">
              <b>{acc7 === null ? '—' : pct(acc7)}</b>
              <span>réussite sur 7 jours</span>
            </div>
          </div>
          <div>
            <div className="row small" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
              <span>Niveau {lv.level}</span>
              <span className="muted">
                {xp - lv.floor} / {lv.next - lv.floor} XP
              </span>
            </div>
            <Progress value={lv.progress} tone="saffron" label="Progression du niveau" />
          </div>
        </div>
      </section>

      <section className="section grid grid-3">
        <Link to="/defi" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="row">
            <Icon name="flame" width={22} height={22} style={{ color: 'var(--saffron)' }} />
            <h3 style={{ margin: 0 }}>Défi du jour</h3>
          </div>
          <p className="small muted" style={{ marginTop: 8, marginBottom: 0 }}>
            {dailyDone ? 'Réussi aujourd’hui. Revenez demain pour prolonger la série.' : '5 questions choisies selon vos points faibles et vos leçons validées.'}
          </p>
        </Link>
        <Link to="/revision" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="row">
            <Icon name="cards" width={22} height={22} style={{ color: 'var(--majorelle)' }} />
            <h3 style={{ margin: 0 }}>Révision espacée</h3>
          </div>
          <p className="small muted" style={{ marginTop: 8, marginBottom: 0 }}>
            {due.length ? `${due.length} notion${due.length > 1 ? 's' : ''} à revoir aujourd’hui.` : Object.keys(s.srs).length ? 'Rien à revoir aujourd’hui.' : 'Les notions entrent en révision dès qu’une leçon est validée.'}
          </p>
        </Link>
        <Link to="/professeur" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="row">
            <Icon name="scroll" width={22} height={22} style={{ color: 'var(--t3)' }} />
            <h3 style={{ margin: 0 }}>TD du professeur</h3>
          </div>
          <p className="small muted" style={{ marginTop: 8, marginBottom: 0 }}>
            {Object.values(s.professor).filter((p) => p.completedAt).length} / 17 exercices résolus (TD 1 et TD 2).
          </p>
        </Link>
      </section>

      <section className="section">
        <h2>Les trois étapes</h2>
        <div className="grid grid-3">
          {stages.map((st) => {
            const v = stageProgress(s, st.id)
            return (
              <div key={st.id} className="card">
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <b>Étape {st.id}</b>
                  <span className="badge badge-neutral">{st.kind === 'main' ? 'Cours officiel' : 'Prérequis'}</span>
                </div>
                <p style={{ margin: '6px 0 2px', fontWeight: 700 }}>{st.title}</p>
                <p className="small muted" style={{ marginTop: 0 }}>{st.subtitle}</p>
                <Progress value={v} tone={v >= 0.99 ? 'teal' : undefined} label={`Progression de l'étape ${st.id}`} />
                <div className="tiny muted" style={{ marginTop: 4 }}>{pct(v)}</div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="section grid grid-2">
        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <h3 style={{ margin: 0 }}>À retravailler</h3>
            <Link to="/faiblesses" className="small">
              Tout voir
            </Link>
          </div>
          {weak.length === 0 && errors.length === 0 ? (
            <p className="small muted">Aucune faiblesse détectée pour l’instant. Elles apparaissent après quelques exercices (précision &lt; 60 % ou erreur répétée).</p>
          ) : (
            <ul className="small" style={{ paddingLeft: '1.2em', marginBottom: 0 }}>
              {weak.map((w) => (
                <li key={w.conceptId}>
                  {conceptById[w.conceptId]?.label} — {pct(w.accuracy)} de réussite sur {w.attempts} essais
                </li>
              ))}
              {errors.map((e) => (
                <li key={e.tag}>
                  Erreur répétée : {e.label} ({e.count} fois)
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <h3 style={{ margin: 0 }}>Derniers succès</h3>
            <Link to="/succes" className="small">
              Tous les succès
            </Link>
          </div>
          {recentAch.length === 0 ? (
            <p className="small muted">Validez votre première leçon pour obtenir « Statistics Beginner ».</p>
          ) : (
            <div className="stack" style={{ marginTop: 10 }}>
              {recentAch.map((a) => (
                <div key={a!.id} className="achievement-tile">
                  <div className="medal" style={{ width: 40, height: 40 }}>
                    <Icon name={a!.icon} />
                  </div>
                  <div>
                    <b className="small">{a!.title}</b>
                    <div className="tiny muted">{a!.description}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
