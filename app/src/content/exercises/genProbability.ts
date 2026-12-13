/** Générateurs — Étape B : probabilités et variables aléatoires. */
import * as P from '../../engine/stats/distributions'
import type { Generator } from '../types'
import { choice, fr, gen, numeric, pick, pool, qcm, randInt, tex, tol } from './helpers'

const events = gen('g.events', ['evenements'], 'b1-evenements', (rng) => {
  const kind = pick(rng, ['die', 'urn', 'cards'] as const)
  if (kind === 'die') {
    const set = pick(rng, [
      { label: 'obtenir un nombre pair', fav: 3 },
      { label: 'obtenir un multiple de 3', fav: 2 },
      { label: 'obtenir au moins 5', fav: 2 },
      { label: 'obtenir un nombre premier (2, 3, 5)', fav: 3 },
    ])
    return numeric(
      { id: '', concepts: ['evenements'], prompt: `On lance un dé équilibré à 6 faces, $\\Omega = \\{1,2,3,4,5,6\\}$. Quelle est la probabilité de l’événement « ${set.label} » ? (arrondir à $10^{-3}$)`, solution: `Équiprobabilité : $P(A) = \\dfrac{\\text{card}(A)}{\\text{card}(\\Omega)} = \\dfrac{${set.fav}}{6} \\approx ${tex(set.fav / 6, 3)}$.`, difficulty: 1 },
      { value: set.fav / 6, tolerance: tol(3) },
    )
  }
  if (kind === 'urn') {
    const r = randInt(rng, 2, 8)
    const b = randInt(rng, 2, 8)
    return numeric(
      { id: '', concepts: ['evenements'], prompt: `Une urne contient ${r} boules rouges et ${b} boules bleues. On tire une boule au hasard. Probabilité qu’elle soit bleue ? (arrondir à $10^{-3}$)`, solution: `$P(B) = \\dfrac{${b}}{${r + b}} \\approx ${tex(b / (r + b), 3)}$.`, difficulty: 1 },
      { value: b / (r + b), tolerance: tol(3), traps: [{ value: b / r, tolerance: tol(3), errorTag: 'proba-denominator', feedback: 'Le dénominateur est le nombre TOTAL de cas possibles.' }] },
    )
  }
  return numeric(
    { id: '', concepts: ['evenements'], prompt: 'On tire une carte d’un jeu de 52 cartes. Probabilité de tirer un cœur OU un roi ? (arrondir à $10^{-3}$)', solution: '$P(C\\cup R) = P(C) + P(R) - P(C\\cap R) = \\frac{13}{52}+\\frac4{52}-\\frac1{52} = \\frac{16}{52} \\approx 0{,}308$. On retire le roi de cœur compté deux fois.', difficulty: 2 },
    { value: 16 / 52, tolerance: tol(3), traps: [{ value: 17 / 52, tolerance: tol(3), errorTag: 'union-double-count', feedback: 'Le roi de cœur est compté deux fois : retranchez $P(C\\cap R)$.' }] },
  )
})

const complementUnion = gen('g.complement-union', ['evenements'], 'b1-evenements', (rng) => {
  const pA = randInt(rng, 2, 6) / 10
  const pB = randInt(rng, 2, 5) / 10
  const pAB = randInt(rng, 1, Math.min(pA, pB) * 10 - 1) / 10
  const ask = pick(rng, ['union', 'complement', 'none'] as const)
  const u = pA + pB - pAB
  if (ask === 'complement')
    return numeric(
      { id: '', concepts: ['evenements'], prompt: `Un client achète un article avec la probabilité $P(A) = ${tex(pA, 1)}$. Probabilité qu’il **n’achète pas** ?`, solution: `$P(\\bar A) = 1 - P(A) = 1 - ${tex(pA, 1)} = ${tex(1 - pA, 1)}$.`, difficulty: 1 },
      { value: 1 - pA, tolerance: tol(2) },
    )
  return numeric(
    {
      id: '',
      concepts: ['evenements'],
      prompt: `Dans une école, $P(A) = ${tex(pA, 1)}$ (pratique le football), $P(B) = ${tex(pB, 1)}$ (pratique le basket), $P(A\\cap B) = ${tex(pAB, 1)}$. Calculer ${ask === 'union' ? '$P(A \\cup B)$' : 'la probabilité de ne pratiquer **aucun** des deux sports'}.`,
      solution: `$P(A\\cup B) = P(A) + P(B) - P(A\\cap B) = ${tex(u, 2)}$.${ask === 'none' ? ` Aucun des deux : $P(\\overline{A\\cup B}) = 1 - ${tex(u, 2)} = ${tex(1 - u, 2)}$.` : ''}`,
      difficulty: 2,
    },
    { value: ask === 'union' ? u : 1 - u, tolerance: tol(2), traps: [{ value: ask === 'union' ? pA + pB : 1 - pA - pB, tolerance: tol(2), errorTag: 'union-double-count', feedback: 'Il faut retrancher l’intersection $P(A\\cap B)$, comptée deux fois.' }] },
  )
})

