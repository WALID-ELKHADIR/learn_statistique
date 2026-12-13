/** Erreurs typiques détectées et leur remédiation (écran « Mes faiblesses statistiques »). */
import type { ErrorTagInfo } from './types'

const e = (id: string, label: string, concept: string, lessonId: string, explanation: string, generators: string[], comparison?: ErrorTagInfo['comparison']): ErrorTagInfo => ({ id, label, concept, lessonId, explanation, generators, comparison })

export const errorTags: ErrorTagInfo[] = [
  e('variance-std-confusion', 'Confusion variance / écart-type', 'ecart-type', 'a4-dispersion',
    'L’écart-type est la **racine carrée** de la variance. La variance s’exprime en unité au carré (DH², kg²), l’écart-type dans l’unité des données. Réflexe : si on te demande σ et que tu as V, prends $\\sqrt{V}$ ; si on te donne $\\mathcal N(\\mu ; 4)$, le 4 est σ², donc σ = 2.',
    ['g.std-vs-var', 'g.variance', 'g.se-mean'],
    { headers: ['', 'Variance', 'Écart-type'], rows: [['Symbole', '$V(x)$, $\\sigma^2$', '$\\sigma_x$'], ['Formule', '$\\frac1n\\sum(x_i-\\bar x)^2$', '$\\sqrt{V(x)}$'], ['Unité', 'unité²', 'unité des données'], ['Usage', 'calculs (additivité)', 'interprétation, IC, z']] }),
  e('variance-n-vs-n1', 'Diviser par n ou par n − 1', 'variance', 'a4-dispersion',
    'En **statistique descriptive** (cours), la variance d’une série divise par **n**. Pour **estimer** σ² à partir d’un échantillon, on utilise la variance corrigée qui divise par **n − 1** (sans biais). ⚠ Les notations varient selon les documents : TD N°2 → $S^{*2}$ corrigée ; cours d’estimation ponctuelle → $S^2$ corrigée ; cours d’IC → $\\hat S^2$ corrigée.',
    ['g.variance', 'g.bias-calc', 'g.estimator-pool'],
    { headers: ['', 'Variance « empirique »', 'Variance corrigée'], rows: [['Dénominateur', 'n', 'n − 1'], ['Biais', '$E = \\frac{n-1}n\\sigma^2$ (biaisée)', '$E = \\sigma^2$ (sans biais)'], ['Notation TD N°2', '$s_n^2$', '$s_n^{*2}$'], ['Quand ?', 'décrire une série', 'estimer σ², IC, tests']] }),
  e('z-vs-t', 'Confusion z / t de Student', 'choix-methode', 'c3-moyenne-sigma-inconnu',
    'Question clé : **σ est-il connu ?** Si oui → loi normale (z). S’il est inconnu et estimé par $S^*$ → Student à n − 1 ddl (indispensable si n < 30 ; pour n ≥ 30, t ≈ z).',
    ['g.ci-method-choice', 'g.ci-mean-t', 'g.sampling-law-choice'],
    { headers: ['Situation', 'Loi', 'Erreur-type'], rows: [['σ connu', '$\\mathcal N(0,1)$', '$\\sigma/\\sqrt n$'], ['σ inconnu, population normale', '$t(n-1)$', '$S^*/\\sqrt n$'], ['σ inconnu, n ≥ 30', '≈ $\\mathcal N(0,1)$', '$S^*/\\sqrt n$']] }),
  e('ddl', 'Degrés de liberté', 'ddl', 'c1-variance-student',
    'Chaque paramètre estimé « consomme » un degré de liberté. Une moyenne estimée : ν = n − 1. Deux moyennes (variance groupée) : n₁ + n₂ − 2. Fisher : (n₁ − 1, n₂ − 1) dans cet ordre.',
    ['g.sampling-law-choice', 'g.ci-pooled', 'g.table-read']),
  e('se-sqrt', 'Erreur-type : σ/√n', 'erreur-type', 'c1-moyenne-tcl',
    'La variance de $\\bar X$ est $\\sigma^2/n$, donc son écart-type est $\\sigma/\\sqrt n$ (racine de n !). Quadrupler n divise l’erreur-type par 2 seulement.',
    ['g.se-mean', 'g.clt-pool', 'g.ci-mean-z']),
  e('clt-se', 'Standardiser une moyenne avec σ au lieu de σ/√n', 'tcl', 'c1-moyenne-tcl',
    'Pour un individu : $z = (x-\\mu)/\\sigma$. Pour une **moyenne d’échantillon** : $z = (\\bar x - \\mu)/(\\sigma/\\sqrt n)$. La moyenne fluctue beaucoup moins qu’un individu.',
    ['g.clt-prob', 'g.ztest']),
  e('clt-population', 'Mauvaise lecture du TCL', 'tcl', 'c1-moyenne-tcl',
    'Le TCL ne dit pas que la population devient normale. Il dit que la **loi de la moyenne** $\\bar X$ devient approximativement normale quand n augmente.', ['g.clt-pool']),
  e('clt-conditions', 'Conditions du TCL / de normalité', 'tcl', 'c1-moyenne-tcl',
    'Population normale → $\\bar X$ normale pour tout n. Population quelconque → il faut n grand (n ≥ 30 en pratique).', ['g.clt-pool', 'g.ci-method-choice']),
  e('ci-probability', 'Interprétation probabiliste d’un IC', 'principe-ic', 'c3-principe',
    'µ est **fixe**, l’intervalle est aléatoire avant le tirage. Une fois calculé, [a ; b] contient µ ou non. « 95 % » = proportion d’intervalles qui contiennent µ si l’on répète l’échantillonnage.', ['g.ci-meaning']),
  e('ci-individuals', 'IC de la moyenne ≠ intervalle des individus', 'principe-ic', 'c3-principe',
    'Un IC de µ encadre la moyenne de la population, pas les valeurs individuelles (beaucoup plus dispersées).', ['g.ci-meaning']),
  e('ci-alpha-split', 'Répartition du risque α', 'principe-ic', 'c3-principe',
    'Bilatéral symétrique : α/2 de chaque côté → $z_{1-\\alpha/2}$ (1,96 à 95 %). Unilatéral : tout α d’un côté → $z_{1-\\alpha}$ (1,645 à 95 %).', ['g.critical-z', 'g.ci-meaning']),
  e('chi2-inversion', 'Inversion des quantiles du χ²', 'ic-variance', 'c3-variance',
    'Dans $\\left[\\frac{(n-1)S^{*2}}{\\chi^2_{1-\\alpha/2}} ; \\frac{(n-1)S^{*2}}{\\chi^2_{\\alpha/2}}\\right]$, diviser par le **grand** quantile donne la **petite** borne.', ['g.ci-variance']),
  e('chi2-tails', 'Le χ² n’est pas symétrique', 'lois-derivees', 'b6-chi2-student-fisher', 'Contrairement à z et t, $\\chi^2_{\\alpha}\\ne-\\chi^2_{1-\\alpha}$ : il faut lire les deux quantiles dans la table.', ['g.table-read', 'g.ci-variance']),
  e('fisher-order', 'Ordre des ddl de Fisher', 'ic-deux-populations', 'c3-deux-populations', '$F(n_1-1, n_2-1)$ : ddl du numérateur en premier. Rappel $F_\\alpha(n_1,n_2) = 1/F_{1-\\alpha}(n_2,n_1)$.', ['g.ci-ratio', 'g.derived-laws']),
  e('freq-vs-effectif', 'Effectif / fréquence / cumul', 'frequences', 'a2-tableaux', 'Effectif $n_i$ = un nombre d’individus ; fréquence $f_i = n_i/n$ = une proportion ; cumul = somme des précédents.', ['g.freq', 'g.cumul']),
  e('cumul-direction', 'Sens des cumuls', 'cumules', 'a2-tableaux', 'Croissant ($N^+$, $F^+$) = « au plus » / « moins de ». Décroissant ($N^-$, $F^-$) = « au moins » / « plus de ».', ['g.cumul', 'g.cumul-interpret'],
    { headers: ['', 'Croissant', 'Décroissant'], rows: [['Notation', '$N_i^+$, $F_i^+$', '$N_i^-$, $F_i^-$'], ['Lecture', 'au plus $x_i$', 'au moins $x_i$'], ['Calcul', '$n_1+…+n_i$', '$n - N_{i-1}^+$']] }),
  e('nominal-cumul', 'Cumuler une variable nominale', 'cumules', 'a2-tableaux', 'Sans ordre entre modalités, un cumul n’a pas de sens (remarque du cours, diapo 19).', ['g.cumul-interpret']),
  e('mean-unweighted', 'Oublier de pondérer', 'moyenne', 'a4-moyenne', 'Pour une distribution, chaque valeur compte $n_i$ fois : $\\bar x = \\frac1n\\sum n_i x_i$.', ['g.mean-weighted', 'g.expectation']),
  e('class-center', 'Centre de classe', 'moyenne', 'a4-moyenne', 'Pour des classes, on remplace chaque classe par son centre $c_i = \\frac{a+b}2$.', ['g.mean-grouped']),
  e('median-unsorted', 'Médiane sans classer', 'mediane', 'a4-mediane-quartiles', 'La médiane se lit sur la série **classée** par ordre croissant.', ['g.median']),
  e('cv-units', 'Comparer des dispersions d’unités différentes', 'cv', 'a4-dispersion', 'On compare des CV (en %, sans unité), pas des écarts-types bruts.', ['g.cv']),
  e('hist-unequal-width', 'Histogramme à amplitudes inégales', 'histogramme', 'a3-graph-continu', 'Hauteur corrigée $n_i a_0/a_i$ : c’est l’aire du rectangle qui représente l’effectif.', ['g.hist-height']),
  e('conditional-vs-joint', 'Conditionnelle vs intersection', 'conditionnelle', 'b2-conditionnelle', '$P(A\\cap B)$ divise par l’effectif total ; $P(A\\mid B)$ divise par l’effectif de B.', ['g.conditional']),
  e('conditional-reversed', 'Conditionnement inversé', 'conditionnelle', 'b2-conditionnelle', '$P(A\\mid B) \\ne P(B\\mid A)$ en général : identifier ce qui est « sachant ».', ['g.conditional']),
  e('union-double-count', 'Union : intersection comptée deux fois', 'evenements', 'b1-evenements', '$P(A\\cup B) = P(A)+P(B)-P(A\\cap B)$.', ['g.complement-union', 'g.events']),
  e('incompatible-independent', 'Incompatible ≠ indépendant', 'conditionnelle', 'b2-conditionnelle', 'Incompatibles : $P(A\\cap B) = 0$. Indépendants : $P(A\\cap B) = P(A)P(B)$. Avec des probabilités non nulles, des événements incompatibles sont dépendants.', ['g.independence']),
  e('law-confusion', 'Reconnaître la loi', 'reconnaitre-loi', 'b4-hyper-geo-pascal', 'Avec remise / n fixé → binomiale ; sans remise → hypergéométrique ; attente du 1er succès → géométrique ; nombre d’événements dans un intervalle → Poisson.', ['g.law-recognition', 'g.hypergeom']),
  e('binomial-coef', 'Oublier $C_n^k$', 'binomiale', 'b4-bernoulli-binomiale', 'Il y a $C_n^k$ façons de placer les k succès parmi n essais.', ['g.binomial-prob']),
  e('cdf-vs-pmf', 'P(X = k) vs P(X ≤ k)', 'va-discrete', 'b3-va-discrete', '« Au plus k » = $F(k) = \\sum_{j\\le k}P(X=j)$.', ['g.cdf-discrete', 'g.poisson-prob']),
  e('variance-linearity', 'V(aX + b)', 'esperance-variance', 'b3-esperance-variance', '$V(aX+b) = a^2V(X)$ : la constante disparaît, le coefficient passe au carré.', ['g.linearity']),
  e('konig', 'Formule de König', 'esperance-variance', 'b3-esperance-variance', '$V(X) = E(X^2) - [E(X)]^2$.', ['g.variance-va']),
  e('standardize-variance', 'Diviser par σ², pas σ', 'normale', 'b5-normale', '$Z = (X-\\mu)/\\sigma$ : écart-type, pas variance. Dans $\\mathcal N(\\mu ; \\sigma^2)$, le 2ᵉ paramètre est une variance.', ['g.normal-standardize']),
  e('complement', 'Sens de l’inégalité', 'normale', 'b5-normale', '$P(X > a) = 1 - P(X\\le a)$.', ['g.normal-prob', 'g.exponential']),
  e('mle-confusion', 'Formules d’EMV', 'emv', 'c2-emv', 'Bernoulli, Poisson : $\\bar X$ ; binomiale $\\mathcal B(m,p)$ : $\\bar X/m$ ; exponentielle : $1/\\bar X$ ; géométrique (échecs) : $1/(1+\\bar X)$ ; uniforme $[0,\\theta]$ : $X_{(n)}$.', ['g.mle', 'g.mle-numeric']),
  e('eqm', 'Erreur quadratique', 'qualites-estimateur', 'c2-qualites', '$EQ = V + b^2$.', ['g.eq-efficiency']),
  e('fisher-additivity', 'Additivité de l’information', 'fisher-cramer-rao', 'c2-fisher-cr', '$I_n(\\theta) = n\\,I(\\theta)$ pour un échantillon i.i.d.', ['g.fisher-info']),
  e('sample-size-round', 'Arrondi de la taille d’échantillon', 'taille-echantillon', 'c3-taille', 'Toujours arrondir à l’entier supérieur (TD N°2 : 245,86 → 246).', ['g.sample-size']),
  e('pvalue-meaning', 'Sens de la p-valeur', 'principe-tests', 'c4-principe-tests', 'p-valeur = P(résultat au moins aussi extrême | H0 vraie). Ce n’est pas P(H0 vraie).', ['g.test-pool']),
  e('pvalue-decision', 'Décision d’un test', 'principe-tests', 'c4-principe-tests', 'On rejette H0 si p-valeur < α (ou si la statistique tombe dans la région critique).', ['g.pvalue-decision', 'g.ztest']),
  e('ci-zero', 'Conclure avec un IC de différence', 'ic-deux-populations', 'c3-deux-populations', 'IC de µ₁ − µ₂ ou p₁ − p₂ : si 0 ∉ IC → différence significative. IC de σ₁²/σ₂² : si 1 ∉ IC → variances différentes.', ['g.ci-diff-known', 'g.ci-ratio']),
]

