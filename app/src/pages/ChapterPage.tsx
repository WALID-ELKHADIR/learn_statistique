import { Link, useParams } from 'react-router-dom'
import { PageHead } from '../components/Layout'
import { OriginBadge, SourceLabel, StatusBadge } from '../components/ui/Badges'
import { Icon } from '../components/ui/Icon'
import { Rich } from '../components/ui/Rich'
import { chapterById, territoryById } from '../content/curriculum'
import { lessonById } from '../content/lessons'
import { professorExercises } from '../content/professor'
import { assessmentLockReason, bestAssessment, chapterLockReasons, chapterStatus, isChapterUnlocked, lessonLockReason, lessonStatus } from '../engine/learning/progress'
import { useLearning } from '../store/useStore'

export default function ChapterPage() {
  const { id = '' } = useParams()
  const s = useLearning()
  const ch = chapterById[id]
  if (!ch) return <p className="empty">Chapitre introuvable.</p>
  const status = chapterStatus(s, ch.id)
  const unlocked = isChapterUnlocked(s, ch)
  const terr = territoryById[ch.territoryId]
  const aLock = assessmentLockReason(s, ch.id)
  const history = s.assessments[ch.id] ?? []
  const best = bestAssessment(s, ch.id)
  const prof = professorExercises.filter((p) => p.chapterId === ch.id)

  return (
    <div className="page">
      <PageHead
        title={
          <>
            <span style={{ color: terr.color }}>{ch.number}</span> {ch.title}
          </>
        }
        crumbs={[
          { to: '/carte', label: 'Carte' },
          { to: '/chapitres', label: 'Chapitres' },
        ]}
      >
        <div className="row" style={{ marginBottom: 8 }}>
          <StatusBadge status={status} />
          <OriginBadge origin={ch.origin} />
          <span className="small muted">{terr.name}</span>
        </div>
        <Rich md={ch.summary} />
        <div className="stack" style={{ gap: 2, marginTop: 6 }}>
          {ch.sources.map((src, i) => (
            <SourceLabel key={i} source={src} />
          ))}
        </div>
      </PageHead>

      {ch.pendingOfficialDocs && (
        <div className="note note-warning" style={{ marginBottom: 20 }}>
          <Icon name="warning" />
          <div>
            Aucun document officiel du professeur n’est disponible pour ce chapitre. Son contenu est un <b>complément</b> rédigé à partir des notions des chapitres précédents ; il sera remplacé par le cours officiel dès qu’il sera importé (voir Sources et audit).
          </div>
        </div>
      )}

      {!unlocked && (
        <div className="note note-info" style={{ marginBottom: 20 }}>
          <Icon name="lock" />
          <div>
            <b>Chapitre verrouillé.</b> Pour l’ouvrir :
            <ul style={{ margin: '4px 0 0', paddingLeft: '1.2em' }}>
              {chapterLockReasons(s, ch).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <section>
        <h2>Leçons</h2>
        <div className="list">
          {ch.lessonIds.map((lid, i) => {
            const l = lessonById(lid)!
            const st = lessonStatus(s, lid)
            const lock = lessonLockReason(s, lid)
            const p = s.lessons[lid]
            const inner = (
              <>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, width: 28, color: 'var(--muted)' }}>{i + 1}</span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ fontWeight: 700, display: 'block' }}>{l.title}</span>
                  <span className="small muted">
                    {l.minutes} min · {l.concepts.length} notion{l.concepts.length > 1 ? 's' : ''}
                    {p?.bestValidation ? ` · meilleure validation ${Math.round(p.bestValidation * 100)} %` : ''}
                    {lock ? ` · ${lock}` : ''}
                  </span>
                </span>
                <OriginBadge origin={l.origin} short />
                <StatusBadge status={st} />
              </>
            )
            return lock ? (
              <div key={lid} className="list-row" style={{ opacity: 0.6 }} aria-disabled="true">
                {inner}
              </div>
            ) : (
              <Link key={lid} to={`/lecon/${lid}`} className="list-row">
                {inner}
              </Link>
            )
          })}
        </div>
      </section>

      <section className="section">
        <h2>Évaluation du chapitre</h2>
        <div className="card">
          <p style={{ marginTop: 0 }}>
            {ch.assessment.questionCount} questions tirées de toutes les leçons du chapitre, sans correction avant la fin. Réussite à 80 % (chapitre terminé), maîtrise à 90 %. Chaque tentative propose des questions différentes.
          </p>
          {history.length > 0 && (
            <p className="small">
              Meilleur score : <b>{Math.round(best * 100)} %</b> · {history.length} tentative{history.length > 1 ? 's' : ''} · dernière : {Math.round(history[history.length - 1].score * 100)} %
            </p>
          )}
          {aLock ? (
            <p className="small muted" style={{ marginBottom: 0 }}>
              <Icon name="lock" width={14} height={14} /> {aLock}
            </p>
          ) : (
            <Link to={`/evaluation/${ch.id}`} className="btn">
              {history.length ? 'Repasser l’évaluation' : 'Passer l’évaluation'}
            </Link>
          )}
        </div>
      </section>

      {prof.length > 0 && (
        <section className="section">
          <h2>Exercices du professeur liés</h2>
          <div className="list">
            {prof.map((p) => (
              <Link key={p.id} to={`/professeur/${p.id}`} className="list-row">
                <Icon name="scroll" width={20} height={20} style={{ color: 'var(--majorelle)' }} />
                <span style={{ flex: 1 }}>
                  <b>{p.title}</b>
                </span>
                {s.professor[p.id]?.completedAt && <span className="status status-completed">Résolu</span>}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