const conditional = gen('g.conditional', ['conditionnelle'], 'b2-conditionnelle', (rng) => {
  const a = randInt(rng, 10, 40)
  const b = randInt(rng, 10, 40)
  const c = randInt(rng, 10, 40)
  const d = randInt(rng, 10, 40)
  const N = a + b + c + d
  return numeric(
    {
      id: '',
      concepts: ['conditionnelle'],
      prompt: `Enquête auprès de ${N} étudiants :\n$$\\begin{array}{l|cc|c} & \\text{Utilise l’IA} & \\text{N’utilise pas} & \\text{Total}\\\\\\hline \\text{Admis} & ${a} & ${b} & ${a + b}\\\\ \\text{Ajourné} & ${c} & ${d} & ${c + d}\\\\\\hline \\text{Total} & ${a + c} & ${b + d} & ${N}\\end{array}$$\nOn choisit un étudiant qui **utilise l’IA**. Probabilité qu’il soit admis ? (arrondir à $10^{-3}$)`,
      solution: `$P(\\text{Admis} \\mid \\text{IA}) = \\dfrac{P(\\text{Admis}\\cap\\text{IA})}{P(\\text{IA})} = \\dfrac{${a}}{${a + c}} \\approx ${tex(a / (a + c), 3)}$. On se restreint à la colonne « Utilise l’IA ».`,
      difficulty: 2,
    },
    {
      value: a / (a + c),
      tolerance: tol(3),
      traps: [
        { value: a / N, tolerance: tol(3), errorTag: 'conditional-vs-joint', feedback: 'C’est $P(\\text{Admis}\\cap\\text{IA})$ ; la probabilité conditionnelle divise par $P(\\text{IA})$.' },
        { value: a / (a + b), tolerance: tol(3), errorTag: 'conditional-reversed', feedback: 'C’est $P(\\text{IA} \\mid \\text{Admis})$ : le conditionnement est inversé.' },
      ],
    },
  )
})

const independence = pool('g.independence', ['conditionnelle'], 'b2-conditionnelle', [
  qcm(
    { id: 'in-1', concepts: ['conditionnelle'], prompt: '$P(A) = 0{,}4$, $P(B) = 0{,}5$, $P(A\\cap B) = 0{,}2$. A et B sont-ils indépendants ?', solution: '$P(A)P(B) = 0{,}4\\times0{,}5 = 0{,}2 = P(A\\cap B)$ : oui, indépendants.' },
    [['Oui', true], ['Non', false, 'Vérifiez $P(A\\cap B) = P(A)P(B)$.', 'independence-test']],
  ),
  qcm(
    { id: 'in-2', concepts: ['conditionnelle'], prompt: '$P(A) = 0{,}3$, $P(B) = 0{,}6$, $P(A\\cap B) = 0{,}1$. A et B sont-ils indépendants ?', solution: '$P(A)P(B) = 0{,}18 \\ne 0{,}1$ : dépendants.' },
    [['Non, ils sont dépendants', true], ['Oui', false, '$0{,}3\\times0{,}6 = 0{,}18 \\ne 0{,}1$.', 'independence-test']],
  ),
  qcm(
    { id: 'in-3', concepts: ['conditionnelle'], prompt: 'Deux événements **incompatibles** (disjoints) de probabilités non nulles sont-ils indépendants ?', solution: 'Non : $P(A\\cap B) = 0$ alors que $P(A)P(B) > 0$. Incompatible ≠ indépendant (erreur très fréquente).' },
    [['Non', true], ['Oui, toujours', false, 'Si A se réalise, B est impossible : A renseigne sur B.', 'incompatible-independent']],
  ),
  qcm(
    { id: 'in-4', concepts: ['conditionnelle'], prompt: 'On tire deux boules **avec remise** dans une urne. Les deux tirages sont :', solution: 'Avec remise, la composition de l’urne ne change pas : tirages indépendants (c’est le cadre de la loi binomiale et de l’EAS).' },
    [['Indépendants', true], ['Dépendants', false, 'C’est le cas SANS remise.', 'independence-test']],
  ),
  qcm(
    { id: 'in-5', concepts: ['conditionnelle'], prompt: 'Règle de multiplication : $P(A\\cap B) = $', solution: '$P(A\\cap B) = P(A)\\,P(B\\mid A)$ ; si indépendants, $= P(A)P(B)$.' },
    [['$P(A)\\,P(B\\mid A)$', true], ['$P(A) + P(B)$', false, 'C’est (presque) l’union.', 'conditional-vs-joint'], ['$P(B\\mid A)/P(A)$', false]],
  ),
])

// ---------------------------------------------------------------- v.a. discrètes

function randomLaw(rng: () => number) {
  const values = [0, 1, 2, 3].slice(0, randInt(rng, 3, 4))
  const raw = values.map(() => randInt(rng, 1, 5))
  const s = raw.reduce((a, b) => a + b, 0)
  let probs = raw.map((r) => Math.round((r / s) * 20) / 20)
  const diff = 1 - probs.reduce((a, b) => a + b, 0)
  probs[0] = Math.round((probs[0] + diff) * 100) / 100
  if (probs.some((p) => p <= 0)) probs = values.map(() => 1 / values.length)
  return { values, probs }
}

const lawTable = (values: number[], probs: (number | string)[]) =>
  `$$\\begin{array}{c|${'c'.repeat(values.length)}} x_i & ${values.join(' & ')}\\\\\\hline P(X=x_i) & ${probs.map((p) => (typeof p === 'number' ? tex(p, 3) : p)).join(' & ')}\\end{array}$$`

