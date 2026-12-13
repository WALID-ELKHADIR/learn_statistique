/** Générateurs — Tests d'hypothèses (CONTENU SUPPLÉMENTAIRE, en attente des documents officiels). */
import * as H from '../../engine/stats/hypothesis'
import * as P from '../../engine/stats/distributions'
import type { Generator } from '../types'
import { choice, gen, numeric, pick, pool, qcm, randInt, round, steps, tex, tol } from './helpers'

const testPool = pool('g.test-pool', ['principe-tests'], 'c4-principe-tests', [
  qcm({ id: 'tp-1', concepts: ['principe-tests'], prompt: 'L’erreur de **première espèce** (type I) consiste à :', solution: 'Rejeter H0 alors qu’elle est vraie. Sa probabilité maximale est le risque α, fixé à l’avance.' }, [['Rejeter H0 alors qu’elle est vraie', true], ['Accepter H0 alors qu’elle est fausse', false, 'C’est l’erreur de type II (risque β).', 'test-errors'], ['Se tromper dans le calcul de la statistique', false]]),
  qcm({ id: 'tp-2', concepts: ['principe-tests'], prompt: 'Une p-valeur de 0,03 avec α = 0,05 conduit à :', solution: 'p-valeur < α : on rejette H0 au niveau 5 %.' }, [['Rejeter H0', true], ['Ne pas rejeter H0', false, 'On rejette quand p-valeur < α.', 'pvalue-decision'], ['Accepter H1 avec 97 % de certitude', false, 'La p-valeur n’est pas la probabilité que H1 soit vraie.', 'pvalue-meaning']]),
  qcm({ id: 'tp-3', concepts: ['principe-tests'], prompt: 'La p-valeur est :', solution: 'La probabilité, **sous H0**, d’observer une statistique au moins aussi extrême que celle observée.' }, [['La probabilité sous H0 d’obtenir un résultat au moins aussi extrême que celui observé', true], ['La probabilité que H0 soit vraie', false, 'Erreur classique : H0 n’est pas aléatoire en statistique fréquentiste.', 'pvalue-meaning'], ['Le risque de type II', false, undefined, 'test-errors']]),
  qcm({ id: 'tp-4', concepts: ['principe-tests'], prompt: 'On teste H0 : µ = 50 contre H1 : µ > 50. Ce test est :', solution: 'Unilatéral à droite : la région de rejet est à droite.' }, [['Unilatéral à droite', true], ['Bilatéral', false, 'Bilatéral si H1 : µ ≠ 50.', 'test-side'], ['Unilatéral à gauche', false, undefined, 'test-side']]),
  qcm({ id: 'tp-5', concepts: ['principe-tests'], prompt: '« Ne pas rejeter H0 » signifie :', solution: 'Les données ne fournissent pas assez de preuves contre H0 ; cela ne prouve pas que H0 est vraie.' }, [['Les données ne permettent pas de rejeter H0 (H0 n’est pas prouvée)', true], ['H0 est démontrée vraie', false, 'Absence de preuve ≠ preuve d’absence.', 'pvalue-meaning']]),
  qcm({ id: 'tp-6', concepts: ['principe-tests'], prompt: 'Lien entre IC bilatéral à 95 % et test bilatéral au risque 5 % sur µ :', solution: 'On rejette H0 : µ = µ0 si et seulement si µ0 n’appartient pas à l’IC à 95 % (même construction). C’est ce que fait le TD N°2 en regardant si 0 ∈ IC.' }, [['On rejette µ = µ0 ssi µ0 ∉ IC₉₅', true], ['Aucun lien', false], ['On rejette ssi µ0 ∈ IC', false, 'C’est l’inverse.', 'ci-zero']]),
])

