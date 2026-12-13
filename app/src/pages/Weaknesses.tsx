import { Link } from 'react-router-dom'
import { PageHead } from '../components/Layout'
import { pct, Progress } from '../components/ui/Badges'
import { Icon } from '../components/ui/Icon'
import { Rich } from '../components/ui/Rich'
import { conceptById } from '../content/concepts'
import { describeErrorTag } from '../content/errorTags'
import { lessonById } from '../content/lessons'
import { activeErrors, conceptStats } from '../engine/learning/weakness'
import { useStore } from '../store/useStore'

export default function Weaknesses() {
  const attempts = useStore((s) => s.attempts)
  const stats = conceptStats(attempts)
  const weak = stats.filter((s) => s.level === 'weak')
  const fragile = stats.filter((s) => s.level === 'fragile')
  const strong = stats.filter((s) => s.level === 'strong')
  const errors = activeErrors(attempts)

  return (
    <div className="page">
      <PageHead title="Mes faiblesses">
        <p>Calculé uniquement à partir de vos réponses : une notion est faible sous 60 % de réussite (au moins 3 essais) ; une erreur est signalée dès qu’elle se répète. Elle disparaît après trois bonnes réponses consécutives sur la notion.</p>
      </PageHead>

      {attempts.length < 5 && (
        <div className="note note-info">
          <Icon name="info" />
          <div>Pas encore assez de réponses pour un diagnostic fiable. Faites quelques exercices (leçons, entraînement, TD) : l’analyse se remplit automatiquement.</div>
        </div>
      )}

      {errors.length > 0 && (
        <section className="section">
          <h2>Erreurs répétées</h2>
          <div className="stack">
            {errors.map((e) => {
              const info = describeErrorTag(e.tag)
              const lesson = lessonById(info?.lessonId ?? e.lessonId ?? '')
              return (
                <article key={e.tag} className="card" style={{ borderLeft: '4px solid var(--coral)' }}>
                  <div className="row" style={{ justifyContent: 'space-between' }}>
                    <h3 style={{ margin: 0 }}>{e.label}</h3>
                    <span className="badge badge-neutral">
                      {e.count} fois · dernière le {new Date(e.lastTs).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  {info && <Rich md={info.explanation} className="mt" />}
                  {info?.comparison && (
                    <div className="table-wrap mt">
                      <table className="data">
                        <thead>
                          <tr>
                            {info.comparison.headers.map((h, i) => (
                              <th key={i}>
                                <Rich md={h} inline />
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {info.comparison.rows.map((r, i) => (
                            <tr key={i}>
                              {r.map((c, j) => (
                                <td key={j}>
                                  <Rich md={c} inline />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <p className="small muted" style={{ marginBottom: 0 }}>
                    Notions concernées : {e.concepts.map((c) => conceptById[c]?.label ?? c).join(', ')}
                  </p>
                  <div className="row mt">
                    <Link className="btn btn-sm" to={`/entrainement/erreur/${e.tag}`}>
                      Exercices ciblés
                    </Link>
                    {lesson && (
                      <Link className="btn btn-sm btn-ghost" to={`/lecon/${lesson.id}`}>
                        Revoir « {lesson.title} »
                      </Link>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}

      <section className="section">
        <h2>Par notion</h2>
        {stats.length === 0 ? (
          <p className="muted">Aucune donnée pour l’instant.</p>
        ) : (
          <div className="grid grid-3">
            {[
              { title: 'Faibles', list: weak, tone: undefined, empty: 'Aucune notion faible.' },
              { title: 'Fragiles', list: fragile, tone: 'saffron' as const, empty: 'Aucune notion fragile.' },
              { title: 'Solides', list: strong, tone: 'teal' as const, empty: 'Pas encore de notion solide (≥ 80 % sur 4 essais).' },
            ].map((g) => (
              <div key={g.title} className="card">
                <h3>
                  {g.title} <span className="muted small">({g.list.length})</span>
                </h3>
                {g.list.length === 0 ? (
                  <p className="small muted">{g.empty}</p>
                ) : (
                  <div className="stack" style={{ gap: 12 }}>
                    {g.list.map((c) => (
                      <div key={c.conceptId}>
                        <div className="row small" style={{ justifyContent: 'space-between' }}>
                          <Link to={`/entrainement/notion/${c.conceptId}`}>{conceptById[c.conceptId]?.label ?? c.conceptId}</Link>
                          <span>
                            {pct(c.accuracy)} · {c.attempts} essais
                          </span>
                        </div>
                        <Progress value={c.accuracy} tone={g.tone} label={conceptById[c.conceptId]?.label} />
                        <div className="tiny muted">tendance récente : {pct(c.recentAccuracy)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