const vaLaw = gen('g.va-law', ['va-discrete'], 'b3-va-discrete', (rng) => {
  const { values, probs } = randomLaw(rng)
  const k = randInt(rng, 0, values.length - 1)
  return numeric(
    { id: '', concepts: ['va-discrete'], prompt: `X désigne le nombre de pièces non conformes dans un lot. Sa loi est :\n${lawTable(values, probs.map((p, i) => (i === k ? 'p' : p)))}\nDéterminer $p$.`, solution: `La somme des probabilités vaut 1 : $p = 1 - (${probs.filter((_, i) => i !== k).map((p) => tex(p, 3)).join('+')}) = ${tex(probs[k], 3)}$.`, difficulty: 1 },
    { value: probs[k], tolerance: tol(3) },
  )
})

const cdfDiscrete = gen('g.cdf-discrete', ['va-discrete'], 'b3-va-discrete', (rng) => {
  const { values, probs } = randomLaw(rng)
  const k = randInt(rng, 0, values.length - 2)
  const F = probs.slice(0, k + 1).reduce((a, b) => a + b, 0)
  return numeric(
    { id: '', concepts: ['va-discrete'], prompt: `${lawTable(values, probs)}\nCalculer $F(${values[k]}) = P(X \\le ${values[k]})$.`, solution: `$F(${values[k]}) = ${probs.slice(0, k + 1).map((p) => tex(p, 3)).join(' + ')} = ${tex(F, 3)}$.`, difficulty: 1 },
    { value: F, tolerance: tol(3), traps: [{ value: probs[k], tolerance: tol(3), errorTag: 'cdf-vs-pmf', feedback: 'Vous avez donné $P(X = x)$ ; $F(x) = P(X \\le x)$ cumule les probabilités.' }] },
  )
})

const expectation = gen('g.expectation', ['esperance-variance'], 'b3-esperance-variance', (rng) => {
  const { values, probs } = randomLaw(rng)
  const E = values.reduce((s, v, i) => s + v * probs[i], 0)
  return numeric(
    { id: '', concepts: ['esperance-variance'], prompt: `Nombre de clients X arrivant au guichet par minute :\n${lawTable(values, probs)}\nCalculer $E(X)$.`, solution: `$E(X) = \\sum x_i P(X=x_i) = ${values.map((v, i) => `${v}\\times${tex(probs[i], 3)}`).join('+')} = ${tex(E, 3)}$.`, difficulty: 1 },
    { value: E, tolerance: tol(3), traps: [{ value: values.reduce((a, b) => a + b, 0) / values.length, tolerance: tol(3), errorTag: 'expectation-unweighted', feedback: 'L’espérance pondère chaque valeur par sa probabilité.' }] },
  )
})

const varianceVa = gen('g.variance-va', ['esperance-variance'], 'b3-esperance-variance', (rng) => {
  const { values, probs } = randomLaw(rng)
  const E = values.reduce((s, v, i) => s + v * probs[i], 0)
  const E2 = values.reduce((s, v, i) => s + v * v * probs[i], 0)
  const V = E2 - E * E
  return numeric(
    { id: '', concepts: ['esperance-variance'], prompt: `${lawTable(values, probs)}\nCalculer $V(X)$ avec la formule de König : $V(X) = E(X^2) - E(X)^2$ (arrondir à $10^{-3}$).`, solution: `$E(X) = ${tex(E, 3)}$, $E(X^2) = ${tex(E2, 3)}$, donc $V(X) = ${tex(E2, 3)} - ${tex(E, 3)}^2 = ${tex(V, 3)}$.`, difficulty: 2 },
    { value: V, tolerance: tol(3), traps: [{ value: E2 - E, tolerance: tol(3), errorTag: 'konig', feedback: 'On retranche $E(X)^2$ (le carré de l’espérance), pas $E(X)$.' }, { value: Math.sqrt(Math.max(V, 0)), tolerance: tol(3), errorTag: 'variance-std-confusion', feedback: 'C’est l’écart-type $\\sigma(X)$.' }] },
  )
})

const linearity = gen('g.linearity', ['esperance-variance'], 'b3-esperance-variance', (rng) => {
  const E = randInt(rng, 2, 10)
  const V = randInt(rng, 1, 9)
  const a = randInt(rng, 2, 5)
  const b = randInt(rng, 1, 20)
  const askVar = rng() < 0.5
  return numeric(
    { id: '', concepts: ['esperance-variance'], prompt: `Une PME vend X articles par jour avec $E(X) = ${E}$ et $V(X) = ${V}$. Le gain journalier est $G = ${a}X + ${b}$ (DH). Calculer ${askVar ? '$V(G)$' : '$E(G)$'}.`, solution: askVar ? `$V(aX+b) = a^2V(X) = ${a}^2\\times${V} = ${a * a * V}$ : la constante $b$ ne change pas la dispersion.` : `$E(aX+b) = aE(X)+b = ${a}\\times${E}+${b} = ${a * E + b}$.`, difficulty: 2 },
    {
      value: askVar ? a * a * V : a * E + b,
      tolerance: 0.001,
      traps: askVar
        ? [
            { value: a * V + b, errorTag: 'variance-linearity', feedback: '$V(aX+b) = a^2 V(X)$ : on élève $a$ au carré et $b$ disparaît.' },
            { value: a * V, errorTag: 'variance-linearity', feedback: 'Il faut $a^2$, pas $a$.' },
            { value: a * a * V + b, errorTag: 'variance-linearity', feedback: 'La constante $b$ ne modifie pas la variance.' },
          ]
        : [],
    },
  )
})