const pvalueDecision = gen('g.pvalue-decision', ['principe-tests'], 'c4-principe-tests', (rng) => {
  const z = round(pick(rng, [-2.8, -2.2, -1.7, -1.2, 0.8, 1.4, 1.8, 2.1, 2.6, 3.1]), 1)
  const side = pick(rng, ['two', 'right', 'left'] as const)
  const alpha = pick(rng, [0.01, 0.05, 0.1])
  const p = side === 'two' ? 2 * (1 - P.normal.cdf(Math.abs(z))) : side === 'right' ? 1 - P.normal.cdf(z) : P.normal.cdf(z)
  const h1 = { two: 'µ ≠ µ0', right: 'µ > µ0', left: 'µ < µ0' }[side]
  return steps(
    'steps',
    { id: '', concepts: ['principe-tests'], prompt: `Test Z : H0 : µ = µ0 contre H1 : ${h1}. Statistique observée $z_{obs} = ${tex(z, 1)}$, risque α = ${tex(alpha, 2)}.`, solution: `p-valeur ≈ ${tex(p, 4)} ${p < alpha ? '<' : '≥'} α : ${p < alpha ? 'on rejette H0' : 'on ne rejette pas H0'}.` },
    [
      numeric({ id: 'p1', concepts: ['principe-tests'], prompt: 'Calculer la p-valeur (4 décimales).', solution: side === 'two' ? `$2(1-\\Phi(|z|)) = ${tex(p, 4)}$` : side === 'right' ? `$1-\\Phi(z) = ${tex(p, 4)}$` : `$\\Phi(z) = ${tex(p, 4)}$` }, { value: p, tolerance: 0.0015, traps: side === 'two' ? [{ value: p / 2, tolerance: 0.0015, errorTag: 'test-side', feedback: 'Test bilatéral : on double la probabilité d’une queue.' }] : [] }),
      qcm({ id: 'p2', concepts: ['principe-tests'], prompt: 'Décision ?', solution: p < alpha ? 'Rejet de H0.' : 'Non-rejet de H0.' }, [['Rejeter H0', p < alpha, undefined, 'pvalue-decision'], ['Ne pas rejeter H0', p >= alpha, undefined, 'pvalue-decision']]),
    ],
  )
})

const ztest = gen('g.ztest', ['tests-usuels'], 'c4-tests-usuels', (rng) => {
  const mu0 = randInt(rng, 100, 500)
  const sigma = randInt(rng, 10, 60)
  const n = pick(rng, [36, 49, 64, 100])
  const xbar = round(mu0 + (rng() - 0.3) * 3 * (sigma / Math.sqrt(n)), 1)
  const r = H.zTestMean({ xbar, mu0, sigma, n, alpha: 0.05, side: 'two' })
  return steps(
    'problem',
    { id: '', concepts: ['tests-usuels'], prompt: `Une usine affirme que ses sacs de ciment pèsent en moyenne ${mu0} hg (σ = ${sigma} connu). Un contrôle de n = ${n} sacs donne $\\bar x = ${tex(xbar, 1)}$. Test bilatéral au risque 5 %.`, solution: `$z = \\dfrac{${tex(xbar, 1)}-${mu0}}{${sigma}/\\sqrt{${n}}} = ${tex(r.statistic, 3)}$ ; ${Math.abs(r.statistic) > 1.96 ? '|z| > 1,96 : rejet de H0.' : '|z| ≤ 1,96 : non-rejet de H0.'}` },
    [
      numeric({ id: 'p1', concepts: ['tests-usuels'], prompt: 'Statistique de test $z_{obs}$ (3 décimales) ?', solution: `${tex(r.statistic, 3)}` }, { value: r.statistic, tolerance: tol(3), traps: [{ value: (xbar - mu0) / sigma, tolerance: tol(3), errorTag: 'clt-se', feedback: 'On divise par l’erreur-type $\\sigma/\\sqrt n$.' }] }),
      qcm({ id: 'p2', concepts: ['tests-usuels'], prompt: 'Décision au risque 5 % ($z_{0,975} = 1{,}96$) ?', solution: Math.abs(r.statistic) > 1.96 ? 'Rejet de H0.' : 'Non-rejet.' }, [['Rejeter H0', r.reject, undefined, 'pvalue-decision'], ['Ne pas rejeter H0', !r.reject, undefined, 'pvalue-decision']]),
    ],
  )
})

