import { Link, useParams } from 'react-router-dom'
import { PageHead } from '../components/Layout'
import { Viz } from '../components/viz/Viz'
import type { VizId } from '../content/types'

const tools: { id: VizId; title: string; desc: string; group: string; props?: Record<string, unknown> }[] = [
  { id: 'normal-explorer', title: 'Loi normale', desc: 'Faites varier μ et σ, calculez P(a ≤ X ≤ b) avec le centrage-réduction.', group: 'Lois' },
  { id: 'distribution-explorer', title: 'Explorateur des lois', desc: 'Normale, Student, χ², Fisher, exponentielle : formes, quantiles, ddl.', group: 'Lois' },
  { id: 'discrete-law', title: 'Lois discrètes', desc: 'Binomiale, Poisson, géométrique : diagramme en bâtons et fonction de répartition.', group: 'Lois' },
  { id: 'venn', title: 'Événements et probabilités', desc: 'Union, intersection, probabilité conditionnelle, indépendance.', group: 'Lois' },
  { id: 'clt-simulator', title: 'Théorème central limite', desc: 'Tirez des échantillons dans des populations très différentes et regardez la loi de X̄.', group: 'Échantillonnage et estimation' },
  { id: 'bias-simulator', title: 'Biais de la variance', desc: 'Pourquoi divise-t-on par n − 1 ? La simulation répond.', group: 'Échantillonnage et estimation' },
  { id: 'likelihood', title: 'Maximum de vraisemblance', desc: 'Déplacez θ et trouvez le sommet de la log-vraisemblance.', group: 'Échantillonnage et estimation' },
  { id: 'ci-visualizer', title: 'Intervalles de confiance', desc: '100 échantillons, 100 intervalles : que signifie « 95 % » ?', group: 'Intervalles et tests' },
  { id: 'hypothesis-visualizer', title: 'Test d’hypothèse', desc: 'Région de rejet, p-valeur, unilatéral ou bilatéral.', group: 'Intervalles et tests' },
  { id: 'descriptive-explorer', title: 'Calculatrice descriptive', desc: 'Saisissez une série : moyenne, médiane, quartiles, variances, boîte à moustaches.', group: 'Statistique descriptive', props: { preset: 'notes' } },
  { id: 'histogram', title: 'Histogramme', desc: 'Classes d’amplitudes inégales : la correction des hauteurs.', group: 'Statistique descriptive', props: { classes: [{ a: 10, b: 13, n: 5 }, { a: 13, b: 16, n: 2 }, { a: 16, b: 19, n: 7 }, { a: 19, b: 22, n: 3 }, { a: 22, b: 25, n: 3 }], showCorrection: true, highlightMode: true } },
  { id: 'box-plot', title: 'Boîte à moustaches', desc: 'Quartiles, écart interquartile et valeurs atypiques.', group: 'Statistique descriptive' },
  { id: 'dispersion-compare', title: 'Comparer des dispersions', desc: 'Même moyenne, dispersions différentes.', group: 'Statistique descriptive', props: { preset: 'livreurs' } },
]

export default function Lab() {
  const { viz } = useParams()
  const tool = tools.find((t) => t.id === viz)
  if (tool)
    return (
      <div className="page">
        <PageHead title={tool.title} crumbs={[{ to: '/labo', label: 'Laboratoire visuel' }]}>
          <p>{tool.desc}</p>
        </PageHead>
        <Viz spec={{ id: tool.id, props: tool.props }} />
      </div>
    )
  const groups = [...new Set(tools.map((t) => t.group))]
  return (
    <div className="page">
      <PageHead title="Laboratoire visuel">
        <p>Des outils interactifs pour voir les notions bouger. Tous les calculs sont faits dans le navigateur avec le moteur statistique testé de l’application.</p>
      </PageHead>
      {groups.map((g) => (
        <section key={g} className="section" style={{ marginTop: 24 }}>
          <h2>{g}</h2>
          <div className="grid grid-3">
            {tools
              .filter((t) => t.group === g)
              .map((t) => (
                <Link key={t.id} to={`/labo/${t.id}`} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <h3 style={{ marginBottom: 4 }}>{t.title}</h3>
                  <p className="small muted" style={{ margin: 0 }}>
                    {t.desc}
                  </p>
                </Link>
              ))}
          </div>
        </section>
      ))}
    </div>
  )
}