// ---------------------------------------------------------------- lois discrètes

const binomialProb = gen('g.binomial-prob', ['binomiale'], 'b4-bernoulli-binomiale', (rng) => {
  const n = randInt(rng, 5, 12)
  const p = pick(rng, [0.1, 0.2, 0.25, 0.3, 0.4, 0.5])
  const k = randInt(rng, 0, Math.min(n, 4))
  const v = P.binomial.pmf(k, n, p)
  return numeric(
    {
      id: '',
      concepts: ['binomiale'],
      prompt: `Un joueur réussit un penalty avec la probabilité $p = ${tex(p, 2)}$, indépendamment d’un tir à l’autre. Il tire ${n} penalties. Probabilité de réussir **exactement ${k}** tirs ? (arrondir à $10^{-4}$)`,
      solution: `$X \\sim \\mathcal B(${n} ; ${tex(p, 2)})$ : $P(X=${k}) = C_{${n}}^{${k}}\\,${tex(p, 2)}^{${k}}\\,${tex(1 - p, 2)}^{${n - k}} = ${P.combination(n, k)}\\times ${tex(p ** k, 6)} \\times ${tex((1 - p) ** (n - k), 6)} \\approx ${tex(v, 4)}$.`,
      difficulty: 2,
    },
    { value: v, tolerance: tol(4), traps: [{ value: p ** k * (1 - p) ** (n - k), tolerance: tol(4), errorTag: 'binomial-coef', feedback: 'Vous avez oublié le coefficient $C_n^k$ (nombre de séquences possibles).' }] },
  )
})

const binomialMoments = gen('g.binomial-moments', ['binomiale'], 'b4-bernoulli-binomiale', (rng) => {
  const n = randInt(rng, 10, 100)
  const p = pick(rng, [0.05, 0.1, 0.2, 0.3, 0.6])
  const askVar = rng() < 0.5
  return numeric(
    { id: '', concepts: ['binomiale'], prompt: `Une usine produit ${p * 100} % de pièces défectueuses. On prélève ${n} pièces avec remise ; X = nombre de défectueuses. Calculer ${askVar ? '$V(X)$' : '$E(X)$'}.`, solution: askVar ? `$V(X) = npq = ${n}\\times${tex(p, 2)}\\times${tex(1 - p, 2)} = ${tex(n * p * (1 - p), 3)}$.` : `$E(X) = np = ${n}\\times${tex(p, 2)} = ${tex(n * p, 2)}$.`, difficulty: 1 },
    { value: askVar ? n * p * (1 - p) : n * p, tolerance: 0.01, traps: askVar ? [{ value: n * p, tolerance: 0.01, errorTag: 'binomial-moments', feedback: 'C’est l’espérance ; la variance vaut $npq$.' }] : [] },
  )
})

const lawRecognition = pool('g.law-recognition', ['reconnaitre-loi'], 'b4-hyper-geo-pascal', [
  qcm(
    { id: 'lr-1', concepts: ['reconnaitre-loi'], prompt: 'On compte le nombre d’appels reçus par un centre d’appels en 10 minutes (nombre moyen connu, appels indépendants). Quelle loi ?', solution: 'Nombre d’événements dans un intervalle de temps fixé, fréquence moyenne connue : **loi de Poisson**.', origin: 'official', source: { docId: 'cours-va', location: 'diapos 36-38' } },
    [['Poisson $\\mathcal P(\\lambda)$', true], ['Binomiale', false, 'Pas de nombre fixe n d’épreuves ici.', 'law-confusion'], ['Géométrique', false, 'On ne compte pas un temps d’attente.', 'law-confusion']],
  ),
  qcm(
    { id: 'lr-2', concepts: ['reconnaitre-loi'], prompt: 'Un lac contient 100 poissons dont 25 brochets. On pêche 10 poissons (sans remise). Loi du nombre de brochets ?', solution: 'Tirage SANS remise dans une population finie : **hypergéométrique** $\\mathcal H(10 ; \\tfrac14 ; 100)$ (exemple du cours).', origin: 'official', source: { docId: 'cours-va', location: 'diapo 26' } },
    [['Hypergéométrique', true], ['Binomiale', false, 'La binomiale suppose des tirages AVEC remise (indépendants).', 'law-confusion'], ['Poisson', false, undefined, 'law-confusion']],
  ),
  qcm(
    { id: 'lr-3', concepts: ['reconnaitre-loi'], prompt: 'On lance une pièce truquée jusqu’à obtenir le premier pile. X = nombre de lancers nécessaires. Loi ?', solution: 'Rang du premier succès dans des épreuves de Bernoulli indépendantes : **loi géométrique**.' },
    [['Géométrique', true], ['Binomiale', false, 'Le nombre d’essais n’est pas fixé à l’avance.', 'law-confusion'], ['Pascal', false, 'Pascal = rang du r-ième succès (r > 1).', 'law-confusion']],
  ),
  qcm(
    { id: 'lr-4', concepts: ['reconnaitre-loi'], prompt: 'On interroge 20 clients choisis avec remise ; chacun est satisfait avec la probabilité 0,7. X = nombre de satisfaits. Loi ?', solution: 'n = 20 épreuves de Bernoulli indépendantes de même paramètre : **binomiale** $\\mathcal B(20 ; 0{,}7)$.' },
    [['Binomiale $\\mathcal B(20 ; 0{,}7)$', true], ['Bernoulli $\\mathcal B(0{,}7)$', false, 'Bernoulli = UNE seule épreuve.', 'law-confusion'], ['Hypergéométrique', false, 'Tirages avec remise → binomiale.', 'law-confusion']],
  ),
  qcm(
    { id: 'lr-5', concepts: ['reconnaitre-loi'], prompt: 'On lance une pièce jusqu’au 3ᵉ pile. X = nombre total de lancers. Loi ?', solution: 'Rang du r-ième succès : **loi de Pascal** $\\mathcal P(3, p)$. (Le nombre d’échecs avant le 3ᵉ succès suivrait une binomiale négative.)', origin: 'official', source: { docId: 'cours-va', location: 'diapos 30-35' } },
    [['Pascal', true], ['Géométrique', false, 'Géométrique = premier succès.', 'law-confusion'], ['Binomiale négative', false, 'La binomiale négative compte les ÉCHECS : Y = X − r.', 'law-confusion']],
  ),
  qcm(
    { id: 'lr-6', concepts: ['reconnaitre-loi'], prompt: 'Une urne contient des boules numérotées de 1 à n ; on en tire une. X = numéro obtenu. Loi ?', solution: 'Toutes les valeurs 1…n sont équiprobables : **loi uniforme discrète** $\\mathcal U(n)$.' },
    [['Uniforme discrète', true], ['Binomiale', false, undefined, 'law-confusion'], ['Poisson', false, undefined, 'law-confusion']],
  ),
  qcm(
    { id: 'lr-7', concepts: ['reconnaitre-loi'], prompt: 'La durée de vie d’un composant électronique (sans usure, « sans mémoire ») se modélise souvent par :', solution: 'Temps d’attente / durée de vie : **loi exponentielle** $\\mathcal E(\\alpha)$ (cours, diapo 47).' },
    [['Une loi exponentielle', true], ['Une loi de Poisson', false, 'Poisson compte des événements ; l’exponentielle mesure une durée.', 'law-confusion'], ['Une loi binomiale', false, undefined, 'law-confusion']],
  ),
])

