/** Générateurs — Étape A : statistique descriptive. */
import * as D from '../../engine/stats/descriptive'
import type { Generator } from '../types'
import { complete, fr, gen, numeric, pick, pool, qcm, randInt, choice, tex, tol, type Rng } from './helpers'

const contexts = [
  { pop: 'les 1 200 étudiants de l’EST Béni Mellal', ind: 'un étudiant', ech: '80 étudiants interrogés à la cafétéria', car: 'la note de statistique' },
  { pop: 'les clients d’une agence Maroc Telecom à Fès', ind: 'un client', ech: '150 clients tirés au hasard du fichier', car: 'le niveau de satisfaction' },
  { pop: 'les matchs de Botola Pro de la saison', ind: 'un match', ech: '40 matchs choisis au hasard', car: 'le nombre de buts marqués' },
  { pop: 'les ménages de la ville de Marrakech', ind: 'un ménage', ech: '500 ménages enquêtés par le HCP', car: 'le revenu mensuel' },
  { pop: 'les ampoules produites par une usine en une journée', ind: 'une ampoule', ech: '60 ampoules testées', car: 'la durée de vie' },
]

const vocab = pool('g.vocab', ['vocabulaire'], 'a1-vocabulaire', [
  ...contexts.map((c, i) =>
    qcm(
      { id: `vocab-pop-${i}`, concepts: ['vocabulaire'], prompt: `On étudie ${c.car} pour ${c.pop}. On interroge ${c.ech}. Quelle est la **population** ?`, solution: `La population est l’ensemble de TOUS les individus concernés par l’étude : ${c.pop}. Les ${c.ech} forment l’échantillon.` },
      [
        [c.pop.charAt(0).toUpperCase() + c.pop.slice(1), true],
        [c.ech.charAt(0).toUpperCase() + c.ech.slice(1), false, 'C’est l’échantillon : une partie seulement de la population.', 'confuse-population-echantillon'],
        [c.ind.charAt(0).toUpperCase() + c.ind.slice(1), false, 'C’est un individu (unité statistique), pas l’ensemble.', 'confuse-individu-population'],
        [c.car.charAt(0).toUpperCase() + c.car.slice(1), false, 'C’est le caractère (variable) étudié.', 'confuse-caractere'],
      ],
    ),
  ),
  ...contexts.map((c, i) =>
    qcm(
      { id: `vocab-ind-${i}`, concepts: ['vocabulaire'], prompt: `Dans l’étude de ${c.car} pour ${c.pop}, quelle est l’**unité statistique** (individu) ?`, solution: `L’individu est l’élément sur lequel porte l’observation : ${c.ind}.` },
      [
        [c.ind.charAt(0).toUpperCase() + c.ind.slice(1), true],
        [c.car.charAt(0).toUpperCase() + c.car.slice(1), false, 'Le caractère est ce qu’on mesure SUR l’individu.', 'confuse-caractere'],
        [c.pop.charAt(0).toUpperCase() + c.pop.slice(1), false, 'C’est la population entière.', 'confuse-individu-population'],
      ],
    ),
  ),
  qcm(
    { id: 'vocab-recensement', concepts: ['vocabulaire'], prompt: 'Le Recensement Général de la Population et de l’Habitat (RGPH) du HCP interroge tous les ménages du Maroc. C’est :', solution: 'Interroger **chaque** individu sans exception = méthode exhaustive (recensement).' },
    [
      ['Une méthode exhaustive (recensement)', true],
      ['Une enquête par sondage', false, 'Un sondage n’examine qu’une partie de la population.', 'confuse-recensement-sondage'],
      ['Un échantillonnage aléatoire', false, 'L’échantillonnage prélève un sous-ensemble.', 'confuse-recensement-sondage'],
    ],
  ),
  qcm(
    { id: 'vocab-sondage', concepts: ['vocabulaire'], prompt: 'Pourquoi une entreprise préfère-t-elle souvent un **sondage** à un recensement ?', solution: 'Le recensement est souvent impossible ou trop coûteux (temps, argent) ; parfois il détruit les individus (tester la durée de vie de toutes les ampoules !).' },
    [
      ['Parce que le recensement est souvent trop coûteux ou impossible', true],
      ['Parce que le sondage donne toujours un résultat exact', false, 'Un sondage comporte une erreur d’échantillonnage : il n’est jamais exact.', 'confuse-recensement-sondage'],
      ['Parce que le recensement ne concerne que les variables qualitatives', false],
    ],
  ),
  qcm(
    { id: 'vocab-stat', concepts: ['vocabulaire'], prompt: 'Selon le cours, quelle différence entre « la statistique » et « une statistique » ?', solution: '*La* statistique est une science (méthode) ; *une* statistique est un ensemble de données chiffrées sur un sujet précis.', origin: 'official', source: { docId: 'cours-stat-desc', location: 'diapo 4' } },
    [
      ['La statistique est une science ; une statistique est un ensemble de données chiffrées sur un sujet', true],
      ['Ce sont deux synonymes', false],
      ['La statistique concerne les échantillons, une statistique la population', false],
    ],
  ),
])

const variables: { name: string; type: 'nominale' | 'ordinale' | 'dichotomique' | 'discrète' | 'continue' }[] = [
  { name: 'la nationalité des joueurs du Raja', type: 'nominale' },
  { name: 'la couleur préférée d’un client', type: 'nominale' },
  { name: 'la ville de naissance d’un étudiant', type: 'nominale' },
  { name: 'la mention obtenue au baccalauréat', type: 'ordinale' },
  { name: 'le niveau de satisfaction (faible, moyen, élevé)', type: 'ordinale' },
  { name: 'le niveau d’étude (primaire, secondaire, universitaire)', type: 'ordinale' },
  { name: 'le résultat d’un examen (admis / ajourné)', type: 'dichotomique' },
  { name: 'le fait d’avoir un smartphone (oui / non)', type: 'dichotomique' },
  { name: 'le nombre de buts marqués par match', type: 'discrète' },
  { name: 'le nombre d’enfants par ménage', type: 'discrète' },
  { name: 'le nombre de commandes reçues par jour', type: 'discrète' },
  { name: 'la taille (en cm) d’un étudiant', type: 'continue' },
  { name: 'le temps de livraison (en minutes) d’une commande Glovo', type: 'continue' },
  { name: 'le chiffre d’affaires mensuel d’une PME (en DH)', type: 'continue' },
  { name: 'la quantité de lait vendue (en litres)', type: 'continue' },
]

