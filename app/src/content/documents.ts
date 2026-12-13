/**
 * Registre des documents du professeur (Phase 1 — audit).
 * Pour ajouter un document : déposer le PDF dans professeur_cours/ ou professeur_exercices/,
 * l'enregistrer ici, puis référencer son id dans les chapitres / leçons / exercices
 * (voir docs/IMPORT_DOCUMENTS.md).
 */
import type { SourceDocument } from './types'

export const documents: SourceDocument[] = [
  {
    id: 'cours-stat-desc',
    title: 'Statistique descriptive',
    file: 'professeur_cours/Statistique descriptive-Bachelor-IIASD.pdf',
    kind: 'cours',
    author: 'Pr. Abdelaziz Qaffou — EST Béni Mellal, USMS',
    year: '2026-2027',
    pages: 65,
    outline: [
      '1. Introduction à la statistique descriptive : vocabulaire, collecte des données, types de variables, série et distribution statistique, exemples',
      '2. Tableaux statistiques à un caractère : effectif, fréquence, effectifs cumulés et fréquences cumulées, exemples',
      '3. Représentations graphiques : caractère qualitatif, variable quantitative discrète, variable quantitative continue, exemples',
      '4. Indicateurs numériques : indicateurs de position (mode, moyenne, médiane, quartiles), indicateurs de dispersion (étendue, IIQ, variance, écart-type, CV, écart absolu moyen)',
    ],
    limitations: [
      'Les figures 1 à 6 (diagrammes, histogramme, fonctions de répartition) sont des images non extractibles : les graphiques de l’application sont reconstruits à partir des tableaux du cours.',
      'Diapo 41 : le mode de la distribution du lait est affiché 17,66 ; la valeur exacte est 16 + 3 × 5/9 = 17,666… (17,67 en arrondi, 17,66 par troncature).',
      'Le cours ne traite pas la boîte à moustaches ni le coefficient d’asymétrie : ils sont présentés comme compléments.',
      'Diapo 15 : la valeur 19,00 est rangée dans la classe [16;19[ (effectif 7) alors qu’avec des classes [a;b[ elle appartient à [19;22[. La distribution officielle (5, 2, 7, 3, 3) est conservée pour rester cohérent avec les calculs du cours.',
      'Diapo 39 : le mode de « dernier diplôme obtenu » est donné égal à T, alors que le plus grand effectif (14) correspond à S. L’application signale cette coquille.',
    ],
    addedAt: '2026-12-13',
  },
  {
    id: 'cours-va',
    title: 'Variables aléatoires et lois de probabilités',
    file: 'professeur_cours/Variables aléatoires et lois de probabilités.pdf',
    kind: 'cours',
    author: 'Pr. Abdelaziz Qaffou — EST Béni Mellal, USMS',
    year: '2026-2027',
    pages: 56,
    outline: [
      'Introduction : démarche statistique, distinction probabilité / statistique, exemple des ampoules',
      'Définition d’une variable aléatoire, types de variables, exemples d’événements associés',
      'Variables aléatoires discrètes : définition, loi de probabilité, fonction de répartition, espérance, variance',
      'Lois discrètes usuelles : uniforme, Bernoulli, binomiale, hypergéométrique, géométrique, Pascal, binomiale négative, Poisson',
      'Variables aléatoires continues : définition, fonction de répartition, densité, espérance, variance',
      'Lois continues usuelles : uniforme, exponentielle, normale centrée réduite, normale générale',
      'Lois dérivées : khi-deux, Student, Fisher-Snedecor',
    ],
    limitations: [
      'Le cours ne contient pas de chapitre sur les événements, l’univers ou la probabilité conditionnelle : ces prérequis sont fournis comme contenu supplémentaire.',
      'Diapo 47 : la phrase « Cette loi est l’équivalent continu de la loi discrète équirépartie » apparaît aussi pour la loi exponentielle (probable copier-coller depuis la loi uniforme).',
      'La loi géométrique du cours compte le rang du premier succès (k ≥ 1) ; l’exercice 3 du TD N°1 utilise le nombre d’échecs avant le premier succès (k ≥ 0). Les deux conventions sont signalées.',
      'Diapo 55 : les densités de χ², Student et Fisher ne sont pas à connaître (sauf loi normale).',
    ],
    addedAt: '2026-12-13',
  },
  {
    id: 'cours-ep',
    title: 'Inférence statistique — Estimation ponctuelle',
    file: "professeur_cours/Cours d'estimation ponctuelle.pdf",
    kind: 'cours',
    author: 'Pr. Abdelaziz Qaffou — EST Béni Mellal',
    year: '2026-2027',
    pages: 62,
    outline: [
      '1. Distributions d’échantillonnage : introduction, échantillonnage aléatoire simple, caractéristiques d’un EAS (moyenne, variance, (n−1)S²/σ², T de Student, X̄ − Ȳ, rapport des variances)',
      '2. Estimation paramétrique : introduction, estimation ponctuelle, qualité d’un estimateur (sans biais, exhaustif, efficace, convergent), famille exponentielle, méthodes de construction (moments, moindres carrés, maximum de vraisemblance), statistiques complètes, ESBVM (Rao-Blackwell, Lehmann-Scheffé), information de Fisher et efficacité (Cramér-Rao)',
    ],
    limitations: [
      'Notation : dans ce cours S² = (1/(n−1)) Σ (Xi − X̄)² (corrigée) et S*² = (1/n) Σ (Xi − X̄)² (biaisée) — inverse de la notation du TD N°2.',
      'Diapo 40 : « la statistique θ̂MV qui minimise la vraisemblance » — il s’agit de MAXIMISER la vraisemblance (la définition qui suit, L(x, θ̂MV) ≥ L(x, θ), le confirme).',
      'Plusieurs formules des diapos 11, 21, 33, 49-51 et 56 sont partiellement illisibles après extraction ; elles ont été reconstruites à partir du contexte et vérifiées mathématiquement.',
      'Le Théorème Central Limite n’est pas énoncé explicitement ; il est utilisé implicitement (« si n ≥ 30, T ∼ N(0,1) »). Il est présenté en complément.',
    ],
    addedAt: '2026-12-13',
  },
  {
    id: 'cours-ic',
    title: 'Estimation par intervalles de confiance',
    file: 'professeur_cours/Estimation_intervalle_confiance.pdf',
    kind: 'cours',
    author: 'Pr. Abdelaziz Qaffou — EST Béni Mellal, Bachelor IIASD',
    year: '2026-2027',
    pages: 37,
    outline: [
      '1. Introduction et rappel',
      '2. Principe de l’estimation par intervalle de confiance',
      '3. Estimation des paramètres d’une population : moyenne (variance connue), moyenne (variance inconnue), variance, proportion, taille d’un échantillon et précision',
      '4. Comparaison de deux populations : différence de moyennes (variances connues / inconnues), rapport des variances, différence de deux proportions',
    ],
    limitations: [
      'Notation : ce cours note S² la variance biaisée (1/n) et Ŝ² = n S²/(n−1) la variance corrigée ; d’où le facteur √(n−1) dans l’IC de Student. Le TD N°2 utilise S*/√n : les deux écritures sont équivalentes.',
      'Diapo 13 : la borne supérieure est écrite « 10 + 1,6449 × 2/10 = 10,32898 ≈ 10,33 », cohérent avec σ = 2 et n = 100.',
      'Diapo 14 : la borne inférieure unilatérale est annoncée 9,767 ; le calcul 10 − 1,6449 × 2/10 donne 9,671 (inversion de chiffres).',
      'Diapo 29 (taille en précision relative) est partiellement illisible ; la formule n* ≥ z² σ² /(C² µ²) a été reconstruite.',
    ],
    addedAt: '2026-12-13',
  },
  {
    id: 'td1-ep',
    title: 'TD N°1 : Estimation ponctuelle (exercices corrigés)',
    file: 'professeur_exercices/Exercices corrigés (Estimation ponctuelle).pdf',
    kind: 'td',
    author: 'Pr. Abdelaziz Qaffou',
    year: '2026-2027',
    pages: 9,
    outline: [
      '1. Rappels : sans biais, information de Fisher, Cramér-Rao, efficacité, exhaustivité, convergence, EMV',
      '2. Lois discrètes : Ex. 1 Bernoulli, Ex. 2 binomiale, Ex. 3 géométrique, Ex. 4 Poisson',
      '3. Lois continues : Ex. 5 uniforme, Ex. 6 exponentielle, Ex. 7 normale, Ex. 8 estimateur de la moyenne, Ex. 9 estimateur de la variance',
    ],
    limitations: [
      'L’introduction mentionne des tests (Student, proportion, χ²) mais le TD ne contient aucun exercice de test.',
      'Ex. 3 et Ex. 5 : le symbole ≠ a été perdu à l’extraction (« E[p̂n] = p », « E[θ̂n] = θ » doivent se lire ≠ : le texte conclut chaque fois que l’estimateur est biaisé).',
      'Ex. 7 : l’information de Fisher pour σ² semble écrite 1/(2(σ²)⁴) dans la matrice ; la valeur correcte est 1/(2σ⁴) = 1/(2(σ²)²), ce qui redonne bien la borne BCR(σ²) = 2σ⁴/n utilisée ensuite dans le corrigé.',
    ],
    addedAt: '2026-12-13',
  },
  {
    id: 'td2-ic',
    title: 'TD N°2 : Estimation par intervalles de confiance',
    file: 'professeur_exercices/TD-Estimation IC.pdf',
    kind: 'td',
    author: 'Pr. Abdelaziz Qaffou',
    year: '2026-2027',
    pages: 4,
    outline: [
      '1. Rappel des formules d’IC (une population, deux populations indépendantes)',
      '2. Exercices corrigés 1 à 8 : moyenne σ connu, σ inconnu, proportion, variance, différence de moyennes (σ connus / inconnus égaux), différence de proportions, rapport de variances',
    ],
    limitations: ['Aucune limite majeure : toutes les valeurs numériques des corrigés ont été vérifiées par le moteur de calcul (tests automatisés).'],
    addedAt: '2026-12-13',
  },
]

export const documentById = Object.fromEntries(documents.map((d) => [d.id, d]))