const geometric = gen('g.geometric', ['lois-attente'], 'b4-hyper-geo-pascal', (rng) => {
  const p = pick(rng, [0.1, 0.2, 0.25, 0.4])
  const k = randInt(rng, 1, 5)
  const askMean = rng() < 0.4
  return numeric(
    { id: '', concepts: ['lois-attente'], prompt: askMean ? `Un commercial conclut une vente à chaque appel avec la probabilité ${tex(p, 2)}. En moyenne, combien d’appels faut-il pour conclure la première vente ?` : `Probabilité de succès ${tex(p, 2)} à chaque essai. X = rang du premier succès (loi géométrique du cours). Calculer $P(X = ${k})$ (arrondir à $10^{-4}$).`, solution: askMean ? `$E(X) = 1/p = ${tex(1 / p, 2)}$ appels.` : `$P(X=${k}) = p(1-p)^{${k - 1}} = ${tex(p, 2)}\\times${tex(1 - p, 2)}^{${k - 1}} \\approx ${tex(p * (1 - p) ** (k - 1), 4)}$.`, difficulty: 2 },
    { value: askMean ? 1 / p : p * (1 - p) ** (k - 1), tolerance: askMean ? 0.01 : tol(4), traps: askMean ? [] : [{ value: p * (1 - p) ** k, tolerance: tol(4), errorTag: 'geometric-convention', feedback: 'Dans le cours, X = rang du premier succès : $k-1$ échecs précèdent, d’où $(1-p)^{k-1}$.' }] },
  )
})

const hypergeom = gen('g.hypergeom', ['lois-attente'], 'b4-hyper-geo-pascal', (rng) => {
  const N = pick(rng, [20, 30, 40])
  const N1 = randInt(rng, 4, 10)
  const n = randInt(rng, 3, 5)
  const k = randInt(rng, 0, 2)
  const v = (P.combination(N1, k) * P.combination(N - N1, n - k)) / P.combination(N, n)
  return numeric(
    { id: '', concepts: ['lois-attente'], prompt: `Un lot de ${N} smartphones contient ${N1} appareils défectueux. On en prélève ${n} **sans remise**. Probabilité d’obtenir exactement ${k} défectueux ? (arrondir à $10^{-4}$)`, solution: `Loi hypergéométrique : $P(X=${k}) = \\dfrac{C_{${N1}}^{${k}}\\,C_{${N - N1}}^{${n - k}}}{C_{${N}}^{${n}}} = \\dfrac{${P.combination(N1, k)}\\times${P.combination(N - N1, n - k)}}{${P.combination(N, n)}} \\approx ${tex(v, 4)}$.`, difficulty: 3 },
    { value: v, tolerance: tol(4), traps: [{ value: P.binomial.pmf(k, n, N1 / N), tolerance: tol(4), errorTag: 'law-confusion', feedback: 'Vous avez utilisé la binomiale : sans remise, c’est la loi hypergéométrique.' }] },
  )
})