const typeLabel = {
  nominale: 'Qualitative nominale',
  ordinale: 'Qualitative ordinale',
  dichotomique: 'Qualitative dichotomique',
  discrète: 'Quantitative discrète',
  continue: 'Quantitative continue',
}
const typeTag: Record<string, string> = {
  nominale: 'confuse-nominal-ordinal',
  ordinale: 'confuse-nominal-ordinal',
  dichotomique: 'confuse-qualitatif-quantitatif',
  discrète: 'confuse-discret-continu',
  continue: 'confuse-discret-continu',
}

const varType = gen('g.var-type', ['types-variables'], 'a1-variables', (rng) => {
  const v = pick(rng, variables)
  const why = {
    nominale: 'les modalités sont des noms sans ordre naturel',
    ordinale: 'les modalités peuvent être classées (ordonnées)',
    dichotomique: 'il n’y a que deux modalités',
    discrète: 'elle prend des valeurs numériques isolées (on compte)',
    continue: 'elle peut prendre toutes les valeurs d’un intervalle (on mesure)',
  }[v.type]
  return qcm(
    { id: '', concepts: ['types-variables'], prompt: `Quel est le type de la variable : **${v.name}** ?`, solution: `${typeLabel[v.type]} : ${why}.` },
    (Object.keys(typeLabel) as (keyof typeof typeLabel)[]).map((k) => [typeLabel[k], k === v.type, k === v.type ? undefined : `Non : ${why}.`, k === v.type ? undefined : typeTag[k]]),
  )
})

const serieDistribution = gen('g.serie-distribution', ['serie-distribution'], 'a1-variables', (rng) => {
  const vals = Array.from({ length: randInt(rng, 14, 20) }, () => randInt(rng, 0, 4))
  const target = pick(rng, [0, 1, 2, 3, 4])
  const count = vals.filter((v) => v === target).length
  return numeric(
    {
      id: '',
      concepts: ['serie-distribution'],
      prompt: `Voici le nombre de buts marqués par une équipe sur ${vals.length} matchs :\n\n$$S = \\{${vals.join(',\\ ')}\\}$$\n\nEn construisant la distribution statistique, quel est l’effectif $n_i$ de la valeur $x_i = ${target}$ ?`,
      solution: `On compte le nombre de fois où ${target} apparaît dans la série : $n_i = ${count}$. Regrouper la série par valeurs donne la **distribution statistique**.`,
      difficulty: 1,
    },
    { value: count, tolerance: 0 },
  )
})

// ---------------------------------------------------------------- tableaux

function randomDiscreteTable(rng: Rng) {
  const values = [0, 1, 2, 3, 4, 5].slice(0, randInt(rng, 4, 6))
  const counts = values.map(() => randInt(rng, 1, 12))
  return { values, counts, n: counts.reduce((a, b) => a + b, 0) }
}

function tableLatex(values: (number | string)[], counts: number[], vName = 'x_i') {
  return `$$\\begin{array}{c|${'c'.repeat(values.length)}|c}${vName} & ${values.join(' & ')} & \\text{Total}\\\\\\hline n_i & ${counts.join(' & ')} & ${counts.reduce((a, b) => a + b, 0)}\\end{array}$$`
}

const freq = gen('g.freq', ['frequences'], 'a2-tableaux', (rng) => {
  const { values, counts, n } = randomDiscreteTable(rng)
  const i = randInt(rng, 0, values.length - 1)
  const f = counts[i] / n
  return numeric(
    {
      id: '',
      concepts: ['frequences'],
      prompt: `Nombre de commandes livrées par jour par un livreur (sur ${n} jours) :\n\n${tableLatex(values, counts)}\n\nCalculer la **fréquence** $f_i$ de la valeur ${values[i]} (arrondir à $10^{-3}$).`,
      solution: `$f_i = \\dfrac{n_i}{n} = \\dfrac{${counts[i]}}{${n}} \\approx ${tex(f, 3)}$, soit ${fr(f * 100, 1)} % des jours.`,
      difficulty: 1,
    },
    {
      value: f,
      tolerance: tol(3),
      traps: [{ value: counts[i], tolerance: 0, errorTag: 'freq-vs-effectif', feedback: 'Ceci est l’effectif $n_i$ ; la fréquence est $n_i / n$.' }],
    },
  )
})

