/**
 * Architecture du parcours (Phase 2).
 * Étapes A et B = prérequis, étape C = cours officiel de statistique inférentielle.
 * L'ordre et les titres des chapitres officiels reprennent ceux des documents du Pr. Qaffou.
 */
import type { Chapter, Stage, Territory } from './types'

export const stages: Stage[] = [
  { id: 'A', title: 'Fondations de la statistique descriptive', subtitle: 'Décrire et résumer des données', kind: 'prerequisite' },
  { id: 'B', title: 'Fondations des probabilités', subtitle: 'Modéliser le hasard', kind: 'prerequisite' },
  { id: 'C', title: 'Statistique inférentielle', subtitle: 'Le cours officiel du module M116', kind: 'main' },
]

export const territories: Territory[] = [
  { id: 't-fondations', stage: 'A', name: 'Vallée des données', tagline: 'Tableaux, graphiques et indicateurs', color: 'var(--t1)', chapterIds: ['A1', 'A2', 'A3', 'A4', 'A5'] },
  { id: 't-probas', stage: 'B', name: 'Monde des probabilités', tagline: 'Événements, variables aléatoires et lois', color: 'var(--t2)', chapterIds: ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'] },
  { id: 't-echantillonnage', stage: 'C', name: 'Échantillonnage et estimation', tagline: 'De l’échantillon à la population', color: 'var(--t3)', chapterIds: ['C1', 'C2'] },
  { id: 't-ic', stage: 'C', name: 'Territoire des intervalles de confiance', tagline: 'Encadrer un paramètre inconnu', color: 'var(--t4)', chapterIds: ['C3'] },
  { id: 't-tests', stage: 'C', name: 'Tests d’hypothèses', tagline: 'Décider avec un risque contrôlé', color: 'var(--t5)', chapterIds: ['C4'] },
  { id: 't-avances', stage: 'C', name: 'Tests statistiques avancés', tagline: 'χ², Fisher, ANOVA', color: 'var(--t6)', chapterIds: ['C5'] },
]

export const chapters: Chapter[] = [
  // ------------------------------------------------------------ ÉTAPE A
  {
    id: 'A1', stage: 'A', territoryId: 't-fondations', number: 'A1', origin: 'official',
    title: 'Introduction à la statistique descriptive',
    sources: [{ docId: 'cours-stat-desc', location: 'diapos 4-15' }],
    summary: 'Vocabulaire statistique, collecte des données, types de variables, série et distribution statistique.',
    prerequisites: [], lessonIds: ['a1-vocabulaire', 'a1-variables'],
    assessment: { generators: ['g.vocab', 'g.var-type', 'g.serie-distribution'], questionCount: 8 },
  },
  {
    id: 'A2', stage: 'A', territoryId: 't-fondations', number: 'A2', origin: 'official',
    title: 'Tableaux statistiques à un caractère',
    sources: [{ docId: 'cours-stat-desc', location: 'diapos 16-23' }],
    summary: 'Effectif, fréquence, effectifs cumulés et fréquences cumulées (croissants et décroissants).',
    prerequisites: ['A1'], lessonIds: ['a2-tableaux'],
    assessment: { generators: ['g.freq', 'g.cumul', 'g.cumul-interpret'], questionCount: 8 },
  },
  {
    id: 'A3', stage: 'A', territoryId: 't-fondations', number: 'A3', origin: 'official',
    title: 'Représentations graphiques',
    sources: [{ docId: 'cours-stat-desc', location: 'diapos 24-37' }],
    summary: 'Diagrammes en bâtons, en barres et circulaires ; fonction de répartition en escalier ; histogrammes et courbes cumulatives.',
    prerequisites: ['A2'], lessonIds: ['a3-graph-qual-discret', 'a3-graph-continu'],
    assessment: { generators: ['g.graph-choice', 'g.pie-angle', 'g.step-cdf', 'g.hist-height', 'g.hist-read'], questionCount: 8 },
  },
  {
    id: 'A4', stage: 'A', territoryId: 't-fondations', number: 'A4', origin: 'official',
    title: 'Indicateurs numériques',
    sources: [{ docId: 'cours-stat-desc', location: 'diapos 38-64' }],
    summary: 'Indicateurs de position (mode, moyenne, médiane, quartiles) et de dispersion (étendue, IIQ, variance, écart-type, CV, écart absolu moyen).',
    prerequisites: ['A3'], lessonIds: ['a4-mode', 'a4-moyenne', 'a4-mediane-quartiles', 'a4-dispersion'],
    assessment: { generators: ['g.mode-discrete', 'g.mode-grouped', 'g.mean-weighted', 'g.mean-grouped', 'g.median', 'g.quartiles', 'g.grouped-median', 'g.variance', 'g.std-vs-var', 'g.cv'], questionCount: 10 },
  },
  {
    id: 'A5', stage: 'A', territoryId: 't-fondations', number: 'A5', origin: 'supplementary',
    title: 'Comprendre la dispersion',
    sources: [],
    summary: 'Pourquoi la moyenne ne suffit pas : variabilité, comparaison de séries, interprétation de l’écart-type.',
    prerequisites: ['A4'], lessonIds: ['a5-dispersion-sens'],
    assessment: { generators: ['g.compare-dispersion', 'g.std-interpret', 'g.cv', 'g.std-vs-var'], questionCount: 6 },
  },
  // ------------------------------------------------------------ ÉTAPE B
  {
    id: 'B1', stage: 'B', territoryId: 't-probas', number: 'B1', origin: 'supplementary',
    title: 'Introduction aux probabilités',
    sources: [],
    summary: 'Expérience aléatoire, univers, événements, complémentaire, union, intersection, règles de calcul.',
    prerequisites: ['A1', 'A2', 'A3', 'A4', 'A5'], lessonIds: ['b1-evenements'],
    assessment: { generators: ['g.events', 'g.complement-union'], questionCount: 6 },
  },
  {
    id: 'B2', stage: 'B', territoryId: 't-probas', number: 'B2', origin: 'supplementary',
    title: 'Probabilité conditionnelle',
    sources: [],
    summary: 'Probabilité conditionnelle, règle de multiplication, événements indépendants et dépendants.',
    prerequisites: ['B1'], lessonIds: ['b2-conditionnelle'],
    assessment: { generators: ['g.conditional', 'g.independence'], questionCount: 6 },
  },
  {
    id: 'B3', stage: 'B', territoryId: 't-probas', number: 'B3', origin: 'official',
    title: 'Variables aléatoires discrètes',
    sources: [{ docId: 'cours-va', location: 'diapos 4-15' }],
    summary: 'Définition d’une variable aléatoire, loi de probabilité, fonction de répartition, espérance et variance.',
    prerequisites: ['B2'], lessonIds: ['b3-va-discrete', 'b3-esperance-variance'],
    assessment: { generators: ['g.va-law', 'g.cdf-discrete', 'g.expectation', 'g.variance-va', 'g.linearity'], questionCount: 8 },
  },
  {
    id: 'B4', stage: 'B', territoryId: 't-probas', number: 'B4', origin: 'official',
    title: 'Lois discrètes usuelles',
    sources: [{ docId: 'cours-va', location: 'diapos 16-38' }],
    summary: 'Uniforme, Bernoulli, binomiale, hypergéométrique, géométrique, Pascal, binomiale négative, Poisson.',
    prerequisites: ['B3'], lessonIds: ['b4-bernoulli-binomiale', 'b4-hyper-geo-pascal', 'b4-poisson'],
    assessment: { generators: ['g.binomial-prob', 'g.binomial-moments', 'g.law-recognition', 'g.geometric', 'g.hypergeom', 'g.poisson-prob'], questionCount: 9 },
  },
  {
    id: 'B5', stage: 'B', territoryId: 't-probas', number: 'B5', origin: 'official',
    title: 'Variables aléatoires continues et loi normale',
    sources: [{ docId: 'cours-va', location: 'diapos 39-50' }],
    summary: 'Densité, fonction de répartition, espérance, variance ; lois uniforme, exponentielle et normale.',
    prerequisites: ['B4'], lessonIds: ['b5-va-continue', 'b5-normale'],
    assessment: { generators: ['g.density-uniform', 'g.exponential', 'g.normal-standardize', 'g.normal-prob', 'g.normal-quantile'], questionCount: 8 },
  },
  {
    id: 'B6', stage: 'B', territoryId: 't-probas', number: 'B6', origin: 'official',
    title: 'Lois du khi-deux, de Student et de Fisher',
    sources: [{ docId: 'cours-va', location: 'diapos 51-55' }],
    summary: 'Construction à partir de la loi normale, degrés de liberté, lecture des tables.',
    prerequisites: ['B5'], lessonIds: ['b6-chi2-student-fisher'],
    assessment: { generators: ['g.derived-laws', 'g.table-read'], questionCount: 6 },
  },
  // ------------------------------------------------------------ ÉTAPE C (officielle)
  {
    id: 'C1', stage: 'C', territoryId: 't-echantillonnage', number: 'C1', origin: 'official',
    title: 'Distributions d’échantillonnage',
    sources: [{ docId: 'cours-ep', location: 'diapos 4-15' }],
    summary: 'Inférence, échantillonnage aléatoire simple, statistique, lois de X̄, de (n−1)S²/σ², de T, de X̄ − Ȳ et du rapport des variances.',
    prerequisites: ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'], lessonIds: ['c1-eas', 'c1-moyenne-tcl', 'c1-variance-student'],
    assessment: { generators: ['g.eas-pool', 'g.se-mean', 'g.clt-prob', 'g.clt-pool', 'g.finite-correction', 'g.sampling-law-choice', 'g.chi2-sample-variance'], questionCount: 9 },
  },
  {
    id: 'C2', stage: 'C', territoryId: 't-echantillonnage', number: 'C2', origin: 'official',
    title: 'Estimation paramétrique — estimation ponctuelle',
    sources: [{ docId: 'cours-ep', location: 'diapos 16-61' }, { docId: 'td1-ep', location: 'Exercices 1-9' }],
    summary: 'Estimateur, biais, exhaustivité, efficacité, convergence, famille exponentielle, moments, moindres carrés, maximum de vraisemblance, ESBVM, information de Fisher, Cramér-Rao.',
    prerequisites: ['C1'], lessonIds: ['c2-qualites', 'c2-exhaustivite', 'c2-moments', 'c2-emv', 'c2-esbvm', 'c2-fisher-cr'],
    assessment: { generators: ['g.bias-calc', 'g.estimator-pool', 'g.eq-efficiency', 'g.sufficiency-pool', 'g.moments', 'g.mle', 'g.mle-numeric', 'g.esbvm-pool', 'g.fisher-info', 'g.cr-pool'], questionCount: 10 },
  },
  {
    id: 'C3', stage: 'C', territoryId: 't-ic', number: 'C3', origin: 'official',
    title: 'Estimation par intervalles de confiance',
    sources: [{ docId: 'cours-ic', location: 'diapos 1-37' }, { docId: 'td2-ic', location: 'Exercices 1-8' }],
    summary: 'Principe, IC d’une moyenne (σ connu / inconnu), d’une variance, d’une proportion, taille d’échantillon, comparaison de deux populations.',
    prerequisites: ['C2'], lessonIds: ['c3-principe', 'c3-moyenne-sigma-connu', 'c3-moyenne-sigma-inconnu', 'c3-variance', 'c3-proportion', 'c3-taille', 'c3-deux-populations'],
    assessment: { generators: ['g.ci-meaning', 'g.ci-mean-z', 'g.ci-mean-t', 'g.ci-variance', 'g.ci-proportion', 'g.sample-size', 'g.ci-diff-known', 'g.ci-pooled', 'g.ci-diff-prop', 'g.ci-ratio', 'g.ci-method-choice'], questionCount: 10 },
  },
  {
    id: 'C4', stage: 'C', territoryId: 't-tests', number: 'C4', origin: 'supplementary', pendingOfficialDocs: true,
    title: 'Tests d’hypothèses',
    sources: [],
    summary: 'H0, H1, risque α, statistique de test, région critique, p-valeur, erreurs de type I et II, tests unilatéraux et bilatéraux. En attente des documents officiels.',
    prerequisites: ['C3'], lessonIds: ['c4-principe-tests', 'c4-tests-usuels'],
    assessment: { generators: ['g.test-pool', 'g.pvalue-decision', 'g.ztest', 'g.ttest', 'g.test-choice'], questionCount: 8 },
  },
  {
    id: 'C5', stage: 'C', territoryId: 't-avances', number: 'C5', origin: 'supplementary', pendingOfficialDocs: true,
    title: 'Tests statistiques avancés',
    sources: [],
    summary: 'Test du χ² d’adéquation et d’indépendance, test F de Fisher, aperçu de l’ANOVA. En attente des documents officiels.',
    prerequisites: ['C4'], lessonIds: ['c5-chi2-anova'],
    assessment: { generators: ['g.chi2-indep', 'g.test-choice', 'g.advanced-pool'], questionCount: 6 },
  },
]

export const chapterById = Object.fromEntries(chapters.map((c) => [c.id, c]))
export const territoryById = Object.fromEntries(territories.map((t) => [t.id, t]))
