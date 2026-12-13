import { Link } from 'react-router-dom'
import { PageHead } from '../components/Layout'
import { Icon } from '../components/ui/Icon'
import { chapterById } from '../content/curriculum'
import { documentById } from '../content/documents'
import { professorExercises } from '../content/professor'
import { isChapterUnlocked } from '../engine/learning/progress'
import { useLearning } from '../store/useStore'

export default function Professor() {
  const s = useLearning()
  const docs = [...new Set(professorExercises.map((p) => p.docId))]
  return (
    <div className="page">
      <PageHead title="Exercices du professeur">
        <p>Les énoncés des TD reproduits fidèlement, à résoudre étape par étape. Le corrigé officiel n’est visible qu’une fois toutes les étapes tentées.</p>
      </PageHead>
      {docs.map((d) => {
        const doc = documentById[d]
        const list = professorExercises.filter((p) => p.docId === d)
        const done = list.filter((p) => s.professor[p.id]?.completedAt).length
        return (
          <section key={d} className="section" style={{ marginTop: 24 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2 style={{ margin: 0 }}>{doc?.title ?? d}</h2>
              <span className="small muted">
                {done}/{list.length} résolus
              </span>
            </div>
            <p className="small muted">
              {doc?.author} · {doc?.year} · chapitre {chapterById[list[0].chapterId].number} « {chapterById[list[0].chapterId].title} »
            </p>
            <div className="list">
              {list.map((p) => {
                const pr = s.professor[p.id]
                const unlocked = isChapterUnlocked(s, chapterById[p.chapterId])
                const nParts = p.parts.length
                const ok = pr ? Object.values(pr.parts).filter(Boolean).length : 0
                return (
                  <Link key={p.id} to={`/professeur/${p.id}`} className="list-row" style={{ opacity: unlocked ? 1 : 0.6 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, width: 30 }}>{p.number}</span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <b style={{ display: 'block' }}>{p.title}</b>
                      <span className="small muted">
                        {nParts} étapes · {'●'.repeat(p.difficulty)}
                        {'○'.repeat(3 - p.difficulty)}
                        {pr ? ` · ${ok}/${nParts} étapes justes à la dernière tentative` : ''}
                      </span>
                    </span>
                    {!unlocked && <Icon name="lock" width={18} height={18} style={{ color: 'var(--muted)' }} />}
                    {pr?.completedAt && <span className={`status ${pr.firstTryPerfect ? 'status-mastered' : 'status-completed'}`}>{pr.firstTryPerfect ? 'Sans faute' : 'Résolu'}</span>}
                  </Link>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
