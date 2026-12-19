/** Le formulaire complet, filtrable et imprimable. */
import { useState } from 'react'
import { chapters, formulas } from '../../book'
import { norm } from '../../book/search'
import { Inline } from '../../components/book/Md'
import { PageHead } from '../../components/Layout'

export default function Formulaire() {
  const [q, setQ] = useState('')
  const groups = formulas.map((g) => ({ ...g, items: g.items.filter((i) => norm(`${g.title} ${i.name}`).includes(norm(q))) })).filter((g) => g.items.length)
  return (
    <div className="page">
      <PageHead title="Formulaire">
        <p>Toutes les formules du module. Dans les tests, « 0 » en indice désigne la valeur donnée par l’hypothèse nulle.</p>
      </PageHead>
      <div className="def-tools no-print">
        <input className="input" type="search" placeholder="Chercher : variance, Student, proportion…" aria-label="Chercher une formule" value={q} onChange={(e) => setQ(e.target.value)} />
        <button type="button" className="btn btn-ghost" onClick={() => window.print()}>
          Imprimer
        </button>
      </div>
      {groups.length === 0 && <p>Aucune formule ne correspond à « {q} ».</p>}
      <div className="formulas">
        {groups.map((g) => (
          <section key={g.title} style={{ '--ch': chapters[g.chapter].color } as React.CSSProperties}>
            <h2>{g.title}</h2>
            <dl>
              {g.items.map((i) => (
                <div key={i.name}>
                  <dt>
                    <Inline md={i.name} />
                  </dt>
                  <dd>
                    <Inline md={i.tex} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  )
}
