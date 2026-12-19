/** Page d'accueil d'un chapitre : plan, fiche résumé à réciter, entraînement. */
import { Link, Navigate, useParams } from 'react-router-dom'
import { chapters, definitions, examById, sectionPath } from '../../book'
import { BookBlock } from '../../components/book/Blocks'
import { Icon } from '../../components/ui/Icon'
import { chapterById } from '../../content/curriculum'
import { useStore } from '../../store/useStore'

export default function ChapterHome() {
  const { n = '' } = useParams()
  const book = useStore((s) => s.book)
  const ch = chapters[Number(n)]
  if (!ch) return <Navigate to="/" replace />
  const read = ch.sections.filter((s) => book.done[s.id]).length
  const next = ch.sections.find((s) => !book.done[s.id]) ?? ch.sections[0]
  const fiche = ch.sections.flatMap((s) => s.blocks).find((b) => b.t === 'box' && b.title?.startsWith('Fiche'))
  const exam = ch.examId ? examById(ch.examId) : undefined
  const best = exam && book.best[exam.id]
  const defs = definitions.filter((d) => d.section.chapter === ch.n)
  const following = chapters[ch.n + 1]
  const finished = read === ch.sections.length

  return (
    <div className="chapter" style={{ '--ch': ch.color } as React.CSSProperties}>
      <header className="chapter-head">
        <span className="chapter-n" aria-hidden="true">
          {ch.n}
        </span>
        <div>
          <h1>{ch.title}</h1>
          <p>{ch.question}</p>
          <Link to={sectionPath(next)} className="btn">
            {read === 0 ? 'Commencer' : finished ? 'Relire depuis le début' : `Continuer avec ${next.num}`}
          </Link>
        </div>
      </header>

      <ol className="chapter-toc">
        {ch.sections.map((s) => (
          <li key={s.id}>
            <Link to={sectionPath(s)}>
              <span className="toc-n">{s.num}</span>
              <span className="toc-t">{s.title}</span>
              {book.done[s.id] && <Icon name="check" width={20} height={20} aria-hidden={undefined} role="img" aria-label="lue" />}
            </Link>
          </li>
        ))}
      </ol>

      {exam && (
        <section className="chapter-train">
          <h2>Vérifie que tu sais faire</h2>
          <div className="list">
            <Link to={`/examen/${exam.id}`} className="list-row">
              <Icon name="scroll" width={20} height={20} />
              <span style={{ flex: 1 }}>
                <b>Mini-examen</b>, {exam.minutes} min avec corrigé
              </span>
              <span className="small muted">{best !== undefined ? `meilleure note ${best.toLocaleString('fr-FR')} / 20` : 'pas encore fait'}</span>
            </Link>
            <Link to={`/definitions?ch=${ch.n}`} className="list-row">
              <Icon name="cards" width={20} height={20} />
              <span style={{ flex: 1 }}>
                <b>{defs.length} définitions</b> à savoir rédiger
              </span>
              <span className="small muted">{defs.filter((d) => book.known[d.id]).length} sues</span>
            </Link>
            {ch.td && (
              <Link to="/professeur" className="list-row">
                <Icon name="book" width={20} height={20} />
                <span style={{ flex: 1 }}>
                  <b>{ch.td}</b> du professeur, exercice par exercice
                </span>
              </Link>
            )}
            {ch.practice.map((p) => (
              <Link key={p} to={`/entrainement/chapitre/${p}`} className="list-row">
                <Icon name="pencil" width={20} height={20} />
                <span style={{ flex: 1 }}>Exercices à volonté : {chapterById[p].title}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {fiche && <BookBlock b={fiche} />}

      {following && (
        <p className="chapter-next">
          <Link to={`/cours/${following.n}`}>
            Chapitre {following.n} : {following.title}
          </Link>
        </p>
      )}
      {!following && (
        <p className="chapter-next">
          <Link to="/examen/blanc">Passer l’examen blanc</Link>
        </p>
      )}
    </div>
  )
}
