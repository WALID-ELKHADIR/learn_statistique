/** Tableau de bord analytique. Le temps passé est affiché à part et n'est jamais présenté comme une mesure d'apprentissage. */
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { PageHead } from '../components/Layout'
import { pct, StatusBadge } from '../components/ui/Badges'
import { conceptById } from '../content/concepts'
import { chapters } from '../content/curriculum'
import { dayKey } from '../engine/learning/daily'
import { bestAssessment, chapterStatus } from '../engine/learning/progress'
import { conceptStats } from '../engine/learning/weakness'
import { useLearning } from '../store/useStore'

const tick = { fill: 'var(--muted)', fontSize: 12 }
const tooltipStyle = { background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 8, color: 'var(--ink)' }

export default function Analytics() {
  const s = useLearning()
  const now = Date.now()
  const days = Array.from({ length: 21 }, (_, i) => dayKey(now - (20 - i) * 86_400_000))
  const byDay = days.map((d) => {
    const at = s.attempts.filter((a) => dayKey(a.ts) === d)
    return {
      day: d.slice(5).split('-').reverse().join('/'),
      réponses: at.length,
      réussite: at.length >= 3 ? Math.round((100 * at.filter((a) => a.correct).length) / at.length) : null,
      minutes: s.activity[d] ?? 0,
    }
  })
  const total = s.attempts.length
  const correct = s.attempts.filter((a) => a.correct).length
  const firstHalf = s.attempts.slice(0, Math.floor(total / 2))
  const secondHalf = s.attempts.slice(Math.floor(total / 2))
  const acc = (xs: typeof s.attempts) => (xs.length ? xs.filter((a) => a.correct).length / xs.length : 0)
  const stats = conceptStats(s.attempts)
  const ctxCount = (c: string) => s.attempts.filter((a) => a.context === c).length
  const validations = Object.values(s.lessons).flatMap((l) => l.validations)
  const minutesTotal = Object.values(s.activity).reduce((a, b) => a + b, 0)

  return (
    <div className="page">
      <PageHead title="Progression">
        <p>Ce qui compte ici : la réussite, la maîtrise des chapitres et l’évolution de vos erreurs. Le temps passé est indiqué à titre informatif seulement.</p>
      </PageHead>

      <div className="grid grid-3">
        <div className="card stat">
          <b>{total ? pct(correct / total) : '—'}</b>
          <span>
            réussite globale ({correct}/{total} réponses)
          </span>
        </div>
        <div className="card stat">
          <b>{total >= 20 ? `${acc(secondHalf) >= acc(firstHalf) ? '+' : ''}${Math.round((acc(secondHalf) - acc(firstHalf)) * 100)} pts` : '—'}</b>
          <span>évolution de la réussite (2ᵉ moitié vs 1ʳᵉ moitié de vos réponses)</span>
        </div>
        <div className="card stat">
          <b>{chapters.filter((c) => ['completed', 'mastered'].includes(chapterStatus(s, c.id))).length} / {chapters.length}</b>
          <span>chapitres terminés ({chapters.filter((c) => chapterStatus(s, c.id) === 'mastered').length} maîtrisés)</span>
        </div>
      </div>

      <section className="section grid grid-2">
        <div className="card">
          <h3>Taux de réussite par jour</h3>
          <p className="small muted" style={{ marginTop: -4 }}>Jours avec au moins 3 réponses.</p>
          <div style={{ height: 220 }}>
            <ResponsiveContainer>
              <LineChart data={byDay} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="var(--line)" vertical={false} />
                <XAxis dataKey="day" tick={tick} interval={3} />
                <YAxis domain={[0, 100]} tick={tick} unit=" %" />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="réussite" stroke="var(--teal)" strokeWidth={2.5} connectNulls dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <h3>Réponses données par jour</h3>
          <p className="small muted" style={{ marginTop: -4 }}>Toutes activités confondues.</p>
          <div style={{ height: 220 }}>
            <ResponsiveContainer>
              <BarChart data={byDay} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="var(--line)" vertical={false} />
                <XAxis dataKey="day" tick={tick} interval={3} />
                <YAxis tick={tick} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'var(--surface-2)' }} />
                <Bar dataKey="réponses" fill="var(--majorelle)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Chapitres</h2>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Chapitre</th>
                <th>Statut</th>
                <th>Meilleure évaluation</th>
                <th>Tentatives</th>
              </tr>
            </thead>
            <tbody>
              {chapters.map((c) => (
                <tr key={c.id}>
                  <td>
                    <b>{c.number}</b> {c.title}
                  </td>
                  <td>
                    <StatusBadge status={chapterStatus(s, c.id)} />
                  </td>
                  <td>{bestAssessment(s, c.id) ? pct(bestAssessment(s, c.id)) : '—'}</td>
                  <td>{s.assessments[c.id]?.length ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section grid grid-2">
        <div className="card">
          <h3>Réussite par notion</h3>
          {stats.length === 0 ? (
            <p className="small muted">Aucune donnée.</p>
          ) : (
            <div style={{ height: Math.max(160, stats.length * 26) }}>
              <ResponsiveContainer>
                <BarChart data={[...stats].sort((a, b) => b.accuracy - a.accuracy).map((c) => ({ notion: conceptById[c.conceptId]?.label ?? c.conceptId, réussite: Math.round(c.accuracy * 100) }))} layout="vertical" margin={{ top: 0, right: 12, left: 10, bottom: 0 }}>
                  <XAxis type="number" domain={[0, 100]} tick={tick} unit=" %" />
                  <YAxis type="category" dataKey="notion" width={180} tick={{ ...tick, fontSize: 11 }} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'var(--surface-2)' }} />
                  <Bar dataKey="réussite" fill="var(--teal)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
        <div className="card">
          <h3>Activité</h3>
          <table className="data">
            <tbody>
              <tr>
                <td>Validations de leçon passées</td>
                <td>{validations.length} (réussies : {validations.filter((v) => v.score >= 0.8).length})</td>
              </tr>
              <tr>
                <td>Questions d’entraînement</td>
                <td>{ctxCount('practice') + ctxCount('check')}</td>
              </tr>
              <tr>
                <td>Étapes de TD tentées</td>
                <td>{ctxCount('professor')}</td>
              </tr>
              <tr>
                <td>Révisions espacées</td>
                <td>{Object.values(s.srs).reduce((a, c) => a + c.reviews, 0)}</td>
              </tr>
              <tr>
                <td>Exercices ciblés sur les faiblesses</td>
                <td>{ctxCount('weakness')}</td>
              </tr>
            </tbody>
          </table>
          <div className="note note-source mt small">
            <span>
              Temps d’activité enregistré : <b>{minutesTotal} min</b> au total. Donné à titre indicatif : passer du temps n’est pas apprendre ; seules vos réponses comptent pour la progression.
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}
