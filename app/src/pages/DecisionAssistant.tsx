/** « Quel test statistique dois-je utiliser ? » — arbre de décision guidé. */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHead } from '../components/Layout'
import { OriginBadge } from '../components/ui/Badges'
import { Icon } from '../components/ui/Icon'
import { Rich, Tex } from '../components/ui/Rich'
import { lessonById } from '../content/lessons'
import type { Origin } from '../content/types'

interface Question {
  kind: 'q'
  text: string
  help?: string
  options: { label: string; hint?: string; next: string }[]
}
interface Result {
  kind: 'r'
  title: string
  origin: Origin
  formula: string
  law: string
  conditions: string[]
  lessonId: string
  note?: string
}

const N: Record<string, Question | Result> = {
  start: {
    kind: 'q',
    text: 'Que cherchez-vous à faire ?',
    options: [
      { label: 'Encadrer un paramètre inconnu', hint: 'intervalle de confiance', next: 'est' },
      { label: 'Décider entre deux hypothèses', hint: 'test d’hypothèse', next: 'test' },
      { label: 'Choisir la taille de l’échantillon', hint: 'pour une précision donnée', next: 'r-size' },
    ],
  },
  est: {
    kind: 'q',
    text: 'Quel paramètre voulez-vous estimer ?',
    options: [
      { label: 'Une moyenne μ', next: 'est-mu' },
      { label: 'Une proportion p', next: 'r-ci-p' },
      { label: 'Une variance σ² (ou un écart-type)', next: 'r-ci-var' },
      { label: 'La différence de deux moyennes μ₁ − μ₂', next: 'est-diff' },
      { label: 'La différence de deux proportions p₁ − p₂', next: 'r-ci-dp' },
      { label: 'Le rapport de deux variances σ₁²/σ₂²', next: 'r-ci-ratio' },
    ],
  },
  'est-mu': {
    kind: 'q',
    text: 'L’écart-type σ de la population est-il connu ?',
    help: 'Si l’énoncé donne seulement l’écart-type de l’échantillon, σ est inconnu.',
    options: [
      { label: 'Oui, σ est connu', next: 'r-ci-z' },
      { label: 'Non, et la population est normale (n quelconque)', next: 'r-ci-t' },
      { label: 'Non, mais l’échantillon est grand (n ≥ 30)', next: 'r-ci-z-large' },
    ],
  },
  'est-diff': {
    kind: 'q',
    text: 'Que sait-on des variances des deux populations ?',
    options: [
      { label: 'σ₁ et σ₂ sont connues', next: 'r-ci-d-known' },
      { label: 'Inconnues mais supposées égales, populations normales', next: 'r-ci-d-pooled' },
      { label: 'Inconnues, grands échantillons (n₁, n₂ ≥ 30)', next: 'r-ci-d-large' },
    ],
  },
  test: {
    kind: 'q',
    text: 'Sur quoi porte l’hypothèse ?',
    options: [
      { label: 'Une moyenne comparée à une valeur μ₀', next: 'test-mu' },
      { label: 'Une proportion comparée à une valeur p₀', next: 'r-t-p' },
      { label: 'Deux moyennes de deux groupes indépendants', next: 'r-t-2mu' },
      { label: 'Deux mesures sur les mêmes individus (avant / après)', next: 'r-t-paired' },
      { label: 'L’égalité de deux variances', next: 'r-t-F' },
      { label: 'L’accord entre des effectifs observés et une loi théorique', next: 'r-t-chi2-fit' },
      { label: 'L’indépendance de deux variables qualitatives (tableau de contingence)', next: 'r-t-chi2-ind' },
      { label: 'L’égalité des moyennes de trois groupes ou plus', next: 'r-t-anova' },
    ],
  },
  'test-mu': {
    kind: 'q',
    text: 'L’écart-type σ de la population est-il connu ?',
    options: [
      { label: 'Oui', next: 'r-t-z' },
      { label: 'Non (population normale ou n ≥ 30)', next: 'r-t-t' },
    ],
  },
  // ------------------------------------------------------------ résultats : intervalles (cours officiel)
  'r-ci-z': { kind: 'r', title: 'IC d’une moyenne, σ connu', origin: 'official', formula: '\\left[\\bar x - u_{1-\\alpha/2}\\dfrac{\\sigma}{\\sqrt n}\\ ;\\ \\bar x + u_{1-\\alpha/2}\\dfrac{\\sigma}{\\sqrt n}\\right]', law: '\\dfrac{\\bar X-\\mu}{\\sigma/\\sqrt n} \\sim \\mathcal N(0;1)', conditions: ['Population normale, ou n ≥ 30 (TCL).', 'σ donné par l’énoncé (population), pas calculé sur l’échantillon.'], lessonId: 'c3-moyenne-sigma-connu' },
  'r-ci-t': { kind: 'r', title: 'IC d’une moyenne, σ inconnu (Student)', origin: 'official', formula: '\\left[\\bar x \\pm t_{n-1;\\,1-\\alpha/2}\\dfrac{s^*}{\\sqrt n}\\right]', law: '\\dfrac{\\bar X-\\mu}{S^*/\\sqrt n} \\sim t(n-1)', conditions: ['Population normale.', 's* : écart-type corrigé (dénominateur n − 1).', 'Lire t avec n − 1 degrés de liberté.'], lessonId: 'c3-moyenne-sigma-inconnu' },
  'r-ci-z-large': { kind: 'r', title: 'IC d’une moyenne, grand échantillon', origin: 'official', formula: '\\left[\\bar x \\pm u_{1-\\alpha/2}\\dfrac{s^*}{\\sqrt n}\\right]', law: '\\dfrac{\\bar X-\\mu}{S^*/\\sqrt n} \\approx \\mathcal N(0;1)', conditions: ['n ≥ 30 : la loi de Student est proche de la normale.', 'On remplace σ par s*.'], lessonId: 'c3-moyenne-sigma-inconnu' },
  'r-ci-p': { kind: 'r', title: 'IC d’une proportion', origin: 'official', formula: '\\left[\\hat p \\pm u_{1-\\alpha/2}\\sqrt{\\dfrac{\\hat p(1-\\hat p)}{n}}\\right]', law: '\\dfrac{F-p}{\\sqrt{p(1-p)/n}} \\approx \\mathcal N(0;1)', conditions: ['n grand (n ≥ 30) et n p̂ ≥ 5, n(1 − p̂) ≥ 5.', 'p̂ = k/n est la fréquence observée.'], lessonId: 'c3-proportion' },
  'r-ci-var': { kind: 'r', title: 'IC d’une variance (χ²)', origin: 'official', formula: '\\left[\\dfrac{(n-1)s^{*2}}{\\chi^2_{n-1;\\,1-\\alpha/2}}\\ ;\\ \\dfrac{(n-1)s^{*2}}{\\chi^2_{n-1;\\,\\alpha/2}}\\right]', law: '\\dfrac{(n-1)S^{*2}}{\\sigma^2} \\sim \\chi^2(n-1)', conditions: ['Population normale (indispensable).', 'Le grand quantile donne la borne inférieure : l’intervalle n’est pas symétrique.'], lessonId: 'c3-variance' },
  'r-ci-dp': { kind: 'r', title: 'IC d’une différence de proportions', origin: 'official', formula: '\\left[(\\hat p_1-\\hat p_2) \\pm u_{1-\\alpha/2}\\sqrt{\\dfrac{\\hat p_1(1-\\hat p_1)}{n_1}+\\dfrac{\\hat p_2(1-\\hat p_2)}{n_2}}\\right]', law: '\\text{approximation normale}', conditions: ['Échantillons indépendants et grands.'], lessonId: 'c3-deux-populations' },
  'r-ci-ratio': { kind: 'r', title: 'IC du rapport de deux variances (Fisher)', origin: 'official', formula: '\\left[\\dfrac{s_1^{*2}/s_2^{*2}}{f_{1-\\alpha/2}(n_1-1;\\,n_2-1)}\\ ;\\ \\dfrac{s_1^{*2}/s_2^{*2}}{f_{\\alpha/2}(n_1-1;\\,n_2-1)}\\right]', law: '\\dfrac{S_1^{*2}/\\sigma_1^2}{S_2^{*2}/\\sigma_2^2} \\sim F(n_1-1;\\,n_2-1)', conditions: ['Deux populations normales, échantillons indépendants.', 'f(ν₁ ; ν₂ ; α/2) = 1 / f(ν₂ ; ν₁ ; 1 − α/2).'], lessonId: 'c3-deux-populations' },
  'r-ci-d-known': { kind: 'r', title: 'IC de μ₁ − μ₂, variances connues', origin: 'official', formula: '\\left[(\\bar x_1-\\bar x_2) \\pm u_{1-\\alpha/2}\\sqrt{\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}}\\right]', law: '\\mathcal N(0;1)', conditions: ['Populations normales ou grands échantillons, indépendants.'], lessonId: 'c3-deux-populations' },
  'r-ci-d-pooled': { kind: 'r', title: 'IC de μ₁ − μ₂, variances égales inconnues', origin: 'official', formula: '\\left[(\\bar x_1-\\bar x_2) \\pm t_{n_1+n_2-2;\\,1-\\alpha/2}\\; s_p\\sqrt{\\tfrac1{n_1}+\\tfrac1{n_2}}\\right],\\ s_p^2=\\dfrac{(n_1-1)s_1^{*2}+(n_2-1)s_2^{*2}}{n_1+n_2-2}', law: 't(n_1+n_2-2)', conditions: ['Populations normales, σ₁ = σ₂ (à vérifier, par exemple avec Fisher).'], lessonId: 'c3-deux-populations' },
  'r-ci-d-large': { kind: 'r', title: 'IC de μ₁ − μ₂, grands échantillons', origin: 'official', formula: '\\left[(\\bar x_1-\\bar x_2) \\pm u_{1-\\alpha/2}\\sqrt{\\dfrac{s_1^{*2}}{n_1}+\\dfrac{s_2^{*2}}{n_2}}\\right]', law: '\\approx \\mathcal N(0;1)', conditions: ['n₁ ≥ 30 et n₂ ≥ 30.'], lessonId: 'c3-deux-populations' },
  'r-size': { kind: 'r', title: 'Taille d’échantillon pour une moyenne', origin: 'official', formula: 'n \\ge \\left(\\dfrac{u_{1-\\alpha/2}\\,\\sigma}{C}\\right)^2 \\quad(\\text{proportion : } n \\ge \\dfrac{u^2\\,p(1-p)}{C^2})', law: 'C = \\text{demi-largeur (précision) souhaitée}', conditions: ['Arrondir toujours à l’entier supérieur.', 'Pour une proportion inconnue, p(1 − p) ≤ 1/4 donne la taille la plus prudente.'], lessonId: 'c3-taille' },
  // ------------------------------------------------------------ résultats : tests (complément)
  'r-t-z': { kind: 'r', title: 'Test de conformité d’une moyenne (z)', origin: 'supplementary', formula: 'Z = \\dfrac{\\bar x - \\mu_0}{\\sigma/\\sqrt n}', law: '\\mathcal N(0;1) \\text{ sous } H_0', conditions: ['σ connu ; population normale ou n ≥ 30.', 'Choisir H₁ (≠, <, >) avant de regarder les données.'], lessonId: 'c4-tests-usuels' },
  'r-t-t': { kind: 'r', title: 'Test de Student pour une moyenne', origin: 'supplementary', formula: 'T = \\dfrac{\\bar x - \\mu_0}{s^*/\\sqrt n}', law: 't(n-1) \\text{ sous } H_0', conditions: ['Population normale (ou n ≥ 30).'], lessonId: 'c4-tests-usuels' },
  'r-t-p': { kind: 'r', title: 'Test de conformité d’une proportion', origin: 'supplementary', formula: 'Z = \\dfrac{\\hat p - p_0}{\\sqrt{p_0(1-p_0)/n}}', law: '\\mathcal N(0;1) \\text{ sous } H_0', conditions: ['n p₀ ≥ 5 et n(1 − p₀) ≥ 5.', 'On utilise p₀ (pas p̂) dans l’erreur-type.'], lessonId: 'c4-tests-usuels' },
  'r-t-2mu': { kind: 'r', title: 'Comparaison de deux moyennes', origin: 'supplementary', formula: 'T = \\dfrac{\\bar x_1-\\bar x_2}{s_p\\sqrt{\\tfrac1{n_1}+\\tfrac1{n_2}}}', law: 't(n_1+n_2-2) \\text{ (variances égales) ; } \\mathcal N(0;1) \\text{ si grands échantillons}', conditions: ['Échantillons indépendants.', 'Populations normales et variances égales pour la version Student.'], lessonId: 'c4-tests-usuels' },
  'r-t-paired': { kind: 'r', title: 'Test sur échantillons appariés', origin: 'supplementary', formula: 'T = \\dfrac{\\bar d}{s_d^*/\\sqrt n},\\quad d_i = x_i - y_i', law: 't(n-1)', conditions: ['Mêmes individus mesurés deux fois : on travaille sur les différences.', 'Différences approximativement normales.'], lessonId: 'c4-tests-usuels', note: 'Erreur fréquente : traiter des mesures appariées comme deux échantillons indépendants.' },
  'r-t-F': { kind: 'r', title: 'Test de Fisher d’égalité des variances', origin: 'supplementary', formula: 'F = \\dfrac{s_1^{*2}}{s_2^{*2}}', law: 'F(n_1-1;\\,n_2-1) \\text{ sous } H_0', conditions: ['Populations normales, échantillons indépendants.'], lessonId: 'c5-chi2-anova' },
  'r-t-chi2-fit': { kind: 'r', title: 'Test du χ² d’ajustement', origin: 'supplementary', formula: '\\chi^2 = \\sum_i \\dfrac{(n_i - n p_i)^2}{n p_i}', law: '\\chi^2(k-1-r)', conditions: ['Effectifs théoriques n pᵢ ≥ 5 (regrouper sinon).', 'r = nombre de paramètres estimés sur les données.'], lessonId: 'c5-chi2-anova' },
  'r-t-chi2-ind': { kind: 'r', title: 'Test du χ² d’indépendance', origin: 'supplementary', formula: '\\chi^2 = \\sum_{i,j} \\dfrac{(n_{ij} - t_{ij})^2}{t_{ij}},\\quad t_{ij} = \\dfrac{n_{i\\cdot}\\, n_{\\cdot j}}{n}', law: '\\chi^2\\big((r-1)(c-1)\\big)', conditions: ['Effectifs théoriques ≥ 5.', 'Variables qualitatives (ou en classes).'], lessonId: 'c5-chi2-anova' },
  'r-t-anova': { kind: 'r', title: 'Analyse de la variance à un facteur', origin: 'supplementary', formula: 'F = \\dfrac{SCE_{inter}/(k-1)}{SCE_{intra}/(n-k)}', law: 'F(k-1;\\,n-k)', conditions: ['k groupes indépendants, normaux, de même variance.'], lessonId: 'c5-chi2-anova', note: 'Comparer k groupes deux à deux par des tests t gonfle le risque de première espèce : l’ANOVA fait un seul test global.' },
}