const poissonProb = gen('g.poisson-prob', ['poisson'], 'b4-poisson', (rng) => {
  const lambda = pick(rng, [1, 1.5, 2, 3, 4, 5])
  const k = randInt(rng, 0, 4)
  const atMost = rng() < 0.35
  const v = atMost ? P.poisson.cdf(k, lambda) : P.poisson.pmf(k, lambda)
  return numeric(
    { id: '', concepts: ['poisson'], prompt: `En moyenne, ${tex(lambda, 1)} voitures arrivent à un feu par minute. Probabilité qu’il en arrive ${atMost ? `**au plus** ${k}` : `**exactement** ${k}`} en une minute ? (arrondir à $10^{-4}$)`, solution: `$X\\sim\\mathcal P(${tex(lambda, 1)})$, $P(X=k) = e^{-\\lambda}\\dfrac{\\lambda^k}{k!}$. ${atMost ? `$P(X\\le ${k}) = \\sum_{j=0}^{${k}} P(X=j) \\approx ${tex(v, 4)}$.` : `$P(X=${k}) = e^{-${tex(lambda, 1)}}\\dfrac{${tex(lambda, 1)}^{${k}}}{${k}!} \\approx ${tex(v, 4)}$.`}`, difficulty: 2 },
    { value: v, tolerance: tol(4), traps: atMost ? [{ value: P.poisson.pmf(k, lambda), tolerance: tol(4), errorTag: 'cdf-vs-pmf', feedback: '« Au plus » : il faut additionner $P(X=0) + … + P(X=k)$.' }] : [] },
  )
})

// ---------------------------------------------------------------- continues

const densityUniform = gen('g.density-uniform', ['va-continue'], 'b5-va-continue', (rng) => {
  const a = randInt(rng, 0, 10)
  const b = a + randInt(rng, 5, 20)
  const c = a + randInt(rng, 1, Math.floor((b - a) / 2))
  const d = c + randInt(rng, 1, b - c)
  return numeric(
    { id: '', concepts: ['va-continue'], prompt: `Le temps d’attente d’un bus suit une loi uniforme sur $[${a} ; ${b}]$ (minutes). Calculer $P(${c} \\le X \\le ${d})$ (arrondir à $10^{-3}$).`, solution: `$f(x) = \\dfrac1{b-a} = \\dfrac1{${b - a}}$ ; $P(${c}\\le X\\le ${d}) = \\displaystyle\\int_{${c}}^{${d}} \\frac{dx}{${b - a}} = \\frac{${d - c}}{${b - a}} \\approx ${tex((d - c) / (b - a), 3)}$ : c’est une aire sous la densité.`, difficulty: 1 },
    { value: (d - c) / (b - a), tolerance: tol(3) },
  )
})

const exponentialGen = gen('g.exponential', ['va-continue'], 'b5-va-continue', (rng) => {
  const mean = pick(rng, [2, 4, 5, 10])
  const alpha = 1 / mean
  const x = randInt(rng, 1, 2 * mean)
  return numeric(
    { id: '', concepts: ['va-continue'], prompt: `La durée de vie (en années) d’un disque SSD suit une loi exponentielle de moyenne ${mean} ans. Probabilité qu’il dure **plus de** ${x} ans ? (arrondir à $10^{-4}$)`, solution: `$\\alpha = 1/E(X) = ${tex(alpha, 3)}$. $P(X > ${x}) = 1 - F(${x}) = e^{-\\alpha x} = e^{-${tex(alpha * x, 3)}} \\approx ${tex(Math.exp(-alpha * x), 4)}$.`, difficulty: 2 },
    { value: Math.exp(-alpha * x), tolerance: tol(4), traps: [{ value: 1 - Math.exp(-alpha * x), tolerance: tol(4), errorTag: 'complement', feedback: 'Ceci est $P(X \\le x)$ ; on demande « plus de ».' }, { value: Math.exp(-mean * x), tolerance: tol(4), errorTag: 'exp-param', feedback: 'Le paramètre est $\\alpha = 1/\\text{moyenne}$.' }] },
  )
})

const normalStandardize = gen('g.normal-standardize', ['normale'], 'b5-normale', (rng) => {
  const mu = randInt(rng, 10, 14)
  const sigma = pick(rng, [1.5, 2, 2.5, 3])
  const x = mu + pick(rng, [-2, -1.5, -1, 1, 1.5, 2, 2.5]) * sigma
  return numeric(
    { id: '', concepts: ['normale'], prompt: `Les notes suivent $X \\sim \\mathcal N(${mu} ; ${tex(sigma, 1)}^2)$. Quelle est la valeur centrée réduite $z$ associée à la note $x = ${tex(x, 2)}$ ?`, solution: `$z = \\dfrac{x-\\mu}{\\sigma} = \\dfrac{${tex(x, 2)}-${mu}}{${tex(sigma, 1)}} = ${tex((x - mu) / sigma, 2)}$ : la note est à ${fr(Math.abs((x - mu) / sigma), 2)} écart(s)-type(s) ${x > mu ? 'au-dessus' : 'en dessous'} de la moyenne.`, difficulty: 1 },
    { value: (x - mu) / sigma, tolerance: tol(2), traps: [{ value: (x - mu) / (sigma * sigma), tolerance: tol(2), errorTag: 'standardize-variance', feedback: 'On divise par l’écart-type σ, pas par la variance σ².' }] },
  )
})

