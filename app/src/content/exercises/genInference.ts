/** Générateurs — Étape C : distributions d'échantillonnage, estimation ponctuelle, intervalles de confiance. */
import * as P from '../../engine/stats/distributions'
import type { Exercise, Generator } from '../types'
import { choice, fr, gen, numeric, pick, pool, qcm, randInt, round, steps, tex, tol, type Rng } from './helpers'

const ep = (location: string) => ({ docId: 'cours-ep', location })
const ic = (location: string) => ({ docId: 'cours-ic', location })

// ================================================================ C1

const easPool = pool('g.eas-pool', ['eas'], 'c1-eas', [
  qcm({ id: 'eas-1', concepts: ['eas'], origin: 'official', source: ep('diapo 7'), prompt: 'Un échantillon aléatoire simple (EAS) de taille n est :', solution: 'Un ensemble de n variables aléatoires $X_1,…,X_n$ **indépendantes et identiquement distribuées** (i.i.d.), de même loi que X.' }, [['Un ensemble de n v.a. i.i.d. de même loi que X', true], ['Les n valeurs numériques observées', false, 'Ce sont les réalisations $x_1,…,x_n$ de l’échantillon.', 'va-vs-realisation'], ['n individus choisis par l’enquêteur selon son jugement', false, 'C’est un échantillon non aléatoire.', 'eas-def']]),
  qcm({ id: 'eas-2', concepts: ['eas'], origin: 'official', source: ep('diapo 8'), prompt: '$T = \\sum_{i=1}^n (X_i - \\mu)^2$ avec $\\mu$ **inconnue** est-elle une statistique ?', solution: 'Non : une statistique ne dépend que de l’échantillon. Si µ est inconnue, T est une variable aléatoire mais pas une statistique (exemple du cours).' }, [['Non, car elle dépend du paramètre inconnu µ', true], ['Oui, toute fonction des $X_i$ est une statistique', false, 'Elle doit être calculable à partir de l’échantillon seul.', 'statistic-def']]),
  qcm({ id: 'eas-3', concepts: ['eas'], origin: 'official', source: ep('diapo 6'), prompt: 'Un EAS **sans remise** dans une population finie :', solution: 'Le tirage sans remise rend les $X_i$ dépendants ; on applique alors une correction de population finie. Avec remise (ou population infinie) : indépendance.' }, [['Ne donne pas des $X_i$ indépendants', true], ['Donne des $X_i$ indépendants', false, 'C’est le cas avec remise.', 'independence-test']]),
  qcm({ id: 'eas-4', concepts: ['eas'], origin: 'official', source: ep('diapo 4'), prompt: 'L’inférence statistique consiste à :', solution: 'Généraliser à la population les résultats observés sur un échantillon.' }, [['Généraliser à la population des résultats observés sur un échantillon', true], ['Décrire un échantillon par des tableaux et graphiques', false, 'C’est la statistique descriptive.'], ['Calculer exactement les paramètres en interrogeant toute la population', false]]),
  qcm({ id: 'eas-5', concepts: ['eas'], prompt: 'On note $\\bar X$ (majuscule) et $\\bar x$ (minuscule). Différence ?', solution: '$\\bar X$ est une **variable aléatoire** (elle varie d’un échantillon à l’autre) ; $\\bar x$ est sa **réalisation**, un nombre calculé sur l’échantillon observé.' }, [['$\\bar X$ est une variable aléatoire, $\\bar x$ un nombre observé', true], ['Aucune, c’est une convention typographique', false, undefined, 'va-vs-realisation'], ['$\\bar X$ est la moyenne de la population', false, 'La moyenne de la population est µ.', 'confuse-population-echantillon']]),
])

const seMean = gen('g.se-mean', ['erreur-type'], 'c1-moyenne-tcl', (rng) => {
  const sigma = randInt(rng, 4, 30)
  const n = pick(rng, [16, 25, 36, 49, 64, 100, 144])
  return numeric(
    { id: '', concepts: ['erreur-type'], origin: 'official', source: ep('diapo 9'), prompt: `Les dépenses des clients d’un supermarché ont un écart-type $\\sigma = ${sigma}$ DH. Pour des échantillons de taille $n = ${n}$, calculer l’écart-type de $\\bar X$ (**erreur-type**), arrondi à $10^{-3}$.`, solution: `$V(\\bar X) = \\dfrac{\\sigma^2}{n}$ donc $\\sigma_{\\bar X} = \\dfrac{\\sigma}{\\sqrt n} = \\dfrac{${sigma}}{${Math.sqrt(n)}} = ${tex(sigma / Math.sqrt(n), 3)}$ DH. Plus n est grand, plus $\\bar X$ est précise.`, difficulty: 1 },
    { value: sigma / Math.sqrt(n), tolerance: tol(3), traps: [{ value: sigma / n, tolerance: tol(3), errorTag: 'se-sqrt', feedback: 'On divise σ par $\\sqrt n$, pas par n.' }, { value: (sigma * sigma) / n, tolerance: tol(3), errorTag: 'variance-std-confusion', feedback: 'Ceci est la VARIANCE de $\\bar X$ ; l’erreur-type est sa racine.' }] },
  )
})

const cltProb = gen('g.clt-prob', ['tcl'], 'c1-moyenne-tcl', (rng) => {
  const mu = randInt(rng, 40, 80)
  const sigma = randInt(rng, 8, 20)
  const n = pick(rng, [36, 49, 64, 100])
  const se = sigma / Math.sqrt(n)
  const c = round(mu + pick(rng, [-1.5, -1, 1, 1.5, 2]) * se, 1)
  const z = (c - mu) / se
  const above = c > mu
  const v = above ? 1 - P.normal.cdf(z) : P.normal.cdf(z)
  return numeric(
    { id: '', concepts: ['tcl', 'erreur-type'], prompt: `Le temps de connexion quotidien des utilisateurs d’une application a pour moyenne µ = ${mu} min et écart-type σ = ${sigma} min (loi inconnue). On tire un échantillon de n = ${n} utilisateurs. Probabilité que la moyenne d’échantillon soit ${above ? 'supérieure' : 'inférieure'} à ${tex(c, 1)} min ? (arrondir à $10^{-3}$)`, solution: `n ≥ 30 : par le TCL, $\\bar X \\approx \\mathcal N\\left(${mu} ; \\left(\\tfrac{${sigma}}{\\sqrt{${n}}}\\right)^2\\right)$, erreur-type $${tex(se, 3)}$. $z = \\dfrac{${tex(c, 1)}-${mu}}{${tex(se, 3)}} = ${tex(z, 3)}$, d’où $P \\approx ${tex(v, 3)}$.`, difficulty: 3 },
    { value: v, tolerance: 0.003, traps: [{ value: above ? 1 - P.normal.cdf((c - mu) / sigma) : P.normal.cdf((c - mu) / sigma), tolerance: 0.003, errorTag: 'clt-se', feedback: 'Vous avez standardisé avec σ : pour une MOYENNE d’échantillon, il faut l’erreur-type $\\sigma/\\sqrt n$.' }] },
  )
})

const cltPool = pool('g.clt-pool', ['tcl'], 'c1-moyenne-tcl', [
  qcm({ id: 'clt-1', concepts: ['tcl'], prompt: 'Le Théorème Central Limite affirme que, pour n grand :', solution: 'Quelle que soit la loi de la population (de variance finie), la loi de $\\bar X$ est approximativement $\\mathcal N(\\mu, \\sigma^2/n)$.' }, [['La loi de $\\bar X$ est approximativement normale, quelle que soit la loi de X (variance finie)', true], ['La population devient normale', false, 'La population ne change pas ! C’est la loi de la MOYENNE qui devient normale.', 'clt-population'], ['$\\bar X$ devient égal à µ', false, 'Il se rapproche de µ (loi des grands nombres) mais reste aléatoire.', 'clt-population']]),
  qcm({ id: 'clt-2', concepts: ['tcl'], prompt: 'Si l’on multiplie la taille d’échantillon par 4, l’erreur-type $\\sigma/\\sqrt n$ est :', solution: '$\\sigma/\\sqrt{4n} = \\frac12 \\cdot \\sigma/\\sqrt n$ : divisée par 2.' }, [['Divisée par 2', true], ['Divisée par 4', false, 'La racine carrée : $\\sqrt 4 = 2$.', 'se-sqrt'], ['Inchangée', false]]),
  qcm({ id: 'clt-3', concepts: ['tcl'], prompt: 'La population est normale $\\mathcal N(\\mu,\\sigma^2)$ et n = 5. La loi de $\\bar X$ est :', solution: 'Si la population est normale, $\\bar X \\sim \\mathcal N(\\mu, \\sigma^2/n)$ **exactement**, même pour n petit. Le TCL n’est utile que si la population n’est pas normale.' }, [['Exactement $\\mathcal N(\\mu, \\sigma^2/5)$', true], ['Inconnue car n < 30', false, 'Pour une population normale, pas besoin de n ≥ 30.', 'clt-conditions'], ['$\\mathcal N(\\mu, \\sigma^2)$', false, 'La variance est divisée par n.', 'se-sqrt']]),
  qcm({ id: 'clt-4', concepts: ['tcl'], prompt: 'Une population très asymétrique (revenus). Avec n = 8, peut-on supposer $\\bar X$ normale ?', solution: 'Non : population non normale et petit n, l’approximation du TCL n’est pas fiable (règle pratique : n ≥ 30).' }, [['Non, n est trop petit pour appliquer le TCL', true], ['Oui, le TCL s’applique toujours', false, 'Le TCL est un résultat pour n grand.', 'clt-conditions']]),
])

const finiteCorrection = gen('g.finite-correction', ['erreur-type'], 'c1-moyenne-tcl', (rng) => {
  const N = pick(rng, [200, 300, 500, 1000])
  const n = pick(rng, [40, 50, 80, 100])
  const sigma = randInt(rng, 5, 15)
  const v = ((sigma * sigma) / n) * ((N - n) / (N - 1))
  return numeric(
    { id: '', concepts: ['erreur-type'], origin: 'official', source: ep('diapo 9'), prompt: `Population finie de N = ${N} salariés, σ = ${sigma}. Échantillon de n = ${n} tiré **sans remise**. Calculer $V(\\bar X)$ avec la correction de population finie (arrondir à $10^{-3}$).`, solution: `$V(\\bar X) = \\dfrac{\\sigma^2}{n}\\times\\dfrac{N-n}{N-1} = \\dfrac{${sigma * sigma}}{${n}}\\times\\dfrac{${N - n}}{${N - 1}} \\approx ${tex(v, 3)}$.`, difficulty: 2 },
    { value: v, tolerance: tol(3), traps: [{ value: (sigma * sigma) / n, tolerance: tol(3), errorTag: 'finite-correction', feedback: 'Sans remise dans une population finie, il faut multiplier par $(N-n)/(N-1)$.' }] },
  )
})

