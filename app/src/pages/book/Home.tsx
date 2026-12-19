/** Accueil : une vraie question de statistique à manipuler, puis le cours. */
import { Link } from 'react-router-dom'
import { chapters, definitions, examById, sectionById, sectionPath, sections } from '../../book'
import { Batteries } from '../../components/book/figures'
import { Icon } from '../../components/ui/Icon'
import { useStore } from '../../store/useStore'

export default function Home() {
  const book = useStore((s) => s.book)
  const solved = useStore((s) => Object.values(s.professor).filter((p) => p.completedAt).length)
  const last = book.last ? sectionById(book.last) : undefined
  // on reprend la dernière section ouverte, ou la suivante si elle est déjà lue
  const resume = last && book.done[last.id] ? (sections.slice(sections.indexOf(last)).find((s) => !book.done[s.id]) ?? sections.find((s) => !book.done[s.id])) : last
  const blanc = examById('blanc')!
  const known = definitions.filter((d) => book.known[d.id]).length
  const read = sections.filter((s) => book.done[s.id]).length

  return (
    <div className="home">
      <section className="home-hero">
        <div className="home-say">
          <h1>Le fabricant annonce 860 heures. Tu testes 64 batteries. Faut-il le croire ?</h1>
          <p>Déplace son annonce et regarde quand les données disent non. À la fin du cours, tu sauras refaire ce raisonnement seul, sur une copie d’examen.</p>
          <div className="row">
            <Link className="btn btn-lg" to={sectionPath(resume ?? sections[0])}>
              {resume ? `Reprendre ${resume.num}` : read ? 'Relire le cours' : 'Commencer le cours'}
            </Link>
            {resume && <span className="muted">{resume.title}</span>}
          </div>
        </div>
        <div className="viz">
          <Batteries />
        </div>
      </section>

      <section aria-labelledby="h-cours">
        <h2 id="h-cours">Le cours, question par question</h2>
        <ol className="home-chapters">
          {chapters.map((c) => {
            const n = c.sections.filter((s) => book.done[s.id]).length
            return (
              <li key={c.n} style={{ '--ch': c.color } as React.CSSProperties}>
                <Link to={`/cours/${c.n}`}>
                  <span className="home-n" aria-hidden="true">
                    {c.n}
                  </span>
                  <span className="home-q">
                    <b>{c.question}</b>
                    <span>{c.title}</span>
                  </span>
                  <span className="home-ticks" role="img" aria-label={`${n} sections lues sur ${c.sections.length}`}>
                    {c.sections.map((s) => (
                      <i key={s.id} data-on={!!book.done[s.id] || undefined} />
                    ))}
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="home-exam" aria-labelledby="h-exam">
        <div>
          <h2 id="h-exam">Examen blanc</h2>
          <p>
            2 heures, {blanc.exercises.length} exercices, 20 points : probabilités, estimation, intervalles, test sur une moyenne, khi-deux. Le corrigé détaillé s’ouvre quand tu rends ta copie.
          </p>
          <Link to="/examen/blanc" className="btn">
            {book.best.blanc !== undefined ? `Refaire (meilleure note ${book.best.blanc.toLocaleString('fr-FR')} / 20)` : 'Voir le sujet'}
          </Link>
        </div>
        <ul>
          <li>
            <Link to="/definitions">
              <Icon name="cards" width={22} height={22} />
              <span>
                <b>Définitions à réciter</b>
                {known} sues sur {definitions.length}
              </span>
            </Link>
          </li>
          <li>
            <Link to="/professeur">
              <Icon name="scroll" width={22} height={22} />
              <span>
                <b>TD du professeur</b>
                {solved} exercices résolus sur 17
              </span>
            </Link>
          </li>
          <li>
            <Link to="/formulaire">
              <Icon name="source" width={22} height={22} />
              <span>
                <b>Formulaire</b>
                Toutes les formules sur une page
              </span>
            </Link>
          </li>
          <li>
            <Link to="/tables">
              <Icon name="chart" width={22} height={22} />
              <span>
                <b>Tables</b>
                Normale, Student, khi-deux, Fisher
              </span>
            </Link>
          </li>
        </ul>
      </section>
    </div>
  )
}