const normalProb = gen('g.normal-prob', ['normale'], 'b5-normale', (rng) => {
  const mu = randInt(rng, 50, 70) * 10
  const sigma = randInt(rng, 3, 8) * 10
  const z1 = pick(rng, [-1.5, -1, -0.5, 0.5, 1, 1.25, 2])
  const x = mu + z1 * sigma
  const kind = pick(rng, ['below', 'above'] as const)
  const v = kind === 'below' ? P.normal.cdf(z1) : 1 - P.normal.cdf(z1)
  return numeric(
    { id: '', concepts: ['normale'], prompt: `La durée de vie d’une batterie suit $\\mathcal N(${mu} ; ${sigma}^2)$ heures. Calculer $P(X ${kind === 'below' ? '<' : '>'} ${tex(x, 1)})$ (arrondir à $10^{-4}$, on peut utiliser $\\Phi$).`, solution: `$z = \\dfrac{${tex(x, 1)}-${mu}}{${sigma}} = ${tex(z1, 2)}$. ${kind === 'below' ? `$P(Z < ${tex(z1, 2)}) = \\Phi(${tex(z1, 2)})` : `$P(Z > ${tex(z1, 2)}) = 1 - \\Phi(${tex(z1, 2)})`} \\approx ${tex(v, 4)}$.`, difficulty: 2 },
    { value: v, tolerance: 0.0015, traps: [{ value: 1 - v, tolerance: 0.0015, errorTag: 'complement', feedback: 'Attention au sens de l’inégalité : $P(Z > z) = 1 - \\Phi(z)$.' }] },
  )
})

const normalQuantile = pool('g.normal-quantile', ['normale'], 'b5-normale', [
  numeric({ id: 'nq-1', concepts: ['normale'], prompt: 'Donner $z_{0,975}$, le quantile de $\\mathcal N(0,1)$ tel que $P(Z \\le z) = 0{,}975$ (2 décimales).', solution: '$z_{0,975} = 1{,}96$ : il laisse 2,5 % à droite. C’est la valeur des IC à 95 % bilatéraux.' }, { value: 1.96, tolerance: 0.006 }),
  numeric({ id: 'nq-2', concepts: ['normale'], prompt: 'Donner $z_{0,95}$ (3 décimales).', solution: '$z_{0,95} \\approx 1{,}645$ (le cours donne 1,6449) : utilisé pour un IC unilatéral à 95 % ou un IC bilatéral à 90 %.' }, { value: 1.6449, tolerance: 0.0015, traps: [{ value: 1.96, errorTag: 'quantile-level', feedback: '1,96 correspond à 0,975 (bilatéral 95 %).', tolerance: 0.01 }] }),
  numeric({ id: 'nq-3', concepts: ['normale'], prompt: 'Donner $z_{0,995}$ (3 décimales).', solution: '$z_{0,995} \\approx 2{,}576$ : IC bilatéral à 99 %.' }, { value: 2.576, tolerance: 0.0015 }),
  numeric({ id: 'nq-4', concepts: ['normale'], prompt: 'Par symétrie, que vaut $z_{0,025}$ ? (2 décimales)', solution: '$z_{0,025} = -z_{0,975} = -1{,}96$ (symétrie de la loi normale centrée réduite).' }, { value: -1.96, tolerance: 0.006, traps: [{ value: 1.96, tolerance: 0.006, errorTag: 'quantile-sign', feedback: 'Le quantile d’ordre 0,025 est à GAUCHE de 0 : il est négatif.' }] }),
  qcm({ id: 'nq-5', concepts: ['normale'], prompt: 'Pour $X\\sim\\mathcal N(\\mu,\\sigma^2)$, environ quelle proportion des valeurs se trouve dans $[\\mu - 2\\sigma ; \\mu + 2\\sigma]$ ?', solution: '$P(-2 < Z < 2) \\approx 0{,}954$ : environ 95 %.' }, [['Environ 95 %', true], ['Environ 68 %', false, 'C’est pour ±1σ.', 'normal-rule'], ['Environ 99,7 %', false, 'C’est pour ±3σ.', 'normal-rule']]),
])

// ---------------------------------------------------------------- lois dérivées