const samplingLawChoice = pool('g.sampling-law-choice', ['lois-echantillonnage'], 'c1-variance-student', [
  choice('method', { id: 'slc-1', concepts: ['lois-echantillonnage'], origin: 'official', source: ep('diapo 11'), prompt: 'Population normale. Quelle est la loi de $(n-1)\\dfrac{S^2}{\\sigma^2}$ (S² corrigée) ?', solution: '$(n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$ : on perd un degré de liberté car on a estimé µ par $\\bar X$.' }, [['$\\chi^2_{n-1}$', true], ['$\\chi^2_n$', false, 'Un ddl est perdu en estimant µ.', 'ddl'], ['$t(n-1)$', false, undefined, 'lois-echantillonnage'], ['$\\mathcal N(0,1)$', false]]),
  choice('method', { id: 'slc-2', concepts: ['lois-echantillonnage'], origin: 'official', source: ep('diapo 13'), prompt: 'Population normale, σ inconnu, n = 12. Loi de $T = \\sqrt n \\dfrac{\\bar X - \\mu}{S}$ ?', solution: '$T \\sim t(n-1) = t(11)$ : remplacer σ par S fait passer de la normale à Student.' }, [['$t(11)$', true], ['$t(12)$', false, 'ddl = n − 1.', 'ddl'], ['$\\mathcal N(0,1)$', false, 'σ est inconnu et n < 30 : Student.', 'z-vs-t']]),
  choice('method', { id: 'slc-3', concepts: ['lois-echantillonnage'], origin: 'official', source: ep('diapo 15'), prompt: 'Deux populations normales indépendantes. Loi de $F = \\dfrac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}$ ?', solution: '$F \\sim F(n_1-1, n_2-1)$.' }, [['$F(n_1-1, n_2-1)$', true], ['$F(n_1, n_2)$', false, 'Chaque variance corrigée a $n_i - 1$ ddl.', 'ddl'], ['$\\chi^2_{n_1+n_2-2}$', false]]),
  choice('method', { id: 'slc-4', concepts: ['lois-echantillonnage'], origin: 'official', source: ep('diapo 14'), prompt: 'Deux échantillons normaux, variances égales inconnues. La statistique de $\\bar X - \\bar Y$ standardisée par l’écart-type groupé suit :', solution: '$t(n_1 + n_2 - 2)$.' }, [['$t(n_1+n_2-2)$', true], ['$t(n_1+n_2)$', false, 'On estime deux moyennes : on perd 2 ddl.', 'ddl'], ['$\\mathcal N(0,1)$', false, 'Les variances sont inconnues.', 'z-vs-t']]),
  choice('method', { id: 'slc-5', concepts: ['lois-echantillonnage'], origin: 'official', source: ep('diapo 13'), prompt: 'σ inconnu mais n = 200. En pratique, $T = \\sqrt n (\\bar X - \\mu)/S$ suit approximativement :', solution: 'Selon le cours : si n ≥ 30, $T \\approx \\mathcal N(0,1)$ (Student se rapproche de la normale).' }, [['$\\mathcal N(0,1)$', true], ['$\\chi^2_{199}$', false], ['$F(1, 199)$', false]]),
])

const chi2SampleVariance = gen('g.chi2-sample-variance', ['lois-echantillonnage'], 'c1-variance-student', (rng) => {
  const n = pick(rng, [8, 10, 12, 15, 20])
  const sigma = pick(rng, [1.5, 2, 2.5, 3])
  const s2 = round(sigma * sigma * pick(rng, [1.3, 1.5, 1.7]), 2)
  const stat = ((n - 1) * s2) / (sigma * sigma)
  const v = P.chiSquare.cdf(stat, n - 1)
  return steps(
    'steps',
    { id: '', concepts: ['lois-echantillonnage'], origin: 'supplementary', prompt: `Un robot remplit des boîtes ; le poids suit $\\mathcal N(\\mu ; ${tex(sigma, 1)}^2)$. On prélève n = ${n} boîtes. On cherche $P(S^2 < ${tex(s2, 2)})$ (sur le modèle de l’exemple du cours, diapo 12).`, solution: `$P(S^2 < ${tex(s2, 2)}) = P\\left(\\chi^2_{${n - 1}} < ${tex(stat, 3)}\\right) \\approx ${tex(v, 3)}$.` },
    [
      numeric({ id: 'p1', concepts: ['lois-echantillonnage'], prompt: `Calculer $\\dfrac{(n-1)\\times ${tex(s2, 2)}}{\\sigma^2}$ (3 décimales).`, solution: `$\\dfrac{${n - 1}\\times${tex(s2, 2)}}{${tex(sigma * sigma, 2)}} = ${tex(stat, 3)}$.` }, { value: stat, tolerance: tol(3), traps: [{ value: (n * s2) / (sigma * sigma), tolerance: tol(3), errorTag: 'ddl', feedback: 'Le facteur est $n-1$, pas $n$.' }] }),
      qcm({ id: 'p2', concepts: ['lois-echantillonnage'], prompt: 'Quelle loi utiliser pour cette statistique ?', solution: `$\\chi^2_{${n - 1}}$.` }, [[`$\\chi^2_{${n - 1}}$`, true], [`$\\chi^2_{${n}}$`, false, 'ddl = n − 1.', 'ddl'], [`$t(${n - 1})$`, false]]),
      numeric({ id: 'p3', concepts: ['lois-echantillonnage'], prompt: `En déduire $P(S^2 < ${tex(s2, 2)})$ (arrondir à $10^{-3}$).`, solution: `$P(\\chi^2_{${n - 1}} < ${tex(stat, 3)}) \\approx ${tex(v, 3)}$.` }, { value: v, tolerance: 0.003 }),
    ],
  )
})

// ================================================================ C2