const ttest = gen('g.ttest', ['tests-usuels'], 'c4-tests-usuels', (rng) => {
  const n = pick(rng, [9, 12, 16, 20])
  const mu0 = 12
  const s = round(1 + rng() * 2, 2)
  const xbar = round(mu0 + (rng() - 0.2) * 2, 2)
  const r = H.tTestMean({ xbar, mu0, sStar: s, n, alpha: 0.05, side: 'right' })
  return steps(
    'steps',
    { id: '', concepts: ['tests-usuels'], prompt: `On veut montrer qu’une nouvelle méthode augmente la note moyenne au-delà de 12. Sur n = ${n} étudiants (notes supposées normales) : $\\bar x = ${tex(xbar, 2)}$, $s^* = ${tex(s, 2)}$. H0 : µ = 12 contre H1 : µ > 12, α = 5 %.`, solution: `$t = ${tex(r.statistic, 3)}$, $t_{${n - 1};0,95} = ${tex(r.critical[0], 3)}$ : ${r.reject ? 'rejet de H0' : 'non-rejet de H0'}.` },
    [
      choice('method', { id: 'p0', concepts: ['tests-usuels'], prompt: 'Quel test ?', solution: 'σ inconnu, population normale, petit n : test t de Student à n − 1 ddl.' }, [['Test t de Student', true], ['Test Z', false, 'σ est inconnu.', 'z-vs-t'], ['Test du χ²', false]]),
      numeric({ id: 'p1', concepts: ['tests-usuels'], prompt: 'Statistique $t_{obs}$ (3 décimales) ?', solution: `$\\dfrac{${tex(xbar, 2)}-12}{${tex(s, 2)}/\\sqrt{${n}}} = ${tex(r.statistic, 3)}$` }, { value: r.statistic, tolerance: tol(3) }),
      qcm({ id: 'p2', concepts: ['tests-usuels'], prompt: `Décision ($t_{${n - 1};\\,0,95} = ${tex(r.critical[0], 3)}$) ?`, solution: r.reject ? 'Rejet de H0.' : 'Non-rejet de H0.' }, [['Rejeter H0', r.reject, undefined, 'pvalue-decision'], ['Ne pas rejeter H0', !r.reject, undefined, 'pvalue-decision']]),
    ],
  )
})

const testChoice = pool('g.test-choice', ['choix-test'], 'c4-tests-usuels', [
  choice('method', { id: 'tc-1', concepts: ['choix-test'], prompt: 'Le sexe et le choix de filière sont-ils liés ? (tableau de contingence)', solution: 'Deux variables qualitatives : test du χ² d’indépendance.' }, [['χ² d’indépendance', true], ['Test t', false, undefined, 'test-choice'], ['ANOVA', false, 'L’ANOVA compare des moyennes.', 'test-choice']]),
  choice('method', { id: 'tc-2', concepts: ['choix-test'], prompt: 'Comparer les moyennes de **trois** groupes ou plus (populations normales, même variance).', solution: 'ANOVA à un facteur (statistique F).' }, [['ANOVA', true], ['Plusieurs tests t successifs', false, 'Cela gonfle le risque global de type I.', 'test-choice'], ['χ² d’adéquation', false]]),
  choice('method', { id: 'tc-3', concepts: ['choix-test'], prompt: 'Un dé est-il équilibré ? (effectifs observés des 6 faces)', solution: 'Comparer une distribution observée à une loi théorique : χ² d’adéquation.' }, [['χ² d’adéquation', true], ['χ² d’indépendance', false, 'Une seule variable ici.', 'test-choice'], ['Test F', false]]),
  choice('method', { id: 'tc-4', concepts: ['choix-test'], prompt: 'Mêmes étudiants mesurés avant et après une formation.', solution: 'Échantillons **appariés** : test t sur les différences.' }, [['Test t apparié (sur les différences)', true], ['Test t pour échantillons indépendants', false, 'Les mesures portent sur les mêmes individus.', 'paired'], ['χ² d’indépendance', false]]),
  choice('method', { id: 'tc-5', concepts: ['choix-test'], prompt: 'Deux machines ont-elles la même variabilité ? (populations normales)', solution: 'Test F de Fisher d’égalité des variances.' }, [['Test F de Fisher', true], ['Test t', false, 'Le test t compare des moyennes.', 'test-choice'], ['ANOVA', false]]),
])