const derivedLaws = pool('g.derived-laws', ['lois-derivees'], 'b6-chi2-student-fisher', [
  qcm({ id: 'dl-1', concepts: ['lois-derivees'], origin: 'official', source: { docId: 'cours-va', location: 'diapo 52' }, prompt: 'Si $X_1, …, X_n$ sont i.i.d. $\\mathcal N(0,1)$, la variable $Z = \\sum X_i^2$ suit :', solution: 'Par définition : $\\chi^2(n)$, avec $E(Z) = n$ et $V(Z) = 2n$.' }, [['$\\chi^2(n)$', true], ['$\\mathcal N(0, n)$', false, 'Une somme de carrés est positive : pas normale.', 'derived-law'], ['$t(n)$', false, undefined, 'derived-law']]),
  qcm({ id: 'dl-2', concepts: ['lois-derivees'], origin: 'official', source: { docId: 'cours-va', location: 'diapo 53' }, prompt: 'Si $X\\sim\\mathcal N(0,1)$ et $Y\\sim\\chi^2(n)$ indépendantes, $T = \\dfrac{X}{\\sqrt{Y/n}}$ suit :', solution: 'Loi de Student à n ddl : $t(n)$.' }, [['$t(n)$', true], ['$F(1, n)$', false, 'C’est la loi de $T^2$.', 'derived-law'], ['$\\chi^2(n)$', false, undefined, 'derived-law']]),
  qcm({ id: 'dl-3', concepts: ['lois-derivees'], origin: 'official', source: { docId: 'cours-va', location: 'diapo 54' }, prompt: '$X\\sim\\chi^2(n)$ et $Y\\sim\\chi^2(m)$ indépendantes. $\\dfrac{X/n}{Y/m}$ suit :', solution: 'Loi de Fisher-Snedecor $F(n, m)$ (attention à l’ordre des ddl : numérateur, dénominateur).' }, [['$F(n, m)$', true], ['$F(m, n)$', false, 'L’ordre compte : ddl du numérateur en premier.', 'fisher-order'], ['$t(n+m)$', false, undefined, 'derived-law']]),
  qcm({ id: 'dl-4', concepts: ['lois-derivees'], prompt: 'Quand le nombre de degrés de liberté augmente, la loi de Student :', solution: 'Elle se rapproche de $\\mathcal N(0,1)$ ; ses queues sont plus épaisses pour de petits ddl. D’où la règle du cours : n ≥ 30 → normale.' }, [['Se rapproche de la loi normale centrée réduite', true], ['Devient de plus en plus asymétrique', false, 'Student est toujours symétrique.', 'derived-law'], ['Se rapproche d’une loi du χ²', false, undefined, 'derived-law']]),
  qcm({ id: 'dl-5', concepts: ['lois-derivees'], prompt: 'Quelle loi est **non symétrique** et à valeurs positives ?', solution: 'Le χ² (somme de carrés) est positif et asymétrique ; Fisher aussi. Student est symétrique autour de 0.' }, [['Le $\\chi^2$', true], ['Student', false, 'Student est symétrique.', 'derived-law'], ['La normale centrée réduite', false]]),
  qcm({ id: 'dl-6', concepts: ['lois-derivees'], prompt: 'Faut-il connaître par cœur la densité de la loi de Student pour l’examen ?', solution: 'Non : selon le cours, les densités de χ², Student et Fisher ne sont pas à connaître (sauf la loi normale). On utilise les tables.', origin: 'official', source: { docId: 'cours-va', location: 'diapo 55' } }, [['Non, on utilise les tables (sauf la loi normale)', true], ['Oui, toutes les densités sont à connaître', false]]),
])

const tableRead = gen('g.table-read', ['lois-derivees'], 'b6-chi2-student-fisher', (rng) => {
  const kind = pick(rng, ['t', 'chi', 'chiLow'] as const)
  const df = pick(rng, [5, 8, 10, 11, 14, 20, 24])
  if (kind === 't') {
    const p = pick(rng, [0.95, 0.975, 0.995])
    return numeric(
      { id: '', concepts: ['lois-derivees'], prompt: `Lire dans la table de Student : $t_{${df};\\,${tex(p, 3)}}$ (3 décimales).`, solution: `$t_{${df};\\,${tex(p, 3)}} = ${tex(P.t(df, p), 3)}$ : valeur dont la probabilité cumulée à gauche vaut ${fr(p, 3)}.`, difficulty: 2 },
      { value: P.t(df, p), tolerance: 0.0015 },
    )
  }
  const p = kind === 'chi' ? pick(rng, [0.95, 0.975]) : pick(rng, [0.025, 0.05])
  return numeric(
    { id: '', concepts: ['lois-derivees'], prompt: `Lire dans la table du $\\chi^2$ : $\\chi^2_{${df};\\,${tex(p, 3)}}$ (probabilité cumulée à gauche, 3 décimales).`, solution: `$\\chi^2_{${df};\\,${tex(p, 3)}} \\approx ${tex(P.chi2(df, p), 3)}$. Rappel : $E(\\chi^2(${df})) = ${df}$, les quantiles bas sont inférieurs à ${df}, les hauts supérieurs.`, difficulty: 2 },
    { value: P.chi2(df, p), tolerance: 0.0015, traps: [{ value: P.chi2(df, 1 - p), tolerance: 0.0015, errorTag: 'chi2-tails', feedback: 'Le χ² n’est pas symétrique : $\\chi^2_{p} \\ne \\chi^2_{1-p}$, et il n’y a pas de valeur négative.' }] },
  )
})

const discreteGraph = gen('g.binomial-graph', ['binomiale'], 'b4-bernoulli-binomiale', (rng) => {
  const n = 10
  const p = pick(rng, [0.2, 0.5, 0.8])
  return choice(
    'graph',
    { id: '', concepts: ['binomiale'], prompt: `Voici le diagramme de la loi $\\mathcal B(10 ; p)$. Quelle est la valeur de $p$ ?`, viz: { id: 'discrete-law', props: { law: 'binomial', n, p, fixed: true } }, solution: `Le mode d’une binomiale est proche de $np$ : ici le pic est vers ${fr(n * p, 0)}, donc $p = ${tex(p, 1)}$. Pour p = 0,5 la loi est symétrique.`, difficulty: 2 },
    [0.2, 0.5, 0.8].map((v) => [`$p = ${tex(v, 1)}$`, v === p, v === p ? undefined : 'Regardez où se situe le pic : $E(X) = np$.', 'binomial-moments']),
  )
})

export const probabilityGenerators: Generator[] = [
  events, complementUnion, conditional, independence, vaLaw, cdfDiscrete, expectation, varianceVa, linearity,
  binomialProb, binomialMoments, lawRecognition, geometric, hypergeom, poissonProb, densityUniform, exponentialGen,
  normalStandardize, normalProb, normalQuantile, derivedLaws, tableRead, discreteGraph,
]