const cumul = gen('g.cumul', ['cumules'], 'a2-tableaux', (rng) => {
  const { values, counts, n } = randomDiscreteTable(rng)
  const rows = D.cumulativeTable(values.map((v, i) => ({ value: v, n: counts[i] })))
  const i = randInt(rng, 1, values.length - 2)
  const kind = pick(rng, ['Nplus', 'Nminus', 'Fplus'] as const)
  const label = { Nplus: 'l’effectif cumulé croissant $N_i^+$', Nminus: 'l’effectif cumulé décroissant $N_i^-$', Fplus: 'la fréquence cumulée croissante $F_i^+$ (arrondie à $10^{-2}$)' }[kind]
  const value = rows[i][kind]
  const sol = {
    Nplus: `$N_i^+ = \\sum_{p\\le i} n_p = ${counts.slice(0, i + 1).join(' + ')} = ${rows[i].Nplus}$ : nombre de jours avec **au plus** ${values[i]} commandes.`,
    Nminus: `$N_i^- = n - N_{i-1}^+ = ${n} - ${rows[i - 1].Nplus} = ${rows[i].Nminus}$ : nombre de jours avec **au moins** ${values[i]} commandes.`,
    Fplus: `$F_i^+ = N_i^+ / n = ${rows[i].Nplus}/${n} \\approx ${tex(rows[i].Fplus, 2)}$.`,
  }[kind]
  const otherKind = kind === 'Nplus' ? 'Nminus' : kind === 'Nminus' ? 'Nplus' : 'Nplus'
  return numeric(
    { id: '', concepts: ['cumules'], prompt: `${tableLatex(values, counts)}\n\nDonner ${label} pour la valeur $x_i = ${values[i]}$.`, solution: sol, difficulty: 2 },
    {
      value,
      tolerance: kind === 'Fplus' ? tol(2) : 0,
      traps: [
        { value: rows[i][otherKind], tolerance: 0, errorTag: 'cumul-direction', feedback: 'Attention au sens : croissant = « au plus », décroissant = « au moins ».' },
        { value: counts[i], tolerance: 0, errorTag: 'freq-vs-effectif', feedback: 'C’est l’effectif simple, pas l’effectif cumulé.' },
      ],
    },
  )
})

const cumulInterpret = pool('g.cumul-interpret', ['cumules'], 'a2-tableaux', [
  qcm(
    { id: 'ci-1', concepts: ['cumules'], origin: 'official', source: { docId: 'cours-stat-desc', location: 'diapo 21' }, prompt: 'Dans l’exemple du dernier diplôme obtenu (n = 50), on lit $N^+ = 15$ pour la modalité P (Primaire). Interprétation ?', solution: '$N^+$ (croissant) se lit « au plus » : 15 personnes ont **au plus** un diplôme primaire.' },
    [
      ['15 personnes ont au plus un diplôme primaire', true],
      ['15 personnes ont au moins un diplôme primaire', false, 'C’est le sens du cumul décroissant $N^-$.', 'cumul-direction'],
      ['15 personnes ont exactement un diplôme primaire', false, 'L’effectif simple de P est 11.', 'freq-vs-effectif'],
    ],
  ),
  qcm(
    { id: 'ci-2', concepts: ['cumules'], origin: 'official', source: { docId: 'cours-stat-desc', location: 'diapo 19' }, prompt: 'Pour la variable « état civil » (C, M, V, D), peut-on calculer des effectifs cumulés ?', solution: 'Non : une variable qualitative **nominale** n’a pas d’ordre naturel, cumuler n’a pas de sens (remarque du cours).' },
    [
      ['Non, car la variable est qualitative nominale (pas d’ordre)', true],
      ['Oui, comme pour toute variable', false, 'Le cumul suppose un ordre entre les modalités.', 'nominal-cumul'],
      ['Oui, mais seulement les fréquences cumulées', false, 'Même raison : pas d’ordre.', 'nominal-cumul'],
    ],
  ),
  qcm(
    { id: 'ci-3', concepts: ['cumules'], prompt: 'Pour une distribution de notes, $F^-$ = 0,30 pour la note 14. Interprétation ?', solution: '$F^-$ (décroissant) se lit « au moins » : 30 % des étudiants ont **au moins** 14.' },
    [
      ['30 % des étudiants ont au moins 14', true],
      ['30 % des étudiants ont au plus 14', false, 'C’est le sens de $F^+$.', 'cumul-direction'],
      ['30 % des étudiants ont exactement 14', false, 'C’est la fréquence simple, pas cumulée.', 'freq-vs-effectif'],
    ],
  ),
  qcm(
    { id: 'ci-4', concepts: ['cumules'], prompt: 'Quelle relation est toujours vraie pour une même valeur $x_i$ ?', solution: '$N_i^- = n - N_{i-1}^+$ : ceux qui ont « au moins $x_i$ » sont tous sauf ceux qui ont strictement moins.' },
    [
      ['$N_i^- = n - N_{i-1}^+$', true],
      ['$N_i^- = n - N_i^+$', false, 'Il faut retirer ceux qui sont strictement en dessous : $N_{i-1}^+$.', 'cumul-direction'],
      ['$N_i^- = N_i^+$', false],
    ],
  ),
])

// ---------------------------------------------------------------- graphiques

const graphChoice = pool('g.graph-choice', ['graphiques'], 'a3-graph-qual-discret', [
  qcm(
    { id: 'gc-1', concepts: ['graphiques'], prompt: 'Quelle représentation convient à une variable **quantitative continue** regroupée en classes (temps de livraison) ?', solution: 'Pour une variable continue en classes : **histogramme** (et courbe cumulative continue).' },
    [
      ['Un histogramme', true],
      ['Un diagramme en bâtons', false, 'Les bâtons conviennent aux valeurs isolées (discret / qualitatif).', 'graph-type'],
      ['Un diagramme circulaire', false, 'Réservé surtout aux variables qualitatives.', 'graph-type'],
    ],
  ),
  qcm(
    { id: 'gc-2', concepts: ['graphiques'], prompt: 'Le nombre d’enfants par ménage (valeurs 0, 1, 2, …) se représente par :', solution: 'Variable quantitative **discrète** : diagramme en bâtons (et fonction de répartition en escalier).' },
    [
      ['Un diagramme en bâtons', true],
      ['Un histogramme', false, 'L’histogramme est pour une variable continue regroupée en classes.', 'graph-type'],
      ['Une courbe cumulative continue (segments)', false, 'Pour une variable discrète, la courbe cumulative est en escalier.', 'graph-type'],
    ],
  ),
  qcm(
    { id: 'gc-3', concepts: ['graphiques'], prompt: 'La fonction de répartition (fréquences cumulées croissantes) d’une variable **discrète** a la forme :', solution: 'Dans le cas discret, la courbe cumulative est **en escalier** (constante entre deux valeurs).', origin: 'official', source: { docId: 'cours-stat-desc', location: 'diapo 26' } },
    [
      ['D’un escalier', true],
      ['D’une ligne brisée continue', false, 'C’est le cas continu (on relie les extrémités des classes).', 'graph-type'],
      ['D’une courbe en cloche', false],
    ],
  ),
  qcm(
    { id: 'gc-4', concepts: ['graphiques'], prompt: 'Pour montrer la répartition des étudiants par filière (IIASD, GI, TM, …), le graphique le plus adapté est :', solution: 'Variable **qualitative nominale** : diagramme circulaire, en barres ou en bâtons.' },
    [
      ['Un diagramme circulaire ou en barres', true],
      ['Un histogramme', false, 'Pas de classes numériques ici.', 'graph-type'],
      ['Une boîte à moustaches', false, 'Elle résume une variable quantitative.', 'graph-type'],
    ],
  ),
])