export const errorTagById: Record<string, ErrorTagInfo> = Object.fromEntries(errorTags.map((x) => [x.id, x]))

/** Étiquettes équivalentes (écrites différemment dans les générateurs). */
const aliases: Record<string, string> = {
  'ddl-error': 'ddl', 'se-n-vs-sqrt': 'se-sqrt', 'normal-sigma-variance': 'standardize-variance', 'linearity-variance': 'variance-linearity',
  'union-no-intersection': 'union-double-count', 'conditional-formula': 'conditional-vs-joint', 'eqm': 'eqm', 'mle-def': 'mle-confusion',
  'mle-inverse': 'mle-confusion', 'mle-loglik': 'mle-confusion', 'mle-log': 'mle-confusion', 'ci-interpretation': 'ci-zero', 'ci-width': 'ci-probability',
}

/** Libellés courts des autres erreurs détectées (explication générique construite à partir du concept). */
const labels: Record<string, string> = {
  'algebra': 'Erreur de calcul algébrique', 'bias-correction': 'Correction du biais', 'bias-def': 'Définition du biais', 'bias-sign': 'Signe du biais',
  'binomial-moments': 'Espérance / variance binomiale', 'chi2-bounds': 'Bornes de l’IC du χ² inversées', 'chi2-df': 'Degrés de liberté du χ²',
  'ci-center': 'Centre de l’intervalle', 'ci-conditions': 'Conditions de validité de l’IC', 'ci-method': 'Choix de la formule d’IC',
  'ci-variance-df': 'Facteur (n − 1) dans l’IC de la variance', 'confuse-caractere': 'Individu / caractère', 'confuse-discret-continu': 'Discret / continu',
  'confuse-individu-population': 'Individu / population', 'confuse-population-echantillon': 'Population / échantillon', 'confuse-qualitatif-quantitatif': 'Qualitatif / quantitatif',
  'confuse-recensement-sondage': 'Recensement / sondage', 'convergence': 'Convergence d’un estimateur', 'cr-inverse': 'Information de Fisher / borne de Cramér-Rao',
  'cr-regularity': 'Conditions de régularité (Cramér-Rao)', 'critical-value': 'Valeur critique (quantile)', 'derived-law': 'Lois du χ², Student, Fisher',
  'eas-def': 'Échantillon aléatoire simple', 'efficiency': 'Efficacité d’un estimateur', 'esbvm-mle': 'ESBVM / EMV', 'esbvm-vs-efficace': 'ESBVM / efficacité',
  'exp-param': 'Paramètre de la loi exponentielle', 'expectation-unweighted': 'Espérance non pondérée', 'factorisation': 'Critère de factorisation',
  'finite-correction': 'Facteur de correction (population finie)', 'fisher-df': 'Degrés de liberté de Fisher', 'fisher-info': 'Calcul de l’information de Fisher',
  'fisher-sign': 'Signe dans l’information de Fisher', 'geometric-convention': 'Convention de la loi géométrique', 'graph-type': 'Choix du graphique',
  'independence-test': 'Test d’indépendance', 'law-convention': 'Convention de la loi', 'mean-sufficient': 'Statistique exhaustive', 'mle-binomial': 'EMV binomial',
  'mle-regular': 'EMV en modèle régulier', 'mle-support': 'EMV quand le support dépend de θ', 'mode-center': 'Mode et centre de classe', 'mode-confusion': 'Mode : valeur / effectif',
  'moments-inverse': 'Inversion de la méthode des moments', 'moments-inversion': 'Inversion de la méthode des moments', 'moments-vs-mle': 'Moments / maximum de vraisemblance',
  'normal-rule': 'Règle 68-95-99,7', 'outlier-sensitivity': 'Sensibilité aux valeurs extrêmes', 'paired': 'Échantillons appariés', 'pie-angle': 'Angle du diagramme circulaire',
  'pooled-variance': 'Variance groupée', 'proba-denominator': 'Dénominateur d’une probabilité', 'quantile-level': 'Ordre du quantile', 'quantile-sign': 'Signe du quantile',
  'rao-blackwell': 'Théorème de Rao-Blackwell', 'sample-size-square': 'Taille d’échantillon : carré oublié', 'sampling-law': 'Loi d’échantillonnage',
  'se-sum': 'Erreur-type d’une différence', 'statistic-def': 'Définition d’une statistique', 'statistic-definition': 'Définition d’une statistique',
  'std-meaning': 'Interprétation de l’écart-type', 'sufficiency-def': 'Définition de l’exhaustivité', 'test-choice': 'Choix du test', 'test-errors': 'Erreurs de 1re / 2e espèce',
  'test-side': 'Test unilatéral / bilatéral', 'va-vs-realisation': 'Variable aléatoire / réalisation', 'law-confusion': 'Reconnaissance de la loi',
}

export function errorTagLabel(id: string): string {
  const info = describeErrorTag(id)
  return info?.label ?? labels[id] ?? id.replace(/-/g, ' ')
}

export function describeErrorTag(id: string): ErrorTagInfo | undefined {
  return errorTagById[id] ?? errorTagById[aliases[id] ?? '']
}
