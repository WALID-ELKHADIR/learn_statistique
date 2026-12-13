import { Link } from 'react-router-dom'
import { PageHead } from '../components/Layout'
import { Icon } from '../components/ui/Icon'
import { chapters } from '../content/curriculum'
import { lessonById } from '../content/lessons'
import { conceptStats } from '../engine/learning/weakness'
import { lessonLockReason } from '../engine/learning/progress'
import { useLearning } from '../store/useStore'

export default function Practice() {
  const s = useLearning()
  const stats = conceptStats(s.attempts)
  const acc = (concepts: string[]) => {
    const st = stats.filter((x) => concepts.includes(x.conceptId))
    const n = st.reduce((a, x) => a + x.attempts, 0)
    return n ? st.reduce((a, x) => a + x.correct, 0) / n : null
  }
  return (
    <div className="page">
      <PageHead title="Entraînement libre">
        <p>Des séries de 8 questions générées à chaque fois, avec correction immédiate. Elles ne comptent pas pour la validation mais alimentent l’analyse de vos faiblesses.</p>
      </PageHead>
      {chapters.map((ch) => {
        const ls = ch.lessonIds.map((id) => lessonById(id)!).filter((l) => !lessonLockReason(s, l.id))
        if (!ls.length) return null
        return (
          <section key={ch.id} className="section" style={{ marginTop: 24 }}>
            <h3>
              {ch.number} — {ch.title}
            </h3>
            <div className="list">
              {ls.map((l) => {
                const a = acc(l.concepts)
                return (
                  <Link key={l.id} to={`/entrainement/lecon/${l.id}`} className="list-row">
                    <Icon name="pencil" width={18} height={18} style={{ color: 'var(--majorelle)' }} />
                    <span style={{ flex: 1 }}>{l.title}</span>
                    <span className="small muted">{a === null ? 'pas encore d’essai' : `${Math.round(a * 100)} % de réussite`}</span>
                  </Link>
                )
              })}
              <Link to={`/entrainement/chapitre/${ch.id}`} className="list-row">
                <Icon name="refresh" width={18} height={18} style={{ color: 'var(--saffron)' }} />
                <span style={{ flex: 1, fontWeight: 700 }}>Série mélangée de tout le chapitre</span>
              </Link>
            </div>
          </section>
        )
      })}
      <p className="small muted mt">Seuls les chapitres et leçons déverrouillés apparaissent ici.</p>
    </div>
  )
}