const pieAngle = gen('g.pie-angle', ['graphiques'], 'a3-graph-qual-discret', (rng) => {
  const n = pick(rng, [20, 40, 50, 60, 80, 120])
  const ni = randInt(rng, 2, Math.floor(n / 2))
  const f = ni / n
  return numeric(
    {
      id: '',
      concepts: ['graphiques'],
      prompt: `Sur ${n} clients interrogés, ${ni} préfèrent le paiement mobile. Dans un diagramme circulaire, quel **angle** (en degrés) correspond à cette modalité ? (arrondir à 0,1°)`,
      solution: `$\\alpha_i = f_i \\times 360 = \\dfrac{${ni}}{${n}} \\times 360 = ${tex(f * 360, 1)}°$.`,
      difficulty: 1,
    },
    {
      value: f * 360,
      tolerance: 0.06,
      traps: [{ value: f * 100, tolerance: 0.06, errorTag: 'pie-angle', feedback: 'Ceci est le pourcentage ; l’angle vaut $f_i \\times 360$.' }],
    },
  )
})

const stepCdf = gen('g.step-cdf', ['fonction-repartition-emp'], 'a3-graph-qual-discret', (rng) => {
  const { values, counts, n } = randomDiscreteTable(rng)
  const rows = D.cumulativeTable(values.map((v, i) => ({ value: v, n: counts[i] })))
  const i = randInt(rng, 0, values.length - 2)
  const x = values[i] + 0.5
  return numeric(
    {
      id: '',
      concepts: ['fonction-repartition-emp'],
      prompt: `${tableLatex(values, counts)}\n\nCalculer la valeur de la fonction de répartition $F(${tex(x, 1)})$ (arrondir à $10^{-2}$).`,
      solution: `$F(x)$ est constante entre deux valeurs : pour $${values[i]} \\le x < ${values[i + 1]}$, $F(x) = F_i^+ = ${rows[i].Nplus}/${n} \\approx ${tex(rows[i].Fplus, 2)}$.`,
      difficulty: 2,
    },
    { value: rows[i].Fplus, tolerance: tol(2), traps: [{ value: rows[i + 1].Fplus, tolerance: tol(2), errorTag: 'cdf-step', feedback: `${tex(x, 1)} est strictement inférieur à ${values[i + 1]} : on ne compte pas encore cette valeur.` }] },
  )
})

const histHeight = gen('g.hist-height', ['histogramme'], 'a3-graph-continu', (rng) => {
  const a0 = pick(rng, [2, 5, 10])
  const k = pick(rng, [2, 3, 4])
  const ni = randInt(rng, 6, 30)
  const lo = randInt(rng, 1, 5) * a0
  return numeric(
    {
      id: '',
      concepts: ['histogramme'],
      prompt: `Dans un histogramme à amplitudes inégales, la plus petite amplitude commune est $a_0 = ${a0}$. La classe $[${lo} ; ${lo + k * a0}[$ a un effectif $n_i = ${ni}$. Quelle est la **hauteur corrigée** $n_i^c$ du rectangle ? (arrondir à $10^{-2}$)`,
      solution: `$a_i = ${k * a0}$, donc $n_i^c = n_i \\dfrac{a_0}{a_i} = ${ni} \\times \\dfrac{${a0}}{${k * a0}} = ${tex(ni / k, 2)}$. Sans correction, la classe large paraîtrait artificiellement importante.`,
      difficulty: 2,
      origin: 'official',
      source: { docId: 'cours-stat-desc', location: 'diapo 27' },
    },
    { value: ni / k, tolerance: tol(2), traps: [{ value: ni, tolerance: 0, errorTag: 'hist-unequal-width', feedback: 'Avec des amplitudes inégales, la hauteur doit être corrigée : $n_i a_0 / a_i$.' }] },
  )
})

const lait = [
  { a: 10, b: 13, n: 5 }, { a: 13, b: 16, n: 2 }, { a: 16, b: 19, n: 7 }, { a: 19, b: 22, n: 3 }, { a: 22, b: 25, n: 3 },
]

const histRead = gen('g.hist-read', ['histogramme'], 'a3-graph-continu', (rng) => {
  const classes = lait.map((c) => ({ ...c, n: Math.max(1, c.n + randInt(rng, -1, 2)) }))
  const max = classes.reduce((m, c) => (c.n > m.n ? c : m), classes[0])
  max.n += 2 // classe modale unique
  return choice(
    'graph',
    {
      id: '',
      concepts: ['histogramme'],
      prompt: 'Voici l’histogramme des quantités de lait vendues (en litres) par jour. Quelle est la **classe modale** ?',
      viz: { id: 'histogram', props: { classes } },
      solution: `La classe modale est celle du rectangle le plus haut (amplitudes égales) : $[${max.a} ; ${max.b}[$ avec ${max.n} jours.`,
      difficulty: 1,
    },
    classes.map((c) => [`$[${c.a} ; ${c.b}[$`, c === max, c === max ? undefined : 'Cherchez le rectangle le plus haut.', 'mode-confusion']),
  )
})

// ---------------------------------------------------------------- position

