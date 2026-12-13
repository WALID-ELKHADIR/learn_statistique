import { PageHead } from '../components/Layout'
import { BlockView } from '../components/lesson/Blocks'
import { OriginBadge } from '../components/ui/Badges'
import { Icon } from '../components/ui/Icon'
import { chapters } from '../content/curriculum'
import { documents } from '../content/documents'
import { notationTable } from '../content/lessons/stageC12'
import { lessons } from '../content/lessons'
import { professorExercises } from '../content/professor'

export default function Sources() {
  const officialLessons = lessons.filter((l) => l.origin === 'official').length
  return (
    <div className="page">
      <PageHead title="Sources et audit du contenu">
        <p>Les documents du professeur sont la référence. Chaque leçon, définition et exercice indique sa source ; ce qui a été ajouté pour aider porte le badge « Complément ».</p>
      </PageHead>

      <div className="grid grid-3">
        <div className="card stat">
          <b>{documents.length}</b>
          <span>documents du professeur importés</span>
        </div>
        <div className="card stat">
          <b>
            {officialLessons} / {lessons.length}
          </b>
          <span>leçons issues des documents officiels</span>
        </div>
        <div className="card stat">
          <b>{professorExercises.length}</b>
          <span>exercices de TD reproduits</span>
        </div>
      </div>

      <section className="section">
        <h2>Légende</h2>
        <div className="row">
          <OriginBadge origin="official" /> <span className="small">Repris des cours et TD du Pr. Qaffou (terminologie, notation et énoncés conservés).</span>
        </div>
        <div className="row mt">
          <OriginBadge origin="supplementary" /> <span className="small">Explications, exemples, visualisations et exercices ajoutés pour faciliter l’apprentissage. Ne remplacent pas le cours.</span>
        </div>
      </section>

      <section className="section">
        <h2>Notations : attention aux variances</h2>
        <BlockView block={notationTable} />
      </section>

      <section className="section">
        <h2>Documents</h2>
        <div className="stack">
          {documents.map((d) => (
            <article key={d.id} className="card">
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0 }}>{d.title}</h3>
                <span className="badge badge-neutral">
                  {d.kind === 'td' ? 'TD' : 'Cours'} · {d.pages} {d.kind === 'td' ? 'pages' : 'diapos'}
                </span>
              </div>
              <p className="small muted">
                {d.author} · {d.year} · fichier <code>{d.file}</code>
              </p>
              <details>
                <summary className="small" style={{ cursor: 'pointer' }}>
                  Plan extrait ({d.outline.length} sections)
                </summary>
                <ul className="small">
                  {d.outline.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </details>
              {d.limitations.length > 0 && (
                <div className="note note-warning mt">
                  <Icon name="warning" />
                  <div>
                    <b className="small">Points relevés lors de l’audit</b>
                    <ul className="small" style={{ margin: '4px 0 0', paddingLeft: '1.2em' }}>
                      {d.limitations.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Couverture des chapitres</h2>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Chapitre</th>
                <th>Origine</th>
                <th>Sources</th>
              </tr>
            </thead>
            <tbody>
              {chapters.map((c) => (
                <tr key={c.id}>
                  <td>
                    <b>{c.number}</b> {c.title}
                  </td>
                  <td>
                    <OriginBadge origin={c.origin} short />
                  </td>
                  <td className="small">{c.sources.length ? c.sources.map((s) => `${documents.find((d) => d.id === s.docId)?.title ?? s.docId} (${s.location})`).join(' ; ') : c.pendingOfficialDocs ? 'En attente du document officiel' : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Ajouter un nouveau document du professeur</h2>
        <div className="card small">
          <ol style={{ margin: 0, paddingLeft: '1.2em' }}>
            <li>Déposer le PDF dans <code>professeur_cours/</code> ou <code>professeur_exercices/</code>.</li>
            <li>Extraire le texte (<code>pdftotext -layout fichier.pdf</code>) et le relire.</li>
            <li>Déclarer le document dans <code>app/src/content/documents.ts</code> (plan, limites constatées).</li>
            <li>Rattacher le chapitre dans <code>curriculum.ts</code> (sources, et retirer <code>pendingOfficialDocs</code>).</li>
            <li>Écrire ou mettre à jour les leçons (<code>content/lessons</code>) et les exercices (<code>content/professor</code>) avec <code>origin: 'official'</code> et la référence de source.</li>
            <li>Lancer <code>npm test</code> : les tests d’intégrité vérifient sources, prérequis, générateurs et corrections.</li>
          </ol>
          <p className="muted" style={{ marginBottom: 0 }}>Procédure détaillée : <code>docs/IMPORT_DOCUMENTS.md</code>.</p>
        </div>
      </section>
    </div>
  )
}