export default function DecisionAssistant() {
  const [path, setPath] = useState<string[]>(['start'])
  const cur = N[path[path.length - 1]]
  const back = () => setPath((p) => (p.length > 1 ? p.slice(0, -1) : p))
  return (
    <div className="page-narrow">
      <PageHead title="Quel test statistique dois-je utiliser ?">
        <p>Répondez à quelques questions sur votre situation : l’assistant indique la méthode, sa formule, la loi utilisée et les conditions à vérifier.</p>
      </PageHead>
      {path.length > 1 && (
        <div className="crumbs">
          {path.slice(0, -1).map((id, i) => {
            const q = N[id] as Question
            const chosen = q.options.find((o) => o.next === path[i + 1])
            return (
              <span key={id}>
                {i > 0 && ' / '}
                <button type="button" className="btn-quiet" style={{ border: 0, padding: 0, background: 'none', cursor: 'pointer', color: 'var(--majorelle)' }} onClick={() => setPath(path.slice(0, i + 1))}>
                  {chosen?.label}
                </button>
              </span>
            )
          })}
        </div>
      )}
      {cur.kind === 'q' ? (
        <div className="card">
          <h2>{cur.text}</h2>
          {cur.help && <p className="small muted">{cur.help}</p>}
          <div className="stack" style={{ gap: 8 }}>
            {cur.options.map((o) => (
              <button key={o.next} type="button" className="decision-option" onClick={() => setPath((p) => [...p, o.next])}>
                <b>{o.label}</b>
                {o.hint && <span className="small muted"> — {o.hint}</span>}
              </button>
            ))}
          </div>
          {path.length > 1 && (
            <button className="btn btn-ghost btn-sm mt" type="button" onClick={back}>
              <Icon name="arrowLeft" width={16} height={16} /> Question précédente
            </button>
          )}
        </div>
      ) : (
        <div className="card stack" style={{ borderTop: '4px solid var(--majorelle)' }}>
          <div className="row">
            <h2 style={{ margin: 0 }}>{cur.title}</h2>
            <OriginBadge origin={cur.origin} short />
          </div>
          <div className="formula-main" style={{ margin: 0 }}>
            <Tex display>{cur.formula}</Tex>
          </div>
          <p style={{ margin: 0 }}>
            Loi utilisée : <Tex>{cur.law}</Tex>
          </p>
          <div>
            <b>Conditions à vérifier</b>
            <ul style={{ margin: '4px 0 0', paddingLeft: '1.2em' }}>
              {cur.conditions.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          {cur.note && (
            <div className="note note-warning">
              <Icon name="warning" />
              <Rich md={cur.note} />
            </div>
          )}
          {cur.origin === 'supplementary' && <p className="small muted" style={{ margin: 0 }}>Les tests d’hypothèses ne figurent pas dans les documents du professeur disponibles : cette fiche est un complément.</p>}
          <div className="row">
            {lessonById(cur.lessonId) && (
              <Link className="btn" to={`/lecon/${cur.lessonId}`}>
                Ouvrir la leçon « {lessonById(cur.lessonId)!.title} »
              </Link>
            )}
            <button className="btn btn-ghost" type="button" onClick={() => setPath(['start'])}>
              Recommencer
            </button>
            <button className="btn btn-quiet" type="button" onClick={back}>
              Modifier ma dernière réponse
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