const modeDiscrete = gen('g.mode-discrete', ['mode'], 'a4-mode', (rng) => {
  const { values, counts } = randomDiscreteTable(rng)
  let maxI = 0
  counts.forEach((c, i) => {
    if (c > counts[maxI]) maxI = i
  })
  counts[maxI] += 2
  return numeric(
    { id: '', concepts: ['mode'], prompt: `Nombre de buts par match :\n\n${tableLatex(values, counts)}\n\nQuel est le **mode** ?`, solution: `Le mode est la valeur de plus grand effectif : $M_o = ${values[maxI]}$ (effectif ${counts[maxI]}).`, difficulty: 1 },
    { value: values[maxI], tolerance: 0, traps: [{ value: counts[maxI], tolerance: 0, errorTag: 'mode-confusion', feedback: 'Vous avez donné l’effectif maximal ; le mode est la VALEUR correspondante.' }] },
  )
})

const modeGrouped = gen('g.mode-grouped', ['mode'], 'a4-mode', (rng) => {
  const width = pick(rng, [2, 4, 5])
  const start = randInt(rng, 0, 5) * width
  const ns = [randInt(rng, 2, 6), randInt(rng, 4, 8), randInt(rng, 10, 15), randInt(rng, 3, 8), randInt(rng, 1, 5)]
  const classes = ns.map((n, i) => ({ a: start + i * width, b: start + (i + 1) * width, n }))
  const m = D.groupedMode(classes)
  return numeric(
    {
      id: '',
      concepts: ['mode'],
      prompt: `Temps d’attente (min) au guichet :\n\n$$\\begin{array}{c|${'c'.repeat(5)}}\\text{Classe} & ${classes.map((c) => `[${c.a};${c.b}[`).join(' & ')}\\\\\\hline n_i & ${ns.join(' & ')}\\end{array}$$\n\nCalculer le **mode** par la formule du cours (arrondir à $10^{-2}$).`,
      solution: `Classe modale $[${m.cls.a};${m.cls.b}[$, $n_i = ${m.ni}$, $n_{i-1} = ${m.niPrev}$, $n_{i+1} = ${m.niNext}$, $a_i = ${m.ai}$ :\n$$M_o = ${m.cls.a} + ${m.ai}\\times\\frac{${m.ni}-${m.niPrev}}{(${m.ni}-${m.niPrev})+(${m.ni}-${m.niNext})} = ${tex(m.value, 2)}$$`,
      difficulty: 2,
      origin: 'supplementary',
    },
    { value: m.value, tolerance: tol(2), traps: [{ value: (m.cls.a + m.cls.b) / 2, tolerance: 0.001, errorTag: 'mode-center', feedback: 'Le centre de la classe modale n’est qu’une approximation grossière : utilisez la formule du cours.' }] },
  )
})

const meanSimple = gen('g.mean-simple', ['moyenne'], 'a4-moyenne', (rng) => {
  const xs = Array.from({ length: randInt(rng, 5, 8) }, () => randInt(rng, 6, 19))
  const m = D.mean(xs)
  return numeric(
    { id: '', concepts: ['moyenne'], prompt: `Notes de statistique d’un groupe : $${xs.join(' ;\\ ')}$.\n\nCalculer la **moyenne** $\\bar x$ (arrondir à $10^{-2}$).`, solution: `$\\bar x = \\dfrac{1}{n}\\sum x_i = \\dfrac{${xs.join('+')}}{${xs.length}} = \\dfrac{${xs.reduce((a, b) => a + b, 0)}}{${xs.length}} \\approx ${tex(m, 2)}$.`, difficulty: 1 },
    { value: m, tolerance: tol(2) },
  )
})

const meanWeighted = gen('g.mean-weighted', ['moyenne'], 'a4-moyenne', (rng) => {
  const { values, counts, n } = randomDiscreteTable(rng)
  const m = D.weightedMean(values, counts)
  const unweighted = D.mean(values)
  return numeric(
    {
      id: '',
      concepts: ['moyenne'],
      prompt: `Nombre d’enfants par ménage :\n\n${tableLatex(values, counts)}\n\nCalculer la **moyenne pondérée** (arrondir à $10^{-2}$).`,
      solution: `$\\bar x = \\dfrac1n\\sum n_i x_i = \\dfrac{${values.map((v, i) => `${counts[i]}\\times${v}`).join('+')}}{${n}} \\approx ${tex(m, 2)}$.`,
      difficulty: 2,
    },
    { value: m, tolerance: tol(2), traps: [{ value: unweighted, tolerance: tol(2), errorTag: 'mean-unweighted', feedback: 'Vous avez fait la moyenne des valeurs sans tenir compte des effectifs : il faut pondérer par $n_i$.' }] },
  )
})

const meanGrouped = gen('g.mean-grouped', ['moyenne'], 'a4-moyenne', (rng) => {
  const width = pick(rng, [2, 4, 5, 10])
  const start = randInt(rng, 0, 4) * width
  const ns = Array.from({ length: 4 }, () => randInt(rng, 2, 12))
  const classes = ns.map((n, i) => ({ a: start + i * width, b: start + (i + 1) * width, n }))
  const m = D.groupedMean(classes)
  return numeric(
    {
      id: '',
      concepts: ['moyenne'],
      prompt: `Dépenses hebdomadaires (en dizaines de DH) :\n\n$$\\begin{array}{c|cccc}\\text{Classe} & ${classes.map((c) => `[${c.a};${c.b}[`).join(' & ')}\\\\\\hline n_i & ${ns.join(' & ')}\\end{array}$$\n\nCalculer la **moyenne** à l’aide des centres de classes (arrondir à $10^{-2}$).`,
      solution: `Centres $c_i$ : ${classes.map((c) => fr(D.classCenter(c), 2)).join(' ; ')}. $\\bar x = \\dfrac1n \\sum n_i c_i \\approx ${tex(m, 2)}$.`,
      difficulty: 2,
    },
    { value: m, tolerance: tol(2), traps: [{ value: classes.reduce((s, c) => s + c.n * c.a, 0) / ns.reduce((a, b) => a + b, 0), tolerance: tol(2), errorTag: 'class-center', feedback: 'Vous avez utilisé la borne inférieure : il faut le centre $c_i = (a+b)/2$.' }] },
  )
})

const median = gen('g.median', ['mediane'], 'a4-mediane-quartiles', (rng) => {
  const n = randInt(rng, 7, 12)
  const xs = Array.from({ length: n }, () => randInt(rng, 2, 20))
  const me = D.median(xs)
  return numeric(
    {
      id: '',
      concepts: ['mediane'],
      prompt: `Salaires journaliers (×10 DH) de ${n} ouvriers : $${xs.join(' ;\\ ')}$.\n\nCalculer la **médiane**.`,
      solution: `On classe d’abord : $${D.sorted(xs).join(' ;\\ ')}$. ${n % 2 === 0 ? `$n = ${n} = 2\\times${n / 2}$ est pair : $M_e = \\dfrac{x_{(${n / 2})}+x_{(${n / 2 + 1})}}{2}$` : `$n = ${n}$ est impair : $M_e = x_{(${(n + 1) / 2})}$`} $= ${tex(me, 2)}$.`,
      difficulty: 2,
    },
    { value: me, tolerance: 0.01, traps: [{ value: n % 2 ? xs[(n - 1) / 2] : (xs[n / 2 - 1] + xs[n / 2]) / 2, tolerance: 0.01, errorTag: 'median-unsorted', feedback: 'Il faut d’abord classer la série par ordre croissant !' }] },
  )
})

const quartiles = gen('g.quartiles', ['quartiles'], 'a4-mediane-quartiles', (rng) => {
  const n = pick(rng, [8, 9, 10, 11, 12, 13])
  const xs = Array.from({ length: n }, () => randInt(rng, 0, 9))
  const q = D.quartilesCourse(xs)
  const which = pick(rng, ['Q1', 'Q3'] as const)
  return numeric(
    {
      id: '',
      concepts: ['quartiles'],
      prompt: `Nombre de passes décisives par match d’un milieu de terrain :\n\n$$${D.sorted(xs).join(',\\ ')}$$ (série déjà classée, $n = ${n}$).\n\nCalculer le quartile $${which.replace('Q', 'Q_')}$ avec la règle du cours ($n = 4p + r$).`,
      solution: `$n = ${n} = 4\\times${q.p} + ${q.r}$. ${which === 'Q1' ? (q.r <= 1 ? `$Q_1 = \\frac{x_{(${q.p})}+x_{(${q.p + 1})}}{2}$` : `$Q_1 = x_{(${q.p + 1})}$`) : q.r === 0 ? `$Q_3 = \\frac{x_{(${3 * q.p})}+x_{(${3 * q.p + 1})}}{2}$` : q.r === 1 ? `$Q_3 = \\frac{x_{(${3 * q.p + 1})}+x_{(${3 * q.p + 2})}}{2}$` : q.r === 2 ? `$Q_3 = x_{(${3 * q.p + 2})}$` : `$Q_3 = x_{(${3 * q.p + 3})}$`} $= ${tex(q[which], 2)}$.`,
      difficulty: 2,
      origin: 'supplementary',
    },
    { value: q[which], tolerance: 0.01 },
  )
})

const groupedMedian = gen('g.grouped-median', ['mediane', 'quartiles'], 'a4-mediane-quartiles', (rng) => {
  const width = pick(rng, [2, 3, 5])
  const start = randInt(rng, 2, 6) * width
  const ns = Array.from({ length: 5 }, () => randInt(rng, 2, 10))
  const classes = ns.map((n, i) => ({ a: start + i * width, b: start + (i + 1) * width, n }))
  const p = pick(rng, [0.25, 0.5, 0.75])
  const q = D.groupedQuantile(classes, p)
  const name = p === 0.5 ? 'la médiane $M_e$' : p === 0.25 ? 'le premier quartile $Q_1$' : 'le troisième quartile $Q_3$'
  return numeric(
    {
      id: '',
      concepts: ['mediane', 'quartiles'],
      prompt: `Poids (kg) de colis expédiés :\n\n$$\\begin{array}{c|ccccc}\\text{Classe} & ${classes.map((c) => `[${c.a};${c.b}[`).join(' & ')}\\\\\\hline n_i & ${ns.join(' & ')}\\end{array}$$\n\nCalculer ${name} par interpolation linéaire (arrondir à $10^{-2}$).`,
      solution: `Fréquences cumulées croissantes : ${D.groupedCumulative(classes).map((r) => fr(r.Fplus, 3)).join(' ; ')}. ${fr(p, 2)} tombe dans $[${q.cls.a};${q.cls.b}[$ :\n$$${tex(q.cls.a, 2)} + ${q.ai}\\times\\frac{${tex(p, 2)} - ${tex(q.Fxi, 3)}}{${tex(q.Fxi1, 3)} - ${tex(q.Fxi, 3)}} \\approx ${tex(q.value, 2)}$$`,
      difficulty: 3,
    },
    { value: q.value, tolerance: tol(2) },
  )
})

// ---------------------------------------------------------------- dispersion

const rangeIqr = gen('g.range-iqr', ['etendue-iiq'], 'a4-dispersion', (rng) => {
  const n = 12
  const xs = Array.from({ length: n }, () => randInt(rng, 1, 30))
  const q = D.quartilesCourse(xs)
  const askRange = rng() < 0.5
  return numeric(
    {
      id: '',
      concepts: ['etendue-iiq'],
      prompt: `Chiffre d’affaires journalier (milliers de DH) d’une boutique sur 12 jours (série classée) :\n$$${D.sorted(xs).join(',\\ ')}$$\nCalculer ${askRange ? 'l’**étendue** $E$' : 'l’**intervalle interquartile** $IIQ = Q_3 - Q_1$ (règle du cours)'}.`,
      solution: askRange ? `$E = x_{max} - x_{min} = ${Math.max(...xs)} - ${Math.min(...xs)} = ${D.range(xs)}$.` : `$n = 12 = 4\\times 3$ : $Q_1 = \\frac{x_{(3)}+x_{(4)}}2 = ${tex(q.Q1, 2)}$, $Q_3 = \\frac{x_{(9)}+x_{(10)}}2 = ${tex(q.Q3, 2)}$, donc $IIQ = ${tex(q.Q3 - q.Q1, 2)}$.`,
      difficulty: 2,
    },
    { value: askRange ? D.range(xs) : q.Q3 - q.Q1, tolerance: 0.01 },
  )
})

const variance = gen('g.variance', ['variance'], 'a4-dispersion', (rng) => {
  const xs = Array.from({ length: randInt(rng, 4, 6) }, () => randInt(rng, 2, 14))
  const v = D.variancePop(xs)
  const m = D.mean(xs)
  return numeric(
    {
      id: '',
      concepts: ['variance'],
      prompt: `Nombre de buts marqués par un attaquant sur ${xs.length} saisons : $${xs.join(' ;\\ ')}$.\n\nCalculer la **variance** $V(x) = \\frac1n\\sum (x_i-\\bar x)^2$ (définition du cours, arrondir à $10^{-2}$).`,
      solution: `$\\bar x = ${tex(m, 3)}$. Écarts au carré : ${xs.map((x) => tex((x - m) ** 2, 3)).join(' ; ')}. $V(x) = \\dfrac{${tex(xs.reduce((s, x) => s + (x - m) ** 2, 0), 3)}}{${xs.length}} \\approx ${tex(v, 2)}$.`,
      difficulty: 2,
    },
    {
      value: v,
      tolerance: tol(2),
      traps: [
        { value: Math.sqrt(v), tolerance: tol(2), errorTag: 'variance-std-confusion', feedback: 'Vous avez donné l’écart-type (racine de la variance). La variance s’exprime en unité au carré.' },
        { value: D.varianceCorrected(xs), tolerance: tol(2), errorTag: 'variance-n-vs-n1', feedback: 'Vous avez divisé par $n-1$ (variance corrigée). La variance descriptive du cours divise par $n$.' },
      ],
    },
  )
})

const stdVsVar = gen('g.std-vs-var', ['ecart-type', 'variance'], 'a4-dispersion', (rng) => {
  const v = pick(rng, [4, 9, 16, 25, 2.25, 6.25, 0.81])
  const unit = pick(rng, ['DH', 'kg', 'points', 'minutes'])
  return qcm(
    {
      id: '',
      concepts: ['ecart-type', 'variance'],
      prompt: `La variance d’une série vaut $V(x) = ${tex(v, 2)}$ (${unit}²). Quel est l’**écart-type** et son unité ?`,
      solution: `$\\sigma_x = \\sqrt{V(x)} = \\sqrt{${tex(v, 2)}} = ${tex(Math.sqrt(v), 2)}$ ${unit}. L’écart-type revient dans l’unité des données, la variance est en unité au carré.`,
    },
    [
      [`${fr(Math.sqrt(v), 2)} ${unit}`, true],
      [`${fr(v, 2)} ${unit}`, false, 'C’est la variance, pas l’écart-type.', 'variance-std-confusion'],
      [`${fr(v * v, 2)} ${unit}²`, false, 'On prend la racine carrée, pas le carré.', 'variance-std-confusion'],
      [`${fr(Math.sqrt(v), 2)} ${unit}²`, false, 'La valeur est bonne mais l’unité de l’écart-type est celle des données.', 'variance-std-confusion'],
    ],
  )
})

const cv = gen('g.cv', ['cv'], 'a4-dispersion', (rng) => {
  const mA = randInt(rng, 40, 80) * 100
  const sA = randInt(rng, 5, 20) * 100
  const mB = randInt(rng, 20, 60)
  const sB = randInt(rng, 2, 15)
  const cvA = (sA / mA) * 100
  const cvB = (sB / mB) * 100
  return qcm(
    {
      id: '',
      concepts: ['cv'],
      prompt: `Salaires mensuels d’une entreprise : $\\bar x = ${mA}$ DH, $\\sigma = ${sA}$ DH. Âges des salariés : $\\bar y = ${mB}$ ans, $\\sigma = ${sB}$ ans. Quelle série est **relativement** la plus dispersée ?`,
      solution: `On compare des unités différentes : on utilise le coefficient de variation. $CV_{salaire} = ${tex(cvA, 1)}\\%$, $CV_{âge} = ${tex(cvB, 1)}\\%$.`,
      difficulty: 2,
    },
    [
      [`Les salaires (CV ≈ ${fr(cvA, 1)} %)`, cvA > cvB, cvA > cvB ? undefined : 'Comparez les CV, pas les écarts-types bruts.', 'cv-units'],
      [`Les âges (CV ≈ ${fr(cvB, 1)} %)`, cvB >= cvA, cvB >= cvA ? undefined : 'Comparez les CV, pas les écarts-types bruts.', 'cv-units'],
      ['On ne peut pas comparer des unités différentes', false, 'C’est justement le rôle du CV (sans unité).', 'cv-units'],
    ],
  )
})

const mad = gen('g.mad', ['ecart-absolu'], 'a4-dispersion', (rng) => {
  const xs = Array.from({ length: 5 }, () => randInt(rng, 1, 15))
  const m = D.mean(xs)
  return numeric(
    { id: '', concepts: ['ecart-absolu'], prompt: `Série : $${xs.join(' ;\\ ')}$. Calculer l’**écart absolu moyen** $e_{moy} = \\frac1n\\sum|x_i-\\bar x|$ (arrondir à $10^{-2}$).`, solution: `$\\bar x = ${tex(m, 2)}$ ; $e_{moy} = \\frac15(${xs.map((x) => tex(Math.abs(x - m), 2)).join('+')}) \\approx ${tex(D.meanAbsoluteDeviation(xs), 2)}$.`, difficulty: 2 },
    { value: D.meanAbsoluteDeviation(xs), tolerance: tol(2) },
  )
})

// ---------------------------------------------------------------- A5

const compareDispersion = gen('g.compare-dispersion', ['dispersion-sens'], 'a5-dispersion-sens', (rng) => {
  const base = randInt(rng, 10, 14)
  const A = [base - 1, base, base, base + 1, base].map((x) => x + randInt(rng, 0, 1))
  const mA = D.mean(A)
  const B = [mA - 6, mA - 3, mA, mA + 3, mA + 6].map((x) => Math.round(x * 10) / 10)
  return choice(
    'interpret',
    {
      id: '',
      concepts: ['dispersion-sens'],
      prompt: `Deux classes ont eu les notes suivantes :\n- Classe A : $${A.join(' ;\\ ')}$\n- Classe B : $${B.map((x) => tex(x, 1)).join(' ;\\ ')}$\n\nLes moyennes sont égales (≈ ${fr(mA, 2)}). Que peut-on conclure ?`,
      solution: `Même moyenne, mais $\\sigma_A \\approx ${tex(D.stdPop(A), 2)}$ contre $\\sigma_B \\approx ${tex(D.stdPop(B), 2)}$ : la classe B est beaucoup plus hétérogène. La moyenne seule ne décrit pas une distribution.`,
      difficulty: 1,
    },
    [
      ['Les classes ont le même niveau moyen, mais B est beaucoup plus dispersée', true],
      ['Les deux classes sont identiques puisque les moyennes sont égales', false, 'La moyenne ne dit rien de la dispersion.', 'mean-sufficient'],
      ['A est meilleure car ses notes sont plus élevées', false, 'Les moyennes sont égales.', 'mean-sufficient'],
    ],
  )
})

const stdInterpret = pool('g.std-interpret', ['dispersion-sens', 'ecart-type'], 'a5-dispersion-sens', [
  qcm(
    { id: 'si-1', concepts: ['dispersion-sens'], prompt: 'Deux machines remplissent des bouteilles de 1 L. Machine 1 : σ = 2 mL. Machine 2 : σ = 15 mL. Laquelle est la plus fiable ?', solution: 'Plus σ est faible, plus les valeurs sont concentrées autour de la moyenne : la machine 1 est plus régulière.' },
    [['La machine 1', true], ['La machine 2', false, 'Un grand écart-type signifie de grandes variations.', 'std-meaning'], ['On ne peut rien dire sans les moyennes', false, 'Si les moyennes sont proches, l’écart-type suffit à comparer la régularité.']],
  ),
  qcm(
    { id: 'si-2', concepts: ['dispersion-sens'], prompt: 'On ajoute 2 points à toutes les notes d’un examen. L’écart-type :', solution: 'Ajouter une constante décale toutes les valeurs sans changer les écarts à la moyenne : σ ne change pas.' },
    [['Reste le même', true], ['Augmente de 2', false, 'Les écarts $x_i - \\bar x$ sont inchangés.', 'std-meaning'], ['Est multiplié par 2', false, 'Ce serait le cas si on multipliait les notes par 2.', 'std-meaning']],
  ),
  qcm(
    { id: 'si-3', concepts: ['dispersion-sens'], prompt: 'On convertit des prix de DH en centimes (×100). La variance est :', solution: '$V(ax) = a^2 V(x)$ : la variance est multipliée par $100^2 = 10\\,000$ (l’écart-type par 100).' },
    [['Multipliée par 10 000', true], ['Multipliée par 100', false, 'C’est l’écart-type qui est multiplié par 100.', 'variance-std-confusion'], ['Inchangée', false]],
  ),
  qcm(
    { id: 'si-4', concepts: ['dispersion-sens'], prompt: 'Une série contient une valeur aberrante très élevée. Quel indicateur de dispersion y est le **moins** sensible ?', solution: 'L’IIQ ne dépend que de $Q_1$ et $Q_3$ : il élimine les valeurs extrêmes (cours, diapo 60).' },
    [['L’intervalle interquartile', true], ['L’étendue', false, 'L’étendue dépend directement du maximum.', 'outlier-sensitivity'], ['La variance', false, 'Les écarts sont élevés au carré : très sensible.', 'outlier-sensitivity']],
  ),
])

const vocabComplete = gen('g.var-formula', ['variance'], 'a4-dispersion', () =>
  complete(
    { id: '', concepts: ['variance'], prompt: 'Complétez la formule de la variance d’une distribution statistique (variance pondérée du cours).', solution: '$V(x) = \\frac1n \\sum_{i=1}^k n_i (x_i - \\bar x)^2$ : on pondère chaque écart au carré par l’effectif.' },
    'V(x) = \\frac{1}{\\boxed{?a}}\\sum_{i=1}^{k} \\boxed{?b}\\,(x_i - \\boxed{?c})^{\\boxed{?d}}',
    [
      { id: 'a', options: ['n', 'n-1', 'k'], answer: 'n' },
      { id: 'b', options: ['n_i', 'f_i', 'x_i'], answer: 'n_i' },
      { id: 'c', options: ['\\bar x', 'M_e', 'x_{max}'], answer: '\\bar x' },
      { id: 'd', options: ['2', '1', '1/2'], answer: '2' },
    ],
  ),
)

export const descriptiveGenerators: Generator[] = [
  vocab, varType, serieDistribution, freq, cumul, cumulInterpret, graphChoice, pieAngle, stepCdf, histHeight, histRead,
  modeDiscrete, modeGrouped, meanSimple, meanWeighted, meanGrouped, median, quartiles, groupedMedian,
  rangeIqr, variance, stdVsVar, cv, mad, compareDispersion, stdInterpret, vocabComplete,
]
