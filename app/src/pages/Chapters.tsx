import { Link } from 'react-router-dom'
import { PageHead } from '../components/Layout'
import { OriginBadge, Progress, StatusBadge } from '../components/ui/Badges'
import { chapters, stages, territoryById } from '../content/curriculum'
import { bestAssessment, chapterStatus, isLessonCompleted } from '../engine/learning/progress'
import { useLearning } from '../store/useStore'

export default function Chapters() {
  const s = useLearning()
  return (
    <div className="page">
      <PageHead title="Chapitres">
        <p>L’ordre et les titres des chapitres de l’étape C reprennent ceux des documents du professeur. Les étapes A et B rassemblent les prérequis.</p>
      </PageHead>
      {stages.map((st) => (
        <section key={st.id} className="section">
          <h2>
            Étape {st.id} — {st.title}
          </h2>
          <div className="list">
            {chapters
              .filter((c) => c.stage === st.id)
              .map((c) => {
                const status = chapterStatus(s, c.id)
                const done = c.lessonIds.filter((l) => isLessonCompleted(s, l)).length
                const best = bestAssessment(s, c.id)
                return (
                  <Link key={c.id} to={`/chapitre/${c.id}`} className="list-row" style={{ opacity: status === 'locked' ? 0.65 : 1 }}>
                    <span style={{ width: 6, alignSelf: 'stretch', borderRadius: 3, background: territoryById[c.territoryId].color, flex: 'none' }} />
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, width: 34, flex: 'none' }}>{c.number}</span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ fontWeight: 700, display: 'block' }}>{c.title}</span>
                      <span className="small muted">
                        {done}/{c.lessonIds.length} leçons validées{best ? ` · évaluation ${Math.round(best * 100)} %` : ''}
                      </span>
                    </span>
                    <span style={{ width: 120, flex: 'none' }} className="hide-sm">
                      <Progress value={(done + (best >= 0.8 ? 1 : 0)) / (c.lessonIds.length + 1)} tone={status === 'mastered' || status === 'completed' ? 'teal' : undefined} label={`Progression ${c.number}`} />
                    </span>
                    <OriginBadge origin={c.origin} short />
                    <StatusBadge status={status} />
                  </Link>
                )
              })}
          </div>
        </section>
      ))}
    </div>
  )
}