const biasCalc = gen('g.bias-calc', ['biais'], 'c2-qualites', (rng) => {
  const kind = pick(rng, ['Tn', 'S2n', 'max'] as const)
  const n = randInt(rng, 5, 20)
  if (kind === 'Tn') {
    const mu = randInt(rng, 5, 30)
    return numeric(
      { id: '', concepts: ['biais'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 8' }, prompt: `On estime µ par $T_n = \\dfrac{1}{n+1}\\sum X_i$ avec n = ${n}. Si µ = ${mu}, que vaut le **biais** $b(T_n) = E(T_n) - \\mu$ ? (arrondir à $10^{-3}$)`, solution: `$E(T_n) = \\dfrac{n\\mu}{n+1}$, donc $b = -\\dfrac{\\mu}{n+1} = -\\dfrac{${mu}}{${n + 1}} \\approx ${tex(-mu / (n + 1), 3)}$. Le biais tend vers 0 : $T_n$ est asymptotiquement sans biais.`, difficulty: 2 },
      { value: -mu / (n + 1), tolerance: tol(3), traps: [{ value: mu / (n + 1), tolerance: tol(3), errorTag: 'bias-sign', feedback: 'Le biais est $E(T_n) - \\mu$ : ici il est négatif (sous-estimation).' }] },
    )
  }
  if (kind === 'S2n') {
    const s2 = randInt(rng, 4, 25)
    return numeric(
      { id: '', concepts: ['biais'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 9' }, prompt: `$S_n^2 = \\frac1n\\sum (X_i - \\bar X_n)^2$, n = ${n}, $\\sigma^2 = ${s2}$. Calculer $E(S_n^2)$ (arrondir à $10^{-3}$).`, solution: `$E(S_n^2) = \\dfrac{n-1}{n}\\sigma^2 = \\dfrac{${n - 1}}{${n}}\\times ${s2} \\approx ${tex(((n - 1) / n) * s2, 3)}$ : $S_n^2$ sous-estime σ². D’où la variance corrigée $S_n^{*2}$.`, difficulty: 2 },
      { value: ((n - 1) / n) * s2, tolerance: tol(3), traps: [{ value: s2, tolerance: tol(3), errorTag: 'variance-n-vs-n1', feedback: 'C’est l’espérance de la variance CORRIGÉE $S^{*2}_n$. $S_n^2$ (divisée par n) est biaisée.' }] },
    )
  }
  const theta = randInt(rng, 5, 50)
  return numeric(
    { id: '', concepts: ['biais'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 5' }, prompt: `Pour $X_i \\sim \\mathcal U([0,\\theta])$, $E[X_{(n)}] = \\dfrac{n}{n+1}\\theta$. Avec n = ${n} et θ = ${theta}, calculer $E[X_{(n)}]$ (arrondir à $10^{-3}$).`, solution: `$\\dfrac{${n}}{${n + 1}}\\times${theta} \\approx ${tex((n / (n + 1)) * theta, 3)}$ < θ : l’EMV $X_{(n)}$ sous-estime θ ; $\\frac{n+1}{n}X_{(n)}$ est sans biais.`, difficulty: 2 },
    { value: (n / (n + 1)) * theta, tolerance: tol(3) },
  )
})

const estimatorPool = pool('g.estimator-pool', ['qualites-estimateur'], 'c2-qualites', [
  qcm({ id: 'est-1', concepts: ['qualites-estimateur'], origin: 'official', source: ep('diapo 19'), prompt: 'Un estimateur $\\hat\\theta$ est sans biais si :', solution: '$E(\\hat\\theta) = \\theta$ ; le biais est $b(\\theta) = E(\\hat\\theta) - \\theta$.' }, [['$E(\\hat\\theta) = \\theta$', true], ['$V(\\hat\\theta) = 0$', false, 'Une variance nulle n’implique pas l’absence de biais.', 'bias-def'], ['$\\hat\\theta = \\theta$ pour tout échantillon', false, 'Impossible : un estimateur est aléatoire.', 'bias-def']]),
  qcm({ id: 'est-2', concepts: ['qualites-estimateur'], origin: 'official', source: ep('diapo 29'), prompt: 'L’erreur quadratique moyenne vaut $EQ(\\hat\\theta) = $', solution: '$EQ(\\hat\\theta) = E[(\\hat\\theta-\\theta)^2] = V(\\hat\\theta) + b^2(\\theta)$. Si sans biais, $EQ = V$.' }, [['$V(\\hat\\theta) + b^2(\\theta)$', true], ['$V(\\hat\\theta) + b(\\theta)$', false, 'Le biais intervient au carré.', 'eqm'], ['$V(\\hat\\theta) - b^2(\\theta)$', false, undefined, 'eqm']]),
  qcm({ id: 'est-3', concepts: ['qualites-estimateur'], origin: 'official', source: { docId: 'td1-ep', location: '§1.6' }, prompt: 'Une condition **suffisante** pour qu’un estimateur soit convergent :', solution: 'Le biais et la variance tendent vers 0 quand n → +∞.' }, [['Biais et variance tendent vers 0 quand n → +∞', true], ['Il est sans biais', false, 'Sans biais ne suffit pas : la variance doit aussi tendre vers 0.', 'convergence'], ['Sa variance est minimale', false, undefined, 'convergence']]),
  qcm({ id: 'est-4', concepts: ['qualites-estimateur'], origin: 'official', source: ep('diapo 27'), prompt: '$\\hat\\theta_1, \\hat\\theta_2$ sans biais avec $V(\\hat\\theta_1) = 2$ et $V(\\hat\\theta_2) = 5$. L’efficacité relative $e(\\hat\\theta_1, \\hat\\theta_2) = V(\\hat\\theta_2)/V(\\hat\\theta_1)$ vaut 2,5 donc :', solution: '$e > 1$ : $\\hat\\theta_1$ est plus efficace (variance plus petite).' }, [['$\\hat\\theta_1$ est plus efficace que $\\hat\\theta_2$', true], ['$\\hat\\theta_2$ est plus efficace', false, 'Plus efficace = plus petite variance.', 'efficiency']]),
  qcm({ id: 'est-5', concepts: ['qualites-estimateur'], prompt: 'Pourquoi préfère-t-on $S^{*2}_n = \\frac1{n-1}\\sum(X_i-\\bar X)^2$ à $S_n^2$ pour estimer σ² ?', solution: '$E(S^{*2}_n) = \\sigma^2$ (sans biais) alors que $E(S_n^2) = \\frac{n-1}n\\sigma^2$ (biaisé), surtout pour de petits échantillons (TD N°1, Ex. 9).', origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 9' } }, [['Car il est sans biais', true], ['Car sa variance est plus petite', false, 'En fait $V(S^{*2}) > V(S^2_n)$ ; on le préfère pour l’absence de biais.', 'variance-n-vs-n1'], ['Car il est plus simple à calculer', false]]),
])

const eqEfficiency = gen('g.eq-efficiency', ['qualites-estimateur'], 'c2-qualites', (rng) => {
  const v = randInt(rng, 2, 10)
  const b = randInt(rng, 1, 3)
  return numeric(
    { id: '', concepts: ['qualites-estimateur'], origin: 'official', source: ep('diapo 29'), prompt: `Un estimateur a une variance $V(\\hat\\theta) = ${v}$ et un biais $b(\\theta) = ${b}$. Calculer son erreur quadratique $EQ(\\hat\\theta)$.`, solution: `$EQ = V + b^2 = ${v} + ${b}^2 = ${v + b * b}$.`, difficulty: 1 },
    { value: v + b * b, tolerance: 0.001, traps: [{ value: v + b, tolerance: 0.001, errorTag: 'eqm', feedback: 'Le biais intervient au carré : $V + b^2$.' }] },
  )
})

const sufficiencyPool = pool('g.sufficiency-pool', ['exhaustivite'], 'c2-exhaustivite', [
  qcm({ id: 'suf-1', concepts: ['exhaustivite'], origin: 'official', source: ep('diapo 20'), prompt: 'Une statistique T est exhaustive pour θ si :', solution: 'La loi conditionnelle de $(X_1,…,X_n)$ sachant $T = t$ ne dépend pas de θ : T résume toute l’information sur θ.' }, [['La loi de l’échantillon sachant T = t ne dépend pas de θ', true], ['T est un estimateur sans biais de θ', false, 'Exhaustivité ≠ absence de biais.', 'sufficiency-def'], ['$V(T)$ atteint la borne de Cramér-Rao', false, 'C’est l’efficacité.', 'sufficiency-def']]),
  qcm({ id: 'suf-2', concepts: ['exhaustivite'], origin: 'official', source: ep('diapo 25'), prompt: 'Théorème de factorisation : T est exhaustive ssi $f(\\tilde x, \\theta) = $', solution: '$g(T(\\tilde x), \\theta) \\times h(\\tilde x)$ où h ne dépend pas de θ.' }, [['$g(T(\\tilde x), \\theta)\\, h(\\tilde x)$, h indépendante de θ', true], ['$g(\\theta)\\, h(\\tilde x, \\theta)$', false, 'h ne doit pas dépendre de θ.', 'factorisation'], ['$g(T)\\,+\\,h(\\theta)$', false, 'C’est un produit.', 'factorisation']]),
  qcm({ id: 'suf-3', concepts: ['exhaustivite'], origin: 'official', source: ep('diapos 21-25'), prompt: 'Pour un EAS de loi de Poisson $\\mathcal P(\\theta)$, une statistique exhaustive est :', solution: '$T = \\sum X_i$ : $f = e^{-n\\theta}\\theta^{\\sum x_i} \\times (\\prod x_i!)^{-1}$.' }, [['$\\sum X_i$', true], ['$X_1$', false, 'Une seule observation perd de l’information.', 'factorisation'], ['$\\max X_i$', false, 'C’est le cas de la loi uniforme U([0, θ]).', 'factorisation']]),
  qcm({ id: 'suf-4', concepts: ['exhaustivite'], origin: 'official', source: ep('diapo 34'), prompt: 'Pour un EAS de loi uniforme $\\mathcal U([0,\\theta])$, une statistique exhaustive est :', solution: '$X_{(n)} = \\max X_i$ : $f = \\theta^{-n}\\mathbf 1_{\\{x_{(n)} \\le \\theta\\}}\\mathbf 1_{\\{x_{(1)}\\ge0\\}}$. Ce modèle n’appartient pas à la famille exponentielle.' }, [['$X_{(n)} = \\max X_i$', true], ['$\\sum X_i$', false, undefined, 'factorisation'], ['$\\bar X$', false, undefined, 'factorisation']]),
  qcm({ id: 'suf-5', concepts: ['exhaustivite'], origin: 'official', source: ep('diapos 31-34'), prompt: 'Si un modèle appartient à la famille exponentielle $P_\\theta(\\tilde x) = \\mathbf 1_A e^{\\sum C_j(\\theta)T_j(\\tilde x) + d(\\theta) + S(\\tilde x)}$ :', solution: 'Par factorisation, $(T_1,…,T_k)$ est exhaustive.' }, [['$(T_1(\\tilde X),…,T_k(\\tilde X))$ est exhaustive', true], ['Le modèle n’a pas d’estimateur sans biais', false], ['$S(\\tilde X)$ est exhaustive', false, 'S ne dépend pas de θ : elle va dans h.', 'factorisation']]),
  qcm({ id: 'suf-6', concepts: ['exhaustivite'], origin: 'official', source: ep('diapo 26'), prompt: 'Pour un EAS normal $\\mathcal N(\\mu,\\sigma^2)$, µ et σ² inconnus, une statistique exhaustive est :', solution: '$(\\bar X, \\sum (X_i - \\bar X)^2)$.' }, [['$(\\bar X, \\sum (X_i-\\bar X)^2)$', true], ['$\\bar X$ seule', false, 'Il faut aussi résumer la dispersion pour σ².', 'factorisation'], ['$\\max X_i$', false]]),
])

const moments = gen('g.moments', ['methode-moments'], 'c2-moments', (rng) => {
  const kind = pick(rng, ['beta', 'expo', 'unif'] as const)
  const n = randInt(rng, 5, 10)
  if (kind === 'beta') {
    const xbar = round(0.5 + rng() * 0.4, 2)
    const v = (2 * xbar - 1) / (1 - xbar)
    return numeric(
      { id: '', concepts: ['methode-moments'], origin: 'official', source: ep('diapo 36'), prompt: `Loi $f_\\theta(x) = (\\theta+1)x^\\theta\\mathbf 1_{]0,1[}(x)$, $E_\\theta(X) = \\frac{\\theta+1}{\\theta+2}$. On observe $\\bar x = ${tex(xbar, 2)}$. Estimateur des moments $\\hat\\theta_M$ (arrondir à $10^{-3}$) ?`, solution: `$\\frac{\\theta+1}{\\theta+2} = \\bar x \\iff \\hat\\theta_M = \\dfrac{2\\bar x - 1}{1-\\bar x} = \\dfrac{${tex(2 * xbar - 1, 2)}}{${tex(1 - xbar, 2)}} \\approx ${tex(v, 3)}$.`, difficulty: 2 },
      { value: v, tolerance: tol(3) },
    )
  }
  if (kind === 'expo') {
    const xs = Array.from({ length: n }, () => round(0.5 + rng() * 4, 1))
    const m = xs.reduce((a, b) => a + b, 0) / n
    return numeric(
      { id: '', concepts: ['methode-moments'], prompt: `Durées d’attente (min) supposées de loi $\\mathcal E(\\alpha)$, $E(X) = 1/\\alpha$ : $${xs.map((x) => tex(x, 1)).join(' ;\\ ')}$. Estimateur des moments de α (arrondir à $10^{-3}$) ?`, solution: `$E(X) = \\bar x \\iff 1/\\alpha = \\bar x \\iff \\hat\\alpha_M = 1/\\bar x = 1/${tex(m, 3)} \\approx ${tex(1 / m, 3)}$.`, difficulty: 2 },
      { value: 1 / m, tolerance: tol(3), traps: [{ value: m, tolerance: tol(3), errorTag: 'moments-inverse', feedback: 'Vous avez estimé $E(X) = 1/\\alpha$ ; il faut inverser.' }] },
    )
  }
  const xs = Array.from({ length: n }, () => round(rng() * 20, 1))
  const m = xs.reduce((a, b) => a + b, 0) / n
  return numeric(
    { id: '', concepts: ['methode-moments'], prompt: `$X\\sim\\mathcal U([0,\\theta])$, $E(X) = \\theta/2$. Observations : $${xs.map((x) => tex(x, 1)).join(' ;\\ ')}$. Estimateur des moments de θ (arrondir à $10^{-2}$) ?`, solution: `$\\theta/2 = \\bar x \\iff \\hat\\theta_M = 2\\bar x = ${tex(2 * m, 2)}$. (L’EMV serait $x_{(n)} = ${tex(Math.max(...xs), 1)}$ : deux méthodes, deux estimateurs.)`, difficulty: 2 },
    { value: 2 * m, tolerance: tol(2), traps: [{ value: Math.max(...xs), tolerance: tol(2), errorTag: 'moments-vs-mle', feedback: 'C’est l’EMV ; la méthode des moments donne $2\\bar x$.' }] },
  )
})

const mle = pool('g.mle', ['emv'], 'c2-emv', [
  qcm({ id: 'mle-1', concepts: ['emv'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 1' }, prompt: 'EMV de p pour un EAS de Bernoulli $\\mathcal B(p)$ :', solution: '$\\ell(p) = \\sum x_i \\ln p + (n - \\sum x_i)\\ln(1-p)$ ; $\\ell\'(p) = 0 \\Rightarrow \\hat p = \\bar X_n$.' }, [['$\\bar X_n$', true], ['$1/\\bar X_n$', false, 'C’est l’EMV pour la loi exponentielle.', 'mle-confusion'], ['$\\bar X_n / m$', false, 'C’est pour une binomiale $\\mathcal B(m, p)$.', 'mle-confusion']]),
  qcm({ id: 'mle-2', concepts: ['emv'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 6' }, prompt: 'EMV de θ pour un EAS de loi exponentielle $\\mathcal E(\\theta)$, $f = \\theta e^{-\\theta x}$ :', solution: '$\\ell = n\\ln\\theta - \\theta\\sum x_i$, $\\ell\' = n/\\theta - \\sum x_i = 0 \\Rightarrow \\hat\\theta = 1/\\bar X_n$.' }, [['$1/\\bar X_n$', true], ['$\\bar X_n$', false, 'Ce serait l’EMV de $1/\\theta = E(X)$.', 'mle-confusion'], ['$X_{(n)}$', false, undefined, 'mle-confusion']]),
  qcm({ id: 'mle-3', concepts: ['emv'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 5' }, prompt: 'EMV de θ pour $\\mathcal U([0,\\theta])$ :', solution: '$L(\\theta) = \\theta^{-n}$ pour $\\theta \\ge X_{(n)}$, décroissante : maximum en $\\hat\\theta = X_{(n)}$. On ne dérive pas (modèle non régulier).' }, [['$X_{(n)} = \\max X_i$', true], ['$2\\bar X_n$', false, 'C’est l’estimateur des moments.', 'moments-vs-mle'], ['La solution de $L\'(\\theta) = 0$', false, 'L est strictement décroissante, sa dérivée ne s’annule pas.', 'mle-regular']]),
  qcm({ id: 'mle-4', concepts: ['emv'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 7' }, prompt: 'EMV de σ² pour $\\mathcal N(\\mu,\\sigma^2)$, µ inconnu :', solution: '$\\hat\\sigma^2_{MV} = S_n^2 = \\frac1n\\sum(X_i - \\bar X_n)^2$ : biaisé ! Le corrigé propose $S^2_{n-1} = \\frac n{n-1}S_n^2$.' }, [['$\\frac1n\\sum(X_i-\\bar X_n)^2$ (biaisé)', true], ['$\\frac1{n-1}\\sum(X_i-\\bar X_n)^2$', false, 'C’est la version corrigée, pas l’EMV.', 'variance-n-vs-n1'], ['$\\bar X_n^2$', false]]),
  qcm({ id: 'mle-5', concepts: ['emv'], origin: 'official', source: { docId: 'td1-ep', location: '§1.7' }, prompt: 'Pourquoi passe-t-on au logarithme de la vraisemblance ?', solution: 'ln est croissante : même maximum ; le produit devient une somme, plus facile à dériver.' }, [['ln est croissante (même maximum) et transforme le produit en somme', true], ['Pour obtenir un estimateur sans biais', false, 'Le log ne change pas l’estimateur.', 'mle-log'], ['Car la vraisemblance est toujours négative', false]]),
  qcm({ id: 'mle-6', concepts: ['emv'], origin: 'official', source: ep('diapo 40'), prompt: 'L’estimateur du maximum de vraisemblance est la valeur de θ qui :', solution: '**Maximise** $L(\\tilde x, \\theta)$ : $L(\\tilde x, \\hat\\theta_{MV}) \\ge L(\\tilde x, \\theta)$ pour tout θ. (La diapo écrit « minimise » : coquille signalée dans l’audit.)' }, [['Maximise la vraisemblance', true], ['Minimise la vraisemblance', false, 'Coquille de la diapo 40 : la définition qui suit confirme qu’on maximise.', 'mle-def'], ['Annule l’espérance', false]]),
  qcm({ id: 'mle-7', concepts: ['emv'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 3' }, prompt: 'EMV de p pour la loi géométrique $P(X = x) = p(1-p)^x$, $x\\in\\mathbb N$ (nombre d’échecs) :', solution: '$\\ell = n\\ln p + \\sum x_i\\ln(1-p)$ ; $\\ell\'= 0 \\Rightarrow \\hat p = \\dfrac{1}{1+\\bar X_n}$.' }, [['$\\dfrac1{1+\\bar X_n}$', true], ['$\\dfrac1{\\bar X_n}$', false, 'Ce serait le cas avec la convention « rang du premier succès » (k ≥ 1).', 'geometric-convention'], ['$\\bar X_n$', false, undefined, 'mle-confusion']]),
])

const mleNumeric = gen('g.mle-numeric', ['emv'], 'c2-emv', (rng) => {
  const kind = pick(rng, ['poisson', 'expo', 'geo', 'bern'] as const)
  const n = randInt(rng, 6, 10)
  const xs =
    kind === 'poisson' ? Array.from({ length: n }, () => randInt(rng, 0, 6))
    : kind === 'expo' ? Array.from({ length: n }, () => round(0.2 + rng() * 5, 1))
    : kind === 'geo' ? Array.from({ length: n }, () => randInt(rng, 0, 5))
    : Array.from({ length: n }, () => (rng() < 0.4 ? 1 : 0))
  const m = xs.reduce((a, b) => a + b, 0) / n
  const label = { poisson: 'Poisson $\\mathcal P(\\lambda)$ — nombre de clients par minute', expo: 'exponentielle $\\mathcal E(\\theta)$ — durées (h)', geo: 'géométrique $p(1-p)^x$ — nombre d’échecs avant le 1er succès', bern: 'Bernoulli $\\mathcal B(p)$ — achat (1) ou non (0)' }[kind]
  const value = kind === 'poisson' || kind === 'bern' ? m : kind === 'expo' ? 1 / m : 1 / (1 + m)
  const formula = { poisson: '\\hat\\lambda = \\bar x', expo: '\\hat\\theta = 1/\\bar x', geo: '\\hat p = 1/(1+\\bar x)', bern: '\\hat p = \\bar x' }[kind]
  return numeric(
    { id: '', concepts: ['emv'], prompt: `Modèle ${label}. Observations : $${xs.map((x) => tex(x, 1)).join(' ;\\ ')}$.\n\nCalculer la valeur de l’EMV (arrondir à $10^{-3}$).`, solution: `$\\bar x = ${tex(m, 4)}$ et $${formula} \\approx ${tex(value, 3)}$ (TD N°1).`, difficulty: 2 },
    { value, tolerance: tol(3), traps: kind === 'expo' || kind === 'geo' ? [{ value: m, tolerance: tol(3), errorTag: 'mle-confusion', feedback: 'Ce n’est pas la moyenne elle-même : revoyez la formule de l’EMV pour ce modèle.' }] : [] },
  )
})

const esbvmPool = pool('g.esbvm-pool', ['esbvm'], 'c2-esbvm', [
  qcm({ id: 'esb-1', concepts: ['esbvm'], origin: 'official', source: ep('diapo 45'), prompt: 'Théorème de Rao-Blackwell : si T est exhaustive et $\\hat\\theta$ sans biais, alors $Z = E[\\hat\\theta \\mid T]$ est :', solution: 'Sans biais et de variance inférieure ou égale à celle de $\\hat\\theta$.' }, [['Sans biais, de variance inférieure ou égale à celle de $\\hat\\theta$', true], ['Toujours efficace (atteint Cramér-Rao)', false, 'Rao-Blackwell améliore mais ne garantit pas l’efficacité.', 'rao-blackwell'], ['Biaisé mais convergent', false]]),
  qcm({ id: 'esb-2', concepts: ['esbvm'], origin: 'official', source: ep('diapo 52'), prompt: 'Lehmann-Scheffé : pour trouver l’ESBVM, il suffit de trouver :', solution: 'Un estimateur sans biais fonction d’une statistique **exhaustive et complète**.' }, [['Un estimateur sans biais fonction d’une statistique exhaustive et complète', true], ['Un estimateur convergent', false], ['L’EMV', false, 'L’EMV peut être biaisé (ex. $1/\\bar X$ pour la loi exponentielle).', 'esbvm-mle']]),
  qcm({ id: 'esb-3', concepts: ['esbvm'], origin: 'official', source: ep('diapo 53'), prompt: 'Contrôle de qualité, $X_i \\sim \\mathcal B(p)$. L’ESBVM de p est :', solution: '$\\bar X_n$ : sans biais et fonction de $\\sum X_i$, exhaustive et complète.' }, [['$\\bar X_n$', true], ['$X_1$', false, 'Sans biais mais pas fonction de la statistique exhaustive.', 'rao-blackwell'], ['$\\bar X_n(1-\\bar X_n)$', false]]),
  qcm({ id: 'esb-4', concepts: ['esbvm'], origin: 'official', source: ep('diapo 42'), prompt: 'Une statistique T est complète si :', solution: '$E[\\varphi(T)] = 0\\ \\forall\\theta \\Rightarrow \\varphi = 0$ presque partout sur le support de T.' }, [['$E[\\varphi(T)] = 0$ pour tout θ implique $\\varphi = 0$ p.p.', true], ['T contient toute l’information sur θ', false, 'C’est l’exhaustivité.', 'sufficiency-def'], ['$V(T)$ est minimale', false]]),
  qcm({ id: 'esb-5', concepts: ['esbvm'], origin: 'official', source: ep('diapo 55'), prompt: 'Poisson $\\mathcal P(\\theta)$ : $E(\\bar X^2) = \\theta/n + \\theta^2$. L’ESBVM de θ² est :', solution: '$\\bar X^2 - \\bar X/n$ : sans biais et fonction de $T = \\sum X_i$ (exhaustive, complète).' }, [['$\\bar X^2 - \\dfrac{\\bar X}{n}$', true], ['$\\bar X^2$', false, 'Biaisé : $E(\\bar X^2) = \\theta^2 + \\theta/n$.', 'bias-def'], ['$\\bar X$', false]]),
])

const fisherInfo = gen('g.fisher-info', ['fisher-cramer-rao'], 'c2-fisher-cr', (rng) => {
  const kind = pick(rng, ['bern', 'poisson', 'normal', 'expo'] as const)
  const n = randInt(rng, 10, 50)
  if (kind === 'bern') {
    const p = pick(rng, [0.2, 0.25, 0.4, 0.5])
    return numeric(
      { id: '', concepts: ['fisher-cramer-rao'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 1' }, prompt: `EAS de Bernoulli, n = ${n}, p = ${tex(p, 2)}. Calculer la borne de Cramér-Rao $BCR(p) = 1/I_n(p)$ (arrondir à $10^{-5}$).`, solution: `$I(p) = \\dfrac1{p(1-p)}$, $I_n = nI(p)$, donc $BCR = \\dfrac{p(1-p)}{n} = ${tex((p * (1 - p)) / n, 5)}$ = $V(\\bar X_n)$ : $\\bar X_n$ est efficace.`, difficulty: 2 },
      { value: (p * (1 - p)) / n, tolerance: tol(5), traps: [{ value: p * (1 - p), tolerance: tol(5), errorTag: 'fisher-additivity', feedback: 'Pour n observations i.i.d., $I_n = nI$ : la borne est divisée par n.' }] },
    )
  }
  if (kind === 'poisson') {
    const l = pick(rng, [2, 3, 4, 5])
    return numeric(
      { id: '', concepts: ['fisher-cramer-rao'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 4' }, prompt: `EAS de Poisson $\\mathcal P(\\lambda)$, λ = ${l}, n = ${n}. Calculer l’information de Fisher totale $I_n(\\lambda)$ (arrondir à $10^{-3}$).`, solution: `$I(\\lambda) = 1/\\lambda$, $I_n(\\lambda) = n/\\lambda = ${n}/${l} \\approx ${tex(n / l, 3)}$.`, difficulty: 2 },
      { value: n / l, tolerance: tol(3), traps: [{ value: 1 / l, tolerance: tol(3), errorTag: 'fisher-additivity', feedback: 'C’est l’information d’UNE observation ; $I_n = nI$.' }] },
    )
  }
  if (kind === 'normal') {
    const s2 = pick(rng, [4, 9, 16, 25])
    return numeric(
      { id: '', concepts: ['fisher-cramer-rao'], origin: 'official', source: ep('diapo 58'), prompt: `EAS $\\mathcal N(\\theta, \\sigma^2)$ avec σ² = ${s2} connu, n = ${n}. Calculer $I(\\theta)$ (information de l’échantillon, arrondir à $10^{-3}$).`, solution: `Cours : $I(\\theta) = \\dfrac{n}{\\sigma^2} = \\dfrac{${n}}{${s2}} \\approx ${tex(n / s2, 3)}$.`, difficulty: 2 },
      { value: n / s2, tolerance: tol(3) },
    )
  }
  const theta = pick(rng, [0.5, 1, 2])
  return numeric(
    { id: '', concepts: ['fisher-cramer-rao'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 6' }, prompt: `EAS exponentiel $\\mathcal E(\\theta)$, θ = ${tex(theta, 1)}, n = ${n}. Calculer $BCR(\\theta) = \\theta^2/n$ (arrondir à $10^{-4}$).`, solution: `$I(\\theta) = 1/\\theta^2$, $BCR = \\theta^2/n = ${tex(theta * theta, 2)}/${n} \\approx ${tex((theta * theta) / n, 4)}$.`, difficulty: 2 },
    { value: (theta * theta) / n, tolerance: tol(4) },
  )
})

const crPool = pool('g.cr-pool', ['fisher-cramer-rao'], 'c2-fisher-cr', [
  qcm({ id: 'cr-1', concepts: ['fisher-cramer-rao'], origin: 'official', source: { docId: 'td1-ep', location: '§1.4' }, prompt: 'Un estimateur sans biais est **efficace** si :', solution: 'Sa variance atteint exactement la borne de Cramér-Rao : $V(\\hat\\theta) = 1/I_n(\\theta)$.' }, [['Sa variance est égale à la borne de Cramér-Rao', true], ['Sa variance tend vers 0', false, 'C’est (avec le biais) la convergence.', 'convergence'], ['Il est fonction d’une statistique exhaustive', false]]),
  qcm({ id: 'cr-2', concepts: ['fisher-cramer-rao'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 5' }, prompt: 'Pourquoi ne peut-on pas appliquer Cramér-Rao à $\\mathcal U([0,\\theta])$ ?', solution: 'Le support $[0,\\theta]$ dépend de θ : le modèle est non régulier (on ne peut intervertir dérivation et intégration).' }, [['Car le support de la loi dépend de θ (modèle non régulier)', true], ['Car la loi uniforme n’a pas de variance', false], ['Car l’EMV est biaisé', false, 'Le biais n’empêche pas de calculer la borne.']]),
  qcm({ id: 'cr-3', concepts: ['fisher-cramer-rao'], origin: 'official', source: { docId: 'td1-ep', location: 'Exercice 7' }, prompt: 'Pour $\\mathcal N(\\mu,\\sigma^2)$, $V(S^2_{n-1}) = \\frac{2\\sigma^4}{n-1}$ et $BCR(\\sigma^2) = \\frac{2\\sigma^4}{n}$. Donc $S^2_{n-1}$ :', solution: 'Sans biais mais non efficace en échantillon fini ($\\frac{2\\sigma^4}{n-1} > \\frac{2\\sigma^4}n$) ; l’EMV reste asymptotiquement efficace.' }, [['Est sans biais mais n’atteint pas la borne : non efficace', true], ['Est efficace', false, 'Comparez $n-1$ et $n$ au dénominateur.', 'efficiency'], ['Est biaisé', false, 'Il est sans biais.', 'variance-n-vs-n1']]),
  qcm({ id: 'cr-4', concepts: ['fisher-cramer-rao'], origin: 'official', source: { docId: 'td1-ep', location: '§1.2' }, prompt: 'Information de Fisher pour une observation : $I(\\theta) = $', solution: '$E\\left[\\left(\\frac{\\partial}{\\partial\\theta}\\ln f(X;\\theta)\\right)^2\\right] = -E\\left[\\frac{\\partial^2}{\\partial\\theta^2}\\ln f(X;\\theta)\\right]$.' }, [['$-E\\left[\\dfrac{\\partial^2}{\\partial\\theta^2}\\ln f(X;\\theta)\\right]$', true], ['$E\\left[\\dfrac{\\partial^2}{\\partial\\theta^2}\\ln f(X;\\theta)\\right]$', false, 'Il manque le signe moins (sinon l’information serait négative).', 'fisher-sign'], ['$E[\\ln f(X;\\theta)]$', false]]),
  qcm({ id: 'cr-5', concepts: ['fisher-cramer-rao'], origin: 'official', source: ep('diapo 60'), prompt: 'Efficacité d’un estimateur sans biais δ de q(θ) : $\\text{eff}(\\delta) = \\dfrac{(q\'(\\theta))^2}{I(\\theta)V(\\delta)}$. Elle vérifie :', solution: '$0 \\le \\text{eff} \\le 1$ ; δ est efficace si eff = 1 pour tout θ.' }, [['$0 \\le \\text{eff} \\le 1$', true], ['$\\text{eff} \\ge 1$', false], ['eff peut être négative', false]]),
])

// ================================================================ C3

const ciMeaning = pool('g.ci-meaning', ['principe-ic'], 'c3-principe', [
  choice('interpret', { id: 'cim-1', concepts: ['principe-ic'], prompt: 'On obtient IC₀,₉₅(µ) = [840,2 ; 859,8]. Quelle interprétation est **correcte** ?', solution: 'µ est fixe : il est dans l’intervalle ou non. Le « 95 % » qualifie la **méthode** : sur un grand nombre d’échantillons, environ 95 % des intervalles construits contiennent µ.' }, [['Si on répétait l’échantillonnage, environ 95 % des intervalles ainsi construits contiendraient µ', true], ['µ a 95 % de chances d’être dans [840,2 ; 859,8]', false, 'µ n’est pas aléatoire : une fois calculé, l’intervalle contient µ ou non.', 'ci-probability'], ['95 % des batteries durent entre 840,2 et 859,8 heures', false, 'L’IC porte sur la MOYENNE µ, pas sur les valeurs individuelles.', 'ci-individuals'], ['$\\bar x$ a 95 % de chances d’être dans l’intervalle', false, '$\\bar x$ est au centre de l’intervalle par construction.', 'ci-probability']]),
  qcm({ id: 'cim-2', concepts: ['principe-ic'], origin: 'official', source: ic('diapo 6'), prompt: 'Si l’on passe d’un niveau de confiance de 95 % à 99 % (même échantillon), l’intervalle :', solution: 'Plus $1-\\alpha$ est grand, plus l’intervalle est large ($z_{0,995} = 2{,}576 > 1{,}96$).' }, [['S’élargit', true], ['Se rétrécit', false, 'Plus de confiance exige une fourchette plus large.', 'ci-width'], ['Ne change pas', false]]),
  qcm({ id: 'cim-3', concepts: ['principe-ic'], origin: 'official', source: ic('diapo 27'), prompt: 'Si la taille d’échantillon augmente (autres choses égales), l’IC de la moyenne :', solution: 'La demi-largeur $z\\,\\sigma/\\sqrt n$ diminue : l’intervalle se rétrécit.' }, [['Se rétrécit', true], ['S’élargit', false, undefined, 'ci-width'], ['Ne change pas', false]]),
  qcm({ id: 'cim-4', concepts: ['principe-ic'], origin: 'official', source: ic('diapo 6'), prompt: 'Un IC « bilatéral symétrique » à 95 % répartit le risque α = 5 % :', solution: '$\\alpha_1 = \\alpha_2 = \\alpha/2 = 2{,}5\\%$ de chaque côté.' }, [['2,5 % à gauche et 2,5 % à droite', true], ['5 % à gauche et 5 % à droite', false, 'Le risque total est α = 5 %.', 'ci-alpha-split'], ['5 % d’un seul côté', false, 'C’est un intervalle unilatéral.', 'ci-alpha-split']]),
  qcm({ id: 'cim-5', concepts: ['principe-ic'], origin: 'official', source: ic('diapo 3'), prompt: 'Avant le tirage de l’échantillon, l’intervalle $[g_1(\\hat\\theta), g_2(\\hat\\theta)]$ est :', solution: 'Un intervalle **aléatoire** (ses bornes dépendent de l’estimateur). Après tirage, on obtient un intervalle numérique.' }, [['Un intervalle aléatoire', true], ['Un intervalle numérique fixe', false, 'C’est après le tirage.', 'ci-probability']]),
])

const ciWidth = gen('g.ci-width', ['principe-ic'], 'c3-principe', (rng) => {
  const lo = round(10 + rng() * 50, 2)
  const hi = round(lo + 1 + rng() * 10, 2)
  return numeric(
    { id: '', concepts: ['principe-ic'], prompt: `Un IC bilatéral symétrique de µ vaut $[${tex(lo, 2)} ; ${tex(hi, 2)}]$. Retrouver l’estimation ponctuelle $\\bar x$ (arrondir à $10^{-3}$).`, solution: `L’intervalle est centré sur $\\bar x$ : $\\bar x = \\dfrac{${tex(lo, 2)}+${tex(hi, 2)}}2 = ${tex((lo + hi) / 2, 3)}$ ; marge $E = ${tex((hi - lo) / 2, 3)}$.`, difficulty: 1 },
    { value: (lo + hi) / 2, tolerance: tol(3), traps: [{ value: (hi - lo) / 2, tolerance: tol(3), errorTag: 'ci-center', feedback: 'Ceci est la marge d’erreur ; le centre est la moyenne des bornes.' }] },
  )
})

function methodPart(correct: 'z' | 't' | 'chi2' | 'prop', id = 'm'): Exercise {
  const labels = { z: 'Loi normale (z), σ connu', t: 'Loi de Student (t), σ inconnu', chi2: 'Loi du χ²', prop: 'Loi normale (z) pour une proportion' }
  const tags = { z: 'z-vs-t', t: 'z-vs-t', chi2: 'ci-method', prop: 'ci-method' }
  return choice('method', { id, concepts: ['choix-methode'], prompt: 'Quelle loi faut-il utiliser ?', solution: `Ici : ${labels[correct]}.` }, (Object.keys(labels) as (keyof typeof labels)[]).map((k) => [labels[k], k === correct, k === correct ? undefined : 'Revoyez : quel paramètre ? σ connu ou non ?', tags[k]]))
}

const ciMeanZ = gen('g.ci-mean-z', ['ic-moyenne'], 'c3-moyenne-sigma-connu', (rng) => {
  const sigma = randInt(rng, 5, 50)
  const n = pick(rng, [25, 36, 49, 64, 81, 100])
  const xbar = round(randInt(rng, 50, 900) + rng(), 1)
  const level = pick(rng, [0.9, 0.95, 0.99])
  const zc = { 0.9: 1.645, 0.95: 1.96, 0.99: 2.576 }[level]!
  const se = sigma / Math.sqrt(n)
  const E = zc * se
  const ctx = pick(rng, ['la durée de vie (h) de batteries', 'le temps de trajet (min) des étudiants', 'le panier moyen (DH) des clients', 'le poids (g) de paquets de café'])
  return steps(
    'steps',
    { id: '', concepts: ['ic-moyenne'], origin: 'supplementary', prompt: `On étudie ${ctx}, supposé(e) normal(e) d’écart-type **connu** σ = ${sigma}. Sur n = ${n} observations, $\\bar x = ${tex(xbar, 1)}$. Construire l’IC bilatéral de µ au niveau ${fr(level * 100, 0)} %.\n\nDonnée : $z_{${tex(1 - (1 - level) / 2, 3)}} = ${tex(zc, 3)}$.`, solution: `$IC = ${tex(xbar, 1)} \\pm ${tex(zc, 3)}\\times\\dfrac{${sigma}}{\\sqrt{${n}}} = [${tex(xbar - E, 3)} ; ${tex(xbar + E, 3)}]$ (TD N°2, formule 1).` },
    [
      methodPart('z', 'p0'),
      numeric({ id: 'p1', concepts: ['erreur-type'], prompt: 'Calculer l’erreur-type $\\sigma/\\sqrt n$ (3 décimales).', solution: `$${sigma}/\\sqrt{${n}} = ${tex(se, 3)}$.` }, { value: se, tolerance: tol(3), traps: [{ value: sigma / n, tolerance: tol(3), errorTag: 'se-sqrt', feedback: 'On divise par $\\sqrt n$.' }] }),
      numeric({ id: 'p2', concepts: ['ic-moyenne'], prompt: 'Calculer la marge d’erreur $E$ (3 décimales).', solution: `$E = ${tex(zc, 3)}\\times${tex(se, 3)} = ${tex(E, 3)}$.` }, { value: E, tolerance: 0.002 }),
      numeric({ id: 'p3', concepts: ['ic-moyenne'], prompt: 'Borne inférieure de l’IC (3 décimales) ?', solution: `$${tex(xbar, 1)} - ${tex(E, 3)} = ${tex(xbar - E, 3)}$.` }, { value: xbar - E, tolerance: 0.003 }),
      numeric({ id: 'p4', concepts: ['ic-moyenne'], prompt: 'Borne supérieure de l’IC (3 décimales) ?', solution: `$${tex(xbar, 1)} + ${tex(E, 3)} = ${tex(xbar + E, 3)}$.` }, { value: xbar + E, tolerance: 0.003 }),
    ],
  )
})

const criticalZ = pool('g.critical-z', ['ic-moyenne'], 'c3-moyenne-sigma-connu', [
  numeric({ id: 'cz-1', concepts: ['ic-moyenne'], prompt: 'Valeur critique $z_{1-\\alpha/2}$ pour un IC bilatéral à 90 % (3 décimales) ?', solution: '$\\alpha = 0{,}10$, $1-\\alpha/2 = 0{,}95$ : $z_{0,95} = 1{,}645$.' }, { value: 1.645, tolerance: 0.0015, traps: [{ value: 1.282, tolerance: 0.002, errorTag: 'ci-alpha-split', feedback: '1,282 = $z_{0,90}$ : n’oubliez pas de diviser α par 2.' }] }),
  numeric({ id: 'cz-2', concepts: ['ic-moyenne'], prompt: 'Valeur critique pour une **borne inférieure** unilatérale à 95 % : $z_{1-\\alpha}$ (4 décimales) ?', solution: 'Unilatéral : tout le risque α d’un côté : $z_{0,95} = 1{,}6449$ (cours, diapo 14 : BI = 9,767).', origin: 'official', source: ic('diapo 14') }, { value: 1.6449, tolerance: 0.0003, traps: [{ value: 1.96, tolerance: 0.005, errorTag: 'ci-alpha-split', feedback: '1,96 correspond au bilatéral (α/2 de chaque côté).' }] }),
  numeric({ id: 'cz-3', concepts: ['ic-moyenne'], origin: 'official', source: ic('diapo 12'), prompt: 'Cours : X ∼ N(µ ; 4), n = 100, $\\bar x = 10$. Borne **supérieure** de l’IC bilatéral à 95 % (3 décimales) ?', solution: '$\\sigma = 2$ : $10 + 1{,}96\\times\\frac{2}{10} = 10{,}392$ (le cours arrondit à 10,39).' }, { value: 10.392, tolerance: 0.006, traps: [{ value: 10 + 1.96 * 0.4, tolerance: 0.006, errorTag: 'standardize-variance', feedback: 'N(µ ; 4) : 4 est la VARIANCE, donc σ = 2.' }] }),
])

const ciMeanT = gen('g.ci-mean-t', ['ic-moyenne'], 'c3-moyenne-sigma-inconnu', (rng) => {
  const n = pick(rng, [8, 10, 12, 15, 16, 20, 25])
  const sStar = round(0.5 + rng() * 10, 2)
  const xbar = round(randInt(rng, 10, 200) + rng(), 2)
  const level = pick(rng, [0.95, 0.99])
  const tc = round(P.t(n - 1, 1 - (1 - level) / 2), 3)
  const se = sStar / Math.sqrt(n)
  const E = tc * se
  return steps(
    'steps',
    { id: '', concepts: ['ic-moyenne'], prompt: `Rendement (q/ha) de parcelles, supposé normal, σ **inconnu**. n = ${n}, $\\bar x = ${tex(xbar, 2)}$, écart-type corrigé $s^* = ${tex(sStar, 2)}$. IC bilatéral de µ à ${fr(level * 100, 0)} %.\n\nDonnée : $t_{${n - 1};\\,${tex(1 - (1 - level) / 2, 3)}} = ${tex(tc, 3)}$.`, solution: `$IC = ${tex(xbar, 2)} \\pm ${tex(tc, 3)}\\times\\dfrac{${tex(sStar, 2)}}{\\sqrt{${n}}} = [${tex(xbar - E, 3)} ; ${tex(xbar + E, 3)}]$.` },
    [
      methodPart('t', 'p0'),
      numeric({ id: 'p1', concepts: ['ddl'], prompt: 'Nombre de degrés de liberté ?', solution: `$\\nu = n - 1 = ${n - 1}$.` }, { value: n - 1, tolerance: 0, traps: [{ value: n, tolerance: 0, errorTag: 'ddl', feedback: 'ν = n − 1.' }] }),
      numeric({ id: 'p2', concepts: ['ic-moyenne'], prompt: 'Marge d’erreur $E = t\\,s^*/\\sqrt n$ (3 décimales) ?', solution: `$E = ${tex(tc, 3)}\\times${tex(se, 4)} = ${tex(E, 3)}$.` }, { value: E, tolerance: 0.003, traps: [{ value: (level === 0.95 ? 1.96 : 2.576) * se, tolerance: 0.003, errorTag: 'z-vs-t', feedback: 'σ inconnu et petit échantillon : il faut t de Student, pas z.' }] }),
      numeric({ id: 'p3', concepts: ['ic-moyenne'], prompt: 'Borne inférieure (3 décimales) ?', solution: `${tex(xbar - E, 3)}` }, { value: xbar - E, tolerance: 0.004 }),
      numeric({ id: 'p4', concepts: ['ic-moyenne'], prompt: 'Borne supérieure (3 décimales) ?', solution: `${tex(xbar + E, 3)}` }, { value: xbar + E, tolerance: 0.004 }),
    ],
  )
})

const ciMethodChoice = pool('g.ci-method-choice', ['choix-methode'], 'c3-moyenne-sigma-inconnu', [
  choice('method', { id: 'cmc-1', concepts: ['choix-methode'], prompt: 'Population normale, σ inconnu, n = 15. IC de µ ?', solution: 'σ inconnu, population normale, petit n : **Student** à 14 ddl avec $S^*$.' }, [['Student $t_{14}$ avec $s^*$', true], ['Normale z avec $s^*$', false, 'Pour n < 30, remplacer σ par s* impose Student.', 'z-vs-t'], ['χ² à 14 ddl', false, 'Le χ² sert à l’IC d’une variance.', 'ci-method']]),
  choice('method', { id: 'cmc-2', concepts: ['choix-methode'], prompt: 'On veut encadrer la **variance** d’une population normale. Loi utilisée ?', solution: '$(n-1)S^{*2}/\\sigma^2 \\sim \\chi^2_{n-1}$.' }, [['$\\chi^2_{n-1}$', true], ['Student', false, undefined, 'ci-method'], ['Fisher', false, 'Fisher sert au RAPPORT de deux variances.', 'ci-method']]),
  choice('method', { id: 'cmc-3', concepts: ['choix-methode'], prompt: 'Sondage : 420 « oui » sur 700 personnes. IC de la proportion ?', solution: 'n ≥ 30, $n\\hat p = 420 \\ge 5$, $n(1-\\hat p) = 280 \\ge 5$ : approximation normale, $\\hat p \\pm z\\sqrt{\\hat p(1-\\hat p)/n}$.' }, [['Normale z avec $\\sqrt{\\hat p(1-\\hat p)/n}$', true], ['Student', false, undefined, 'ci-method'], ['Binomiale exacte obligatoire', false]]),
  choice('method', { id: 'cmc-4', concepts: ['choix-methode'], prompt: 'Comparer la **précision** (variabilité) de deux machines (populations normales). IC de quel paramètre et quelle loi ?', solution: 'Rapport $\\sigma_1^2/\\sigma_2^2$ avec la loi de **Fisher** $F(n_1-1, n_2-1)$ (TD N°2, Ex. 8).' }, [['$\\sigma_1^2/\\sigma_2^2$ avec Fisher', true], ['$\\mu_1 - \\mu_2$ avec Student', false, 'La précision concerne la dispersion, pas la moyenne.', 'ci-method'], ['$\\sigma_1^2 - \\sigma_2^2$ avec χ²', false, 'On encadre un rapport, pas une différence.', 'ci-method']]),
  choice('method', { id: 'cmc-5', concepts: ['choix-methode'], prompt: 'Deux engrais, populations normales, variances inconnues supposées égales, $n_A = 10$, $n_B = 12$. IC de $\\mu_A - \\mu_B$ ?', solution: 'Student à $\\nu = n_A + n_B - 2 = 20$ ddl avec la variance groupée $S_p^2$ (TD N°2, Ex. 6).' }, [['Student à 20 ddl avec $S_p$', true], ['Student à 22 ddl', false, 'ν = n₁ + n₂ − 2.', 'ddl'], ['Normale z avec σ₁, σ₂', false, 'Les variances sont inconnues.', 'z-vs-t']]),
  choice('method', { id: 'cmc-6', concepts: ['choix-methode'], prompt: 'σ connu, population **non normale**, n = 100. IC de µ ?', solution: 'n ≥ 30 : par le TCL, $\\bar X$ est approximativement normale ; on utilise z (TD N°2 : « population normale ou n ≥ 30 »).' }, [['z, grâce au TCL (n ≥ 30)', true], ['Impossible car la population n’est pas normale', false, 'n est grand : le TCL s’applique.', 'clt-conditions'], ['Student à 99 ddl', false, 'σ est connu.', 'z-vs-t']]),
])

const ciVariance = gen('g.ci-variance', ['ic-variance'], 'c3-variance', (rng) => {
  const n = pick(rng, [10, 12, 15, 20, 25])
  const sStar = round(1 + rng() * 5, 1)
  const level = 0.95
  const lo = round(P.chi2(n - 1, 0.025), 3)
  const hi = round(P.chi2(n - 1, 0.975), 3)
  const num = (n - 1) * sStar * sStar
  return steps(
    'steps',
    { id: '', concepts: ['ic-variance'], prompt: `La teneur en sel (g) de plats préparés suit une loi normale. Sur n = ${n} plats, l’écart-type corrigé vaut $s^* = ${tex(sStar, 1)}$. IC de σ² à ${level * 100} %.\n\nDonnées : $\\chi^2_{${n - 1};\\,0,025} = ${tex(lo, 3)}$ et $\\chi^2_{${n - 1};\\,0,975} = ${tex(hi, 3)}$.`, solution: `$IC(\\sigma^2) = \\left[\\dfrac{${tex(num, 3)}}{${tex(hi, 3)}} ; \\dfrac{${tex(num, 3)}}{${tex(lo, 3)}}\\right] = [${tex(num / hi, 3)} ; ${tex(num / lo, 3)}]$.` },
    [
      methodPart('chi2', 'p0'),
      numeric({ id: 'p1', concepts: ['ic-variance'], prompt: 'Calculer $(n-1)s^{*2}$ (3 décimales).', solution: `$${n - 1}\\times${tex(sStar * sStar, 2)} = ${tex(num, 3)}$.` }, { value: num, tolerance: 0.002, traps: [{ value: (n - 1) * sStar, tolerance: 0.002, errorTag: 'variance-std-confusion', feedback: 'Il faut la variance $s^{*2}$, pas l’écart-type.' }] }),
      numeric({ id: 'p2', concepts: ['ic-variance'], prompt: 'Borne inférieure de l’IC de σ² (3 décimales) ?', solution: `On divise par le **grand** quantile : $${tex(num, 3)}/${tex(hi, 3)} = ${tex(num / hi, 3)}$.` }, { value: num / hi, tolerance: 0.003, traps: [{ value: num / lo, tolerance: 0.003, errorTag: 'chi2-inversion', feedback: 'Inversion : la borne inférieure s’obtient en divisant par le plus GRAND quantile.' }] }),
      numeric({ id: 'p3', concepts: ['ic-variance'], prompt: 'Borne supérieure de l’IC de σ² (3 décimales) ?', solution: `$${tex(num, 3)}/${tex(lo, 3)} = ${tex(num / lo, 3)}$.` }, { value: num / lo, tolerance: 0.003, traps: [{ value: num / hi, tolerance: 0.003, errorTag: 'chi2-inversion', feedback: 'Inversion : la borne supérieure utilise le plus PETIT quantile.' }] }),
    ],
  )
})

const ciProportion = gen('g.ci-proportion', ['ic-proportion'], 'c3-proportion', (rng) => {
  const n = pick(rng, [100, 200, 400, 500, 800, 1000])
  const k = randInt(rng, Math.floor(n * 0.15), Math.floor(n * 0.85))
  const ph = k / n
  const level = pick(rng, [0.95, 0.99])
  const zc = level === 0.95 ? 1.96 : 2.576
  const se = Math.sqrt((ph * (1 - ph)) / n)
  const E = zc * se
  const ctx = pick(rng, ['utilisent ChatGPT pour réviser', 'possèdent un compte bancaire mobile', 'sont favorables au télétravail', 'ont acheté en ligne ce mois-ci'])
  return steps(
    'problem',
    { id: '', concepts: ['ic-proportion'], prompt: `Sondage auprès de n = ${n} personnes : ${k} ${ctx}. IC de la proportion p au niveau ${level * 100} % (donnée : $z = ${tex(zc, 3)}$).`, solution: `$\\hat p = ${tex(ph, 4)}$, $IC = ${tex(ph, 4)} \\pm ${tex(zc, 3)}\\sqrt{\\dfrac{${tex(ph, 4)}\\times${tex(1 - ph, 4)}}{${n}}} = [${tex(ph - E, 4)} ; ${tex(ph + E, 4)}]$.` },
    [
      numeric({ id: 'p1', concepts: ['ic-proportion'], prompt: 'Estimation ponctuelle $\\hat p$ (4 décimales) ?', solution: `$\\hat p = ${k}/${n} = ${tex(ph, 4)}$.` }, { value: ph, tolerance: tol(4) }),
      qcm({ id: 'p2', concepts: ['ic-proportion'], prompt: 'Les conditions d’approximation normale sont-elles vérifiées ?', solution: `n = ${n} ≥ 30, $n\\hat p = ${k} \\ge 5$, $n(1-\\hat p) = ${n - k} \\ge 5$ : oui.` }, [['Oui', true], ['Non', false, 'Vérifiez n ≥ 30, np̂ ≥ 5 et n(1 − p̂) ≥ 5.', 'ci-conditions']]),
      numeric({ id: 'p3', concepts: ['ic-proportion'], prompt: 'Marge d’erreur E (4 décimales) ?', solution: `$E = ${tex(zc, 3)}\\times${tex(se, 5)} = ${tex(E, 4)}$.` }, { value: E, tolerance: 0.0006, traps: [{ value: zc * Math.sqrt(ph * (1 - ph)), tolerance: 0.001, errorTag: 'se-sqrt', feedback: 'Il faut diviser $\\hat p(1-\\hat p)$ par n sous la racine.' }] }),
      numeric({ id: 'p4', concepts: ['ic-proportion'], prompt: 'Borne inférieure (4 décimales) ?', solution: `${tex(ph - E, 4)}` }, { value: ph - E, tolerance: 0.0008 }),
      numeric({ id: 'p5', concepts: ['ic-proportion'], prompt: 'Borne supérieure (4 décimales) ?', solution: `${tex(ph + E, 4)}` }, { value: ph + E, tolerance: 0.0008 }),
    ],
  )
})

const sampleSize = gen('g.sample-size', ['taille-echantillon'], 'c3-taille', (rng) => {
  const sigma = randInt(rng, 5, 60)
  const C = pick(rng, [1, 2, 2.5, 3, 5, 10].filter((c) => c < sigma))
  const level = pick(rng, [0.95, 0.99])
  const zc = level === 0.95 ? 1.96 : 2.576
  const raw = (zc * zc * sigma * sigma) / (C * C)
  return numeric(
    { id: '', concepts: ['taille-echantillon'], origin: 'supplementary', prompt: `On veut estimer une moyenne (σ = ${sigma}) avec une précision de ±${tex(C, 1)} au niveau ${level * 100} % ($z = ${tex(zc, 3)}$). Taille **minimale** d’échantillon ?`, solution: `$n^* \\ge \\dfrac{z^2\\sigma^2}{C^2} = \\dfrac{${tex(zc, 3)}^2\\times${sigma}^2}{${tex(C, 1)}^2} = ${tex(raw, 2)}$ : on arrondit **à l’entier supérieur**, $n = ${Math.ceil(raw - 1e-9)}$.`, difficulty: 2 },
    { value: Math.ceil(raw - 1e-9), tolerance: 0, traps: [{ value: Math.floor(raw), tolerance: 0, errorTag: 'sample-size-round', feedback: 'Il faut arrondir à l’entier SUPÉRIEUR pour garantir la précision.' }, { value: Math.ceil((zc * sigma) / C), tolerance: 0, errorTag: 'sample-size-square', feedback: 'Vous avez obtenu $\\sqrt n$ : il faut élever au carré.' }] },
  )
})

const ciDiffKnown = gen('g.ci-diff-known', ['ic-deux-populations'], 'c3-deux-populations', (rng) => {
  const s1 = randInt(rng, 8, 20) * 100
  const s2 = randInt(rng, 8, 20) * 100
  const n1 = pick(rng, [36, 40, 50, 64])
  const n2 = pick(rng, [36, 45, 60, 81])
  const x1 = randInt(rng, 80, 120) * 100
  const x2 = x1 - randInt(rng, -5, 12) * 100
  const se = Math.sqrt((s1 * s1) / n1 + (s2 * s2) / n2)
  const d = x1 - x2
  const E = 1.96 * se
  return steps(
    'steps',
    { id: '', concepts: ['ic-deux-populations'], prompt: `Salaires (DH) de deux régions, σ connus : Casablanca $\\sigma_1 = ${s1}$, $n_1 = ${n1}$, $\\bar x_1 = ${x1}$ ; Béni Mellal $\\sigma_2 = ${s2}$, $n_2 = ${n2}$, $\\bar x_2 = ${x2}$. IC à 95 % de $\\mu_1 - \\mu_2$ ($z = 1{,}96$).`, solution: `$IC = ${d} \\pm 1{,}96\\times${tex(se, 3)} = [${tex(d - E, 2)} ; ${tex(d + E, 2)}]$. ${d - E > 0 || d + E < 0 ? '0 ∉ IC : différence significative.' : '0 ∈ IC : pas de différence significative.'}` },
    [
      numeric({ id: 'p1', concepts: ['ic-deux-populations'], prompt: 'Erreur-type $\\sqrt{\\sigma_1^2/n_1 + \\sigma_2^2/n_2}$ (2 décimales) ?', solution: `$${tex(se, 3)}$.` }, { value: se, tolerance: 0.01, traps: [{ value: s1 / Math.sqrt(n1) + s2 / Math.sqrt(n2), tolerance: 0.01, errorTag: 'se-sum', feedback: 'On additionne les VARIANCES sous la racine, pas les écarts-types.' }] }),
      numeric({ id: 'p2', concepts: ['ic-deux-populations'], prompt: 'Borne inférieure (2 décimales) ?', solution: `${tex(d - E, 2)}` }, { value: d - E, tolerance: 0.02 }),
      numeric({ id: 'p3', concepts: ['ic-deux-populations'], prompt: 'Borne supérieure (2 décimales) ?', solution: `${tex(d + E, 2)}` }, { value: d + E, tolerance: 0.02 }),
      qcm({ id: 'p4', concepts: ['ic-deux-populations'], prompt: 'Conclusion ?', solution: d - E > 0 || d + E < 0 ? '0 n’appartient pas à l’IC : différence significative à 95 %.' : '0 appartient à l’IC : différence non significative.' }, [['Différence significative (0 ∉ IC)', d - E > 0 || d + E < 0, undefined, 'ci-zero'], ['Pas de différence significative (0 ∈ IC)', !(d - E > 0 || d + E < 0), undefined, 'ci-zero']]),
    ],
  )
})

const ciPooled = gen('g.ci-pooled', ['ic-deux-populations'], 'c3-deux-populations', (rng) => {
  const n1 = randInt(rng, 8, 15)
  const n2 = randInt(rng, 8, 15)
  const v1 = randInt(rng, 10, 30)
  const v2 = randInt(rng, 10, 30)
  const nu = n1 + n2 - 2
  const sp2 = ((n1 - 1) * v1 + (n2 - 1) * v2) / nu
  const tc = round(P.t(nu, 0.975), 3)
  const d = randInt(rng, 1, 9)
  const E = tc * Math.sqrt(sp2) * Math.sqrt(1 / n1 + 1 / n2)
  return steps(
    'steps',
    { id: '', concepts: ['ic-deux-populations'], prompt: `Deux méthodes d’enseignement, populations normales de même variance inconnue. Groupe A : $n_A = ${n1}$, $s_A^{*2} = ${v1}$ ; groupe B : $n_B = ${n2}$, $s_B^{*2} = ${v2}$ ; $\\bar x_A - \\bar x_B = ${d}$. IC à 95 % de $\\mu_A-\\mu_B$ ($t_{${nu};\\,0,975} = ${tex(tc, 3)}$).`, solution: `$S_p^2 = ${tex(sp2, 3)}$, $IC = ${d} \\pm ${tex(tc, 3)}\\times${tex(Math.sqrt(sp2), 3)}\\times\\sqrt{\\tfrac1{${n1}}+\\tfrac1{${n2}}} = [${tex(d - E, 3)} ; ${tex(d + E, 3)}]$.` },
    [
      numeric({ id: 'p1', concepts: ['ddl'], prompt: 'Degrés de liberté ν ?', solution: `$\\nu = ${n1} + ${n2} - 2 = ${nu}$.` }, { value: nu, tolerance: 0, traps: [{ value: n1 + n2, tolerance: 0, errorTag: 'ddl', feedback: 'ν = n₁ + n₂ − 2.' }] }),
      numeric({ id: 'p2', concepts: ['ic-deux-populations'], prompt: 'Variance groupée $S_p^2$ (3 décimales) ?', solution: `$S_p^2 = \\dfrac{${n1 - 1}\\times${v1}+${n2 - 1}\\times${v2}}{${nu}} = ${tex(sp2, 3)}$.` }, { value: sp2, tolerance: 0.002, traps: [{ value: (v1 + v2) / 2, tolerance: 0.002, errorTag: 'pooled-variance', feedback: 'La variance groupée pondère par $(n_i - 1)$, ce n’est pas une simple moyenne.' }] }),
      numeric({ id: 'p3', concepts: ['ic-deux-populations'], prompt: 'Borne inférieure (3 décimales) ?', solution: `${tex(d - E, 3)}` }, { value: d - E, tolerance: 0.004 }),
      numeric({ id: 'p4', concepts: ['ic-deux-populations'], prompt: 'Borne supérieure (3 décimales) ?', solution: `${tex(d + E, 3)}` }, { value: d + E, tolerance: 0.004 }),
    ],
  )
})

const ciDiffProp = gen('g.ci-diff-prop', ['ic-deux-populations'], 'c3-deux-populations', (rng) => {
  const n1 = pick(rng, [150, 200, 250, 300])
  const n2 = pick(rng, [150, 200, 250, 300])
  const p1 = round(0.5 + rng() * 0.4, 2)
  const p2 = round(p1 - 0.02 - rng() * 0.15, 2)
  const se = Math.sqrt((p1 * (1 - p1)) / n1 + (p2 * (1 - p2)) / n2)
  const d = p1 - p2
  const E = 1.96 * se
  return numeric(
    { id: '', concepts: ['ic-deux-populations'], prompt: `Taux de conversion de deux versions d’un site (A/B testing) : $\\hat p_1 = ${tex(p1, 2)}$ ($n_1 = ${n1}$), $\\hat p_2 = ${tex(p2, 2)}$ ($n_2 = ${n2}$). Borne **inférieure** de l’IC à 95 % de $p_1 - p_2$ (4 décimales, z = 1,96) ?`, solution: `$\\sqrt{\\frac{${tex(p1, 2)}\\times${tex(1 - p1, 2)}}{${n1}}+\\frac{${tex(p2, 2)}\\times${tex(1 - p2, 2)}}{${n2}}} = ${tex(se, 5)}$ ; borne inf. $= ${tex(d, 2)} - 1{,}96\\times${tex(se, 5)} = ${tex(d - E, 4)}$.`, difficulty: 3 },
    { value: d - E, tolerance: 0.0008 },
  )
})

const ciRatio = gen('g.ci-ratio', ['ic-deux-populations'], 'c3-deux-populations', (rng) => {
  const n1 = pick(rng, [11, 13, 16, 21])
  const n2 = pick(rng, [10, 13, 16, 25])
  const v1 = round(0.2 + rng(), 2)
  const v2 = round(0.2 + rng(), 2)
  const f12 = round(P.F(n1 - 1, n2 - 1, 0.95), 2)
  const f21 = round(P.F(n2 - 1, n1 - 1, 0.95), 2)
  const r = v1 / v2
  return steps(
    'steps',
    { id: '', concepts: ['ic-deux-populations'], prompt: `Deux laboratoires mesurent un dosage (populations normales). Labo 1 : $n_1 = ${n1}$, $s_1^{*2} = ${tex(v1, 2)}$ ; Labo 2 : $n_2 = ${n2}$, $s_2^{*2} = ${tex(v2, 2)}$. IC à 90 % de $\\sigma_1^2/\\sigma_2^2$.\n\nDonnées : $F_{${n1 - 1},${n2 - 1};\\,0,95} = ${tex(f12, 2)}$, $F_{${n2 - 1},${n1 - 1};\\,0,95} = ${tex(f21, 2)}$.`, solution: `$r = ${tex(r, 4)}$, $IC = [r/${tex(f12, 2)} ; r\\times${tex(f21, 2)}] = [${tex(r / f12, 3)} ; ${tex(r * f21, 3)}]$.` },
    [
      numeric({ id: 'p1', concepts: ['ic-deux-populations'], prompt: 'Borne inférieure (3 décimales) ?', solution: `$${tex(r, 4)}/${tex(f12, 2)} = ${tex(r / f12, 3)}$.` }, { value: r / f12, tolerance: 0.003, traps: [{ value: r / f21, tolerance: 0.003, errorTag: 'fisher-order', feedback: 'Pour la borne inférieure : $F_{n_1-1, n_2-1}$ (ddl dans l’ordre numérateur, dénominateur).' }] }),
      numeric({ id: 'p2', concepts: ['ic-deux-populations'], prompt: 'Borne supérieure (3 décimales) ?', solution: `$${tex(r, 4)}\\times${tex(f21, 2)} = ${tex(r * f21, 3)}$.` }, { value: r * f21, tolerance: 0.003 }),
      qcm({ id: 'p3', concepts: ['ic-deux-populations'], prompt: 'Peut-on considérer les variances égales ?', solution: r / f12 <= 1 && 1 <= r * f21 ? '1 ∈ IC : égalité plausible.' : '1 ∉ IC : variances différentes.' }, [['Oui (1 ∈ IC)', r / f12 <= 1 && 1 <= r * f21, undefined, 'ci-zero'], ['Non (1 ∉ IC)', !(r / f12 <= 1 && 1 <= r * f21), undefined, 'ci-zero']]),
    ],
  )
})

export const inferenceGenerators: Generator[] = [
  easPool, seMean, cltProb, cltPool, finiteCorrection, samplingLawChoice, chi2SampleVariance,
  biasCalc, estimatorPool, eqEfficiency, sufficiencyPool, moments, mle, mleNumeric, esbvmPool, fisherInfo, crPool,
  ciMeaning, ciWidth, ciMeanZ, criticalZ, ciMeanT, ciMethodChoice, ciVariance, ciProportion, sampleSize,
  ciDiffKnown, ciPooled, ciDiffProp, ciRatio,
]

export type { Rng }