const chi2Indep = gen('g.chi2-indep', ['tests-avances'], 'c5-chi2-anova', (rng) => {
  const t = [
    [randInt(rng, 15, 40), randInt(rng, 15, 40)],
    [randInt(rng, 15, 40), randInt(rng, 15, 40)],
  ]
  const r = H.chiSquareIndependence(t, 0.05)
  return steps(
    'steps',
    { id: '', concepts: ['tests-avances'], prompt: `Lien entre le fait de prendre un petit-déjeuner et la réussite à l’examen :\n$$\\begin{array}{l|cc} & \\text{Réussite} & \\text{Échec}\\\\\\hline \\text{Petit-déj.} & ${t[0][0]} & ${t[0][1]}\\\\ \\text{Sans} & ${t[1][0]} & ${t[1][1]}\\end{array}$$\nTest du χ² d’indépendance au risque 5 %.`, solution: `$\\chi^2_{obs} = ${tex(r.statistic, 3)}$, ddl = 1, seuil $\\chi^2_{1;0,95} = 3{,}841$ : ${r.reject ? 'dépendance significative' : 'pas de lien significatif'}.` },
    [
      numeric({ id: 'p1', concepts: ['tests-avances'], prompt: 'Effectif théorique de la case (Petit-déj., Réussite) sous H0 (2 décimales) ?', solution: `$\\dfrac{n_{1\\cdot}\\,n_{\\cdot1}}{N} = ${tex(r.expected[0][0], 2)}$` }, { value: r.expected[0][0], tolerance: tol(2) }),
      numeric({ id: 'p2', concepts: ['tests-avances'], prompt: 'Statistique $\\chi^2_{obs}$ (3 décimales) ?', solution: `${tex(r.statistic, 3)}` }, { value: r.statistic, tolerance: 0.002 }),
      numeric({ id: 'p3', concepts: ['tests-avances'], prompt: 'Nombre de degrés de liberté ?', solution: '(2 − 1)(2 − 1) = 1' }, { value: 1, tolerance: 0, traps: [{ value: 4, tolerance: 0, errorTag: 'ddl', feedback: 'ddl = (lignes − 1)(colonnes − 1).' }, { value: 3, tolerance: 0, errorTag: 'ddl', feedback: 'ddl = (lignes − 1)(colonnes − 1).' }] }),
      qcm({ id: 'p4', concepts: ['tests-avances'], prompt: 'Décision ($\\chi^2_{1;\\,0,95} = 3{,}841$) ?', solution: r.reject ? 'Rejet de l’indépendance.' : 'Non-rejet.' }, [['Rejeter H0 (variables liées)', r.reject, undefined, 'pvalue-decision'], ['Ne pas rejeter H0', !r.reject, undefined, 'pvalue-decision']]),
    ],
  )
})

const advancedPool = pool('g.advanced-pool', ['tests-avances'], 'c5-chi2-anova', [
  qcm({ id: 'ad-1', concepts: ['tests-avances'], prompt: 'Condition usuelle d’application du test du χ² :', solution: 'Effectifs théoriques (attendus) ≥ 5 dans chaque case.' }, [['Effectifs théoriques ≥ 5 dans chaque case', true], ['Effectifs observés ≥ 30', false], ['Variables quantitatives normales', false, 'Le χ² porte sur des effectifs de catégories.', 'test-choice']]),
  qcm({ id: 'ad-2', concepts: ['tests-avances'], prompt: 'ANOVA : la statistique F compare :', solution: 'La variance INTER-groupes à la variance INTRA-groupes. Si les moyennes diffèrent, l’inter domine et F est grand.' }, [['Variabilité inter-groupes / variabilité intra-groupes', true], ['Les médianes des groupes', false], ['Les effectifs des groupes', false]]),
  qcm({ id: 'ad-3', concepts: ['tests-avances'], prompt: 'Test du χ² d’adéquation à une loi de Poisson dont on a estimé λ, avec k = 6 classes. ddl = ?', solution: 'ddl = k − 1 − (nombre de paramètres estimés) = 6 − 1 − 1 = 4.' }, [['4', true], ['5', false, 'On retire aussi 1 ddl par paramètre estimé.', 'ddl'], ['6', false, undefined, 'ddl']]),
])

export const testGenerators: Generator[] = [testPool, pvalueDecision, ztest, ttest, testChoice, chi2Indep, advancedPool]
