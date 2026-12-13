/** Étape B — Probabilités (cours officiel « Variables aléatoires et lois de probabilités » + compléments B1-B2). */
import { qcm, numeric } from '../exercises/helpers'
import type { Lesson } from '../types'
import { CHK, DEF, DJ, EX, F, lesson, MIS, NOTE, src, T, TBL, V } from './builders'

const VA = (loc: string) => src('cours-va', loc)

export const stageBLessons: Lesson[] = [
  // ------------------------------------------------------------------ B1 (complément)
  lesson(
    { id: 'b1-evenements', chapterId: 'B1', title: 'Expérience aléatoire, événements, probabilité', origin: 'supplementary', sources: [], concepts: ['evenements'], minutes: 15, practice: ['g.events', 'g.complement-union'], validation: { generators: ['g.events', 'g.complement-union'], count: 5 } },
    {
      why: [
        T('Le cours officiel commence directement par les variables aléatoires et utilise l’espace probabilisé $(\\Omega, \\mathcal P(\\Omega), P)$ sans le redéfinir. Ce chapitre **complémentaire** comble ce prérequis : sans les notions d’événement, de complémentaire et de réunion, impossible de calculer $P(X \\le 2) = 1 - P(X > 2)$.'),
        NOTE('info', 'Contenu supplémentaire : ces notions ne figurent pas dans les documents du professeur, mais elles sont indispensables pour les comprendre.'),
      ],
      intuition: [DJ('**Expérience aléatoire** = 7aja ma t9derch t3ref l’natija dyalha 9bel ma tdirha (tlo7 dé, tchri billet, client yji wla la). **Ω** = ga3 les résultats possibles. **Événement** = jouj wla ktar men les résultats li kayhemmona (« natija paire »). La probabilité = ch7al kayn chance, ra9m bin 0 (mosta7il) w 1 (akid).')],
      definition: [
        DEF('Univers Ω', 'Ensemble de tous les résultats possibles d’une expérience aléatoire.', 'supplementary'),
        DEF('Événement', 'Partie A de Ω. $\\bar A$ (complémentaire) : A ne se réalise pas. $A \\cup B$ : A **ou** B. $A \\cap B$ : A **et** B. A et B incompatibles si $A \\cap B = \\emptyset$.', 'supplementary'),
        DEF('Probabilité', 'Application P qui associe à chaque événement un nombre de [0 ; 1] avec $P(\\Omega) = 1$ et $P(A \\cup B) = P(A) + P(B)$ si A et B sont incompatibles. En cas d’équiprobabilité : $P(A) = \\dfrac{\\text{card}(A)}{\\text{card}(\\Omega)}$.', 'supplementary'),
      ],
      formula: [
        F({ title: 'Règles de calcul', latex: 'P(\\bar A) = 1 - P(A),\\qquad P(A\\cup B) = P(A) + P(B) - P(A\\cap B)', calculates: 'La probabilité du contraire et d’une réunion.', symbols: [{ sym: '\\bar A', meaning: 'événement contraire de A' }, { sym: 'A\\cap B', meaning: 'A et B se réalisent tous les deux' }], when: 'Toujours ; le « − P(A∩B) » évite de compter deux fois les résultats communs.', origin: 'supplementary' }),
      ],
      example: [EX({ title: 'Lancer d’un dé équilibré', statement: 'A = « résultat pair », B = « résultat ≥ 5 ».', steps: ['$\\Omega = \\{1,2,3,4,5,6\\}$, A = {2, 4, 6}, B = {5, 6}, $A\\cap B = \\{6\\}$.', '$P(A) = 3/6$, $P(B) = 2/6$, $P(A\\cap B) = 1/6$.', '$P(A\\cup B) = 3/6 + 2/6 - 1/6 = 4/6 = 2/3$.', '$P(\\bar A) = 1 - 1/2 = 1/2$.'], result: '$P(A \\cup B) = 2/3$ : on vérifie A ∪ B = {2, 4, 5, 6}.', origin: 'supplementary' })],
      visual: [V('venn', {}, 'Faites varier P(A), P(B) et P(A∩B) pour voir la formule de la réunion.')],
      interpretation: [T('En Data Science, un classifieur produit des probabilités ; les métriques (précision, rappel) sont des probabilités d’événements. Le calcul « 1 − P(contraire) » est souvent le plus court : P(au moins un client) = 1 − P(aucun client).')],
      mistakes: [MIS([['Additionner P(A) + P(B) quand A et B ne sont pas incompatibles.', 'Soustraire $P(A \\cap B)$.'], ['Confondre incompatibles et indépendants.', 'Incompatibles : ne peuvent pas arriver ensemble ; indépendants : l’un n’informe pas sur l’autre.']])],
      check: [CHK(numeric({ id: 'chk-b1', concepts: ['evenements'], prompt: '$P(A) = 0{,}5$, $P(B) = 0{,}4$, $P(A\\cap B) = 0{,}2$. Calculer $P(A\\cup B)$.', solution: '$0{,}5 + 0{,}4 - 0{,}2 = 0{,}7$.' }, { value: 0.7, tolerance: 0.001, traps: [{ value: 0.9, tolerance: 0.001, errorTag: 'union-no-intersection', feedback: 'Il faut retirer P(A∩B).' }] }))],
    },
  ),
  // ------------------------------------------------------------------ B2 (complément)
  lesson(
    { id: 'b2-conditionnelle', chapterId: 'B2', title: 'Probabilité conditionnelle et indépendance', origin: 'supplementary', sources: [], concepts: ['conditionnelle'], minutes: 15, practice: ['g.conditional', 'g.independence'], validation: { generators: ['g.conditional', 'g.independence'], count: 5 } },
    {
      why: [T('« Sachant que le test est positif, quelle est la probabilité d’être malade ? » C’est une probabilité conditionnelle. L’indépendance est l’hypothèse centrale de l’échantillon aléatoire simple (étape C) : les $X_i$ sont **indépendantes** et de même loi.'), NOTE('info', 'Contenu supplémentaire, prérequis implicite du cours (épreuves de Bernoulli indépendantes, échantillon i.i.d.).')],
      intuition: [DJ('$P(A|B)$ = probabilité dyal A **ila 3refna** belli B wa9e3. Kan9esso l’3alam ghir 3la B. Ila A w B **indépendants**, ya3ni ma3rfat B ma katbedel walo f A : $P(A|B) = P(A)$. B7al joj tirages avec remise : l’awel ma kay2atharch 3la tani.')],
      definition: [DEF('Probabilité conditionnelle', 'Pour $P(B) > 0$ : $P(A|B) = \\dfrac{P(A\\cap B)}{P(B)}$.', 'supplementary'), DEF('Indépendance', 'A et B sont indépendants si $P(A \\cap B) = P(A)\\,P(B)$. Des variables aléatoires $X_1, …, X_n$ sont indépendantes si les événements qu’elles définissent le sont.', 'supplementary')],
      formula: [F({ title: 'Formule des probabilités totales et de Bayes', latex: 'P(A) = P(A|B)P(B) + P(A|\\bar B)P(\\bar B),\\qquad P(B|A) = \\frac{P(A|B)P(B)}{P(A)}', calculates: 'Une probabilité globale à partir de cas, puis l’« inversion » du conditionnement.', symbols: [{ sym: 'P(A|B)', meaning: 'probabilité de A sachant B' }], when: 'Arbre de probabilités à deux niveaux.', origin: 'supplementary' })],
      example: [EX({ title: 'Test de dépistage', statement: '2 % de la population est malade ; le test est positif chez 95 % des malades et chez 10 % des non-malades.', steps: ['$P(+) = 0{,}95\\times0{,}02 + 0{,}10\\times0{,}98 = 0{,}019 + 0{,}098 = 0{,}117$.', '$P(M|+) = \\dfrac{0{,}019}{0{,}117} \\approx 0{,}162$.'], result: 'Seulement 16,2 % des positifs sont malades : la rareté de la maladie domine.', origin: 'supplementary' })],
      interpretation: [T('Ce raisonnement est celui du classifieur bayésien naïf (Naive Bayes) en Machine Learning, qui suppose justement l’indépendance conditionnelle des variables.')],
      mistakes: [MIS([['Confondre $P(A|B)$ et $P(B|A)$.', 'Bayes permet de passer de l’une à l’autre ; elles sont généralement différentes.'], ['Croire qu’incompatibles ⇒ indépendants.', 'Si P(A), P(B) > 0 et A∩B = ∅, alors P(A∩B) = 0 ≠ P(A)P(B) : ils sont dépendants.']])],
      check: [CHK(numeric({ id: 'chk-b2', concepts: ['conditionnelle'], prompt: '$P(A\\cap B) = 0{,}12$ et $P(B) = 0{,}4$. Calculer $P(A|B)$.', solution: '$0{,}12 / 0{,}4 = 0{,}3$.' }, { value: 0.3, tolerance: 0.001, traps: [{ value: 0.048, tolerance: 0.001, errorTag: 'conditional-formula', feedback: 'On divise par P(B), on ne multiplie pas.' }] }))],
    },
  ),
  // ------------------------------------------------------------------ B3
  lesson(
    { id: 'b3-va-discrete', chapterId: 'B3', title: 'Variable aléatoire discrète, loi et fonction de répartition', origin: 'official', sources: [VA('diapos 4-13')], concepts: ['va-discrete'], minutes: 16, practice: ['g.va-law', 'g.cdf-discrete'], validation: { generators: ['g.va-law', 'g.cdf-discrete'], count: 5 } },
    {
      why: [T('Le cours part d’un exemple concret : un fabricant d’ampoules ne peut pas tester toutes ses ampoules, il tire un échantillon. Mais un autre échantillon donnerait un autre résultat : ces **fluctuations d’échantillonnage** sont dues à la variabilité. Pour les maîtriser, il faut modéliser le hasard : c’est le rôle des variables aléatoires.'), NOTE('source', 'Cours, diapo 4 : la théorie des probabilités modélise les phénomènes aléatoires et concerne les **populations** ; la statistique concerne les **échantillons** et repose sur la modélisation probabiliste des observations.')],
      intuition: [DJ('Variable aléatoire X = 9a3ida katrbet l’expérience b ra9m. Kol mra kat3awed l’expérience katl9a **réalisation** x (ra9m). **X** (majuscule) = l’9a3ida, **x** (minuscule) = ra9m li tla3. B7al l’ingénieur li kayqiss pièce : X = toul dyal pièce, l’mra lwla x₁ = 10,2 cm, tanya x₂ = 9,9 cm.')],
      definition: [
        DEF('Variable aléatoire', 'Une variable aléatoire X est le procédé qui relie l’expérience aléatoire à un nombre. On note $D_X$ l’ensemble des valeurs que X peut prendre (domaine de définition). À chaque fois que l’on reproduit l’expérience, on obtient une réalisation x : x est un nombre alors que X est une fonction.', 'official', VA('diapo 7')),
        DEF('Variable aléatoire discrète', 'Application $X : \\Omega \\to X(\\Omega) = \\{x_1, x_2, …, x_n, …\\}$, ensemble fini ou dénombrable.', 'official', VA('diapo 11')),
        DEF('Loi de probabilité', 'Fonction $P : X(\\Omega) \\to [0;1]$, $x_i \\mapsto P(X = x_i) = p_i$.', 'official', VA('diapo 12')),
        DEF('Fonction de répartition', '$F(x) = P(X \\le x)$. Pour tout x : $0 \\le F(x) \\le 1$ ; F est croissante et continue à droite ; X est discrète si et seulement si F est une fonction en escalier.', 'official', VA('diapo 13')),
      ],
      formula: [F({ title: 'Conditions d’une loi discrète', latex: 'p_i = P(X = x_i) \\ge 0,\\qquad \\sum_i p_i = 1,\\qquad F(x) = \\sum_{x_i \\le x} p_i', calculates: 'Vérifie qu’un tableau est bien une loi de probabilité et donne F.', symbols: [{ sym: 'p_i', meaning: 'probabilité de la valeur $x_i$' }, { sym: 'F(x)', meaning: 'probabilité que X ne dépasse pas x' }], when: 'Toute variable aléatoire discrète.', origin: 'official', source: VA('diapos 12-13') })],
      example: [
        EX({ title: 'Exemple du cours : contrôle qualité', statement: 'Lot de 30 pièces ; X compte le nombre de pièces non conformes.', steps: ['$D_X = \\{0, 1, …, 30\\}$.', '« 2 pièces sont non conformes » se note $\\{X = 2\\}$.', '$\\{X = 50\\} = \\emptyset$ (impossible).', '$\\{8{,}5 \\le X \\le 10{,}5\\}$ code « 9 ou 10 pièces sont non conformes ».'], result: 'Un événement s’écrit avec X ; pour une v.a. discrète, seules les valeurs entières de l’intervalle comptent.', origin: 'official', source: VA('diapo 9') }),
        EX({ title: 'Loi et fonction de répartition', statement: 'X = nombre de buts d’une équipe par match : P(X=0) = 0,3 ; P(X=1) = 0,4 ; P(X=2) = 0,2 ; P(X=3) = 0,1.', steps: ['Somme : 0,3 + 0,4 + 0,2 + 0,1 = 1 ✓.', 'F(0) = 0,3 ; F(1) = 0,7 ; F(2) = 0,9 ; F(3) = 1.', 'P(X ≥ 2) = 1 − F(1) = 0,3.'], result: 'F(1,5) = F(1) = 0,7 : F est constante entre deux valeurs.', origin: 'supplementary' }),
      ],
      visual: [V('discrete-law', { law: 'custom', values: [0, 1, 2, 3], probs: [0.3, 0.4, 0.2, 0.1], showCdf: true }, 'Diagramme de la loi et fonction de répartition en escalier.')],
      interpretation: [T('La loi d’une v.a. est le pendant « population » de la distribution des fréquences : quand on répète l’expérience un grand nombre de fois, les fréquences observées se rapprochent des probabilités.')],
      mistakes: [MIS([['Confondre X (la variable) et x (une réalisation).', 'X est une fonction ; x est un nombre observé.'], ['Oublier de vérifier que la somme des probabilités vaut 1.', 'C’est la première vérification de tout exercice.'], ['Calculer P(X ≥ 2) = 1 − F(2).', 'P(X ≥ 2) = 1 − P(X ≤ 1) = 1 − F(1).']])],
      check: [CHK(numeric({ id: 'chk-b3-1', concepts: ['va-discrete'], prompt: 'P(X=1) = 0,2 ; P(X=2) = 0,5 ; P(X=3) = a. Valeur de a ?', solution: '0,2 + 0,5 + a = 1 donc a = 0,3.' }, { value: 0.3, tolerance: 0.001 }))],
    },
  ),
  lesson(
    { id: 'b3-esperance-variance', chapterId: 'B3', title: 'Espérance et variance', origin: 'official', sources: [VA('diapos 14-15, 44')], concepts: ['esperance-variance'], minutes: 16, practice: ['g.expectation', 'g.variance-va', 'g.linearity'], validation: { generators: ['g.expectation', 'g.variance-va', 'g.linearity'], count: 6 } },
    {
      why: [T('L’espérance est la « moyenne théorique » de la population : c’est le paramètre µ que l’on cherchera à estimer en étape C. La variance mesure la dispersion théorique σ². Toutes les propriétés des estimateurs (biais, convergence) s’écrivent avec E et V.')],
      intuition: [DJ('L’espérance E(X) = ch7al ghadi tl9a **f moyenne** ila 3awedti l’expérience bzaf dyal l’mrat. Kat7seb kol valeur × la probabilité dyalha. B7al jeu : terba7 100 DH b proba 0,1 w walo b proba 0,9 → E = 10 DH : ila l’ticket b 15 DH, f l’moyenne katkhser.')],
      definition: [
        DEF('Espérance', 'L’espérance d’une v.a. discrète X est le nombre réel, s’il existe, défini par $E(X) = \\sum_i x_i P(X = x_i)$. Propriété : $E[f(X)] = \\sum_i f(x_i)P(X = x_i)$ ; linéarité : $E[aX + b] = aE(X) + b$.', 'official', VA('diapo 14')),
        DEF('Variance', 'La variance d’une v.a. X est, si elle existe, l’espérance de $(X - E(X))^2$ : $V(X) = E[(X-E(X))^2] = E(X^2) - E(X)^2$. $V(X) = 0$ si et seulement si X est constante ; $V[aX + b] = a^2V(X)$.', 'official', VA('diapo 15')),
      ],
      formula: [
        F({ title: 'Espérance et variance (discret)', latex: 'E(X) = \\sum_i x_i\\,p_i,\\qquad V(X) = E(X^2) - E(X)^2 = \\sum_i x_i^2 p_i - \\Big(\\sum_i x_i p_i\\Big)^2', calculates: 'La moyenne et la dispersion théoriques de X.', symbols: [{ sym: 'x_i', meaning: 'valeurs possibles' }, { sym: 'p_i', meaning: 'probabilités associées' }, { sym: 'E(X^2)', meaning: 'espérance du carré, $\\sum x_i^2 p_i$' }], when: 'v.a. discrète (cas continu : intégrales $\\int t f(t)dt$).', interpretation: '$\\sigma(X) = \\sqrt{V(X)}$ est dans l’unité de X.', origin: 'official', source: VA('diapos 14-15') }),
        F({ title: 'Linéarité', latex: 'E(aX + b) = aE(X) + b,\\qquad V(aX + b) = a^2V(X)', calculates: 'L’effet d’un changement d’échelle ou d’une translation.', symbols: [{ sym: 'a, b', meaning: 'constantes réelles' }], when: 'Toute v.a. (discrète ou continue).', interpretation: 'La constante b disparaît de la variance : translater ne disperse pas.', origin: 'official', source: VA('diapos 14-15') }),
      ],
      example: [EX({ title: 'Buts par match', statement: 'X ∈ {0, 1, 2, 3} avec probabilités 0,3 ; 0,4 ; 0,2 ; 0,1.', steps: ['$E(X) = 0\\times0{,}3 + 1\\times0{,}4 + 2\\times0{,}2 + 3\\times0{,}1 = 1{,}1$.', '$E(X^2) = 0 + 1\\times0{,}4 + 4\\times0{,}2 + 9\\times0{,}1 = 2{,}1$.', '$V(X) = 2{,}1 - 1{,}1^2 = 2{,}1 - 1{,}21 = 0{,}89$ ; $\\sigma \\approx 0{,}943$.', 'Prime de 500 DH par but + 1000 DH fixes : Y = 500X + 1000, $E(Y) = 1550$ DH, $V(Y) = 500^2\\times0{,}89 = 222\\,500$.'], result: 'E(X) = 1,1 but ; V(X) = 0,89.', origin: 'supplementary' })],
      interpretation: [T('E(X) = 1,1 ne signifie pas que l’équipe marque 1,1 but (impossible) : c’est la moyenne sur un grand nombre de matchs.')],
      mistakes: [MIS([['Écrire $V(X) = E(X^2) - E(X)$.', 'C’est $E(X)^2$, le carré de l’espérance.'], ['Écrire $V(aX + b) = aV(X) + b$.', '$V(aX + b) = a^2 V(X)$.'], ['Confondre $E(X^2)$ et $E(X)^2$.', '$E(X^2) \\ge E(X)^2$ ; leur différence est la variance.']])],
      check: [CHK(numeric({ id: 'chk-b3-2', concepts: ['esperance-variance'], prompt: '$V(X) = 4$. Calculer $V(3X - 5)$.', solution: '$V(3X - 5) = 9 \\times 4 = 36$.' }, { value: 36, tolerance: 0, traps: [{ value: 7, tolerance: 0, errorTag: 'linearity-variance', feedback: 'La constante disparaît et a est au carré.' }, { value: 12, tolerance: 0, errorTag: 'linearity-variance', feedback: 'a doit être au carré : 3² = 9.' }] }))],
    },
  ),
  // ------------------------------------------------------------------ B4
  lesson(
    { id: 'b4-bernoulli-binomiale', chapterId: 'B4', title: 'Lois uniforme discrète, de Bernoulli et binomiale', origin: 'official', sources: [VA('diapos 17-23')], concepts: ['binomiale'], minutes: 18, practice: ['g.binomial-prob', 'g.binomial-moments', 'g.binomial-graph'], validation: { generators: ['g.binomial-prob', 'g.binomial-moments', 'g.binomial-graph'], count: 6 } },
    {
      why: [T('Succès/échec est la structure la plus fréquente : un client achète ou non, un e-mail est un spam ou non, une pièce est défectueuse ou non. La loi binomiale compte les succès sur n essais ; elle est à la base de l’estimation d’une **proportion** (IC de p, étape C).')],
      intuition: [DJ('**Bernoulli** = essai wa7d : succès (1) b proba p, échec (0) b proba 1 − p. **Binomiale** = n essais indépendants dyal Bernoulli, w X = 3adad dyal les succès. B7al tire 10 penalties, kol wa7d b proba 0,8 dyal but : X ~ B(10 ; 0,8).')],
      definition: [
        DEF('Loi uniforme discrète', '$P(X = k) = \\dfrac1n$ pour $k \\in \\{1, …, n\\}$, notée $X \\sim \\mathcal U(n)$ ; $E(X) = \\dfrac{n+1}{2}$, $V(X) = \\dfrac{n^2-1}{12}$. Exemple : urne de n boules numérotées.', 'official', VA('diapos 17-18')),
        DEF('Loi de Bernoulli', 'X prend les valeurs 0 et 1 avec les probabilités $1 - p$ et p : $P(X = k) = p^k(1-p)^{1-k}$, $k \\in \\{0,1\\}$, notée $X \\sim \\mathcal B(p)$ ; $E(X) = p$, $V(X) = pq$.', 'official', VA('diapo 19')),
        DEF('Loi binomiale', 'On réalise n épreuves de Bernoulli indépendantes de probabilité de succès p. La v.a. X qui compte le nombre de succès suit la loi binomiale $\\mathcal B(n, p)$ : $P(X = k) = C_n^k p^k(1-p)^{n-k}$, $k = 0, …, n$ ; $E(X) = np$, $V(X) = npq$.', 'official', VA('diapos 21-22')),
      ],
      formula: [F({ title: 'Loi binomiale', latex: 'P(X = k) = C_n^k\\,p^k(1-p)^{n-k},\\qquad C_n^k = \\frac{n!}{k!(n-k)!},\\qquad E(X) = np,\\quad V(X) = npq', calculates: 'La probabilité d’obtenir exactement k succès en n essais.', symbols: [{ sym: 'n', meaning: 'nombre d’épreuves' }, { sym: 'p', meaning: 'probabilité de succès, q = 1 − p' }, { sym: 'k', meaning: 'nombre de succès' }, { sym: 'C_n^k', meaning: 'nombre de séquences comportant k succès' }], when: 'n épreuves **identiques et indépendantes** à deux issues (tirages **avec remise**).', assumptions: 'Indépendance et p constant d’un essai à l’autre.', origin: 'official', source: VA('diapos 21-22') })],
      example: [EX({ title: 'Penalties', statement: 'Un joueur marque chaque penalty avec probabilité 0,8, indépendamment. Il en tire 5. X = nombre de buts.', steps: ['$X \\sim \\mathcal B(5 ; 0{,}8)$.', '$P(X = 4) = C_5^4\\,0{,}8^4\\,0{,}2^1 = 5\\times0{,}4096\\times0{,}2 = 0{,}4096$.', '$P(X = 5) = 0{,}8^5 = 0{,}32768$.', '$P(X \\ge 4) = 0{,}4096 + 0{,}3277 = 0{,}7373$.', '$E(X) = 5\\times0{,}8 = 4$ ; $V(X) = 5\\times0{,}8\\times0{,}2 = 0{,}8$.'], result: 'Environ 74 % de chances de marquer au moins 4 penalties sur 5.', origin: 'supplementary' })],
      visual: [V('discrete-law', { law: 'binomial', n: 10, p: 0.3 }, 'Faites varier n et p : la loi se recentre autour de np.')],
      interpretation: [T('Si un site e-commerce a un taux de conversion de 3 %, le nombre d’achats parmi 200 visiteurs suit (approximativement) $\\mathcal B(200 ; 0{,}03)$ : on attend 6 achats, avec un écart-type $\\sqrt{200\\times0{,}03\\times0{,}97} \\approx 2{,}4$.')],
      mistakes: [MIS([['Oublier le coefficient $C_n^k$.', 'Il compte toutes les positions possibles des k succès.'], ['Utiliser la binomiale pour des tirages sans remise dans une petite population.', 'C’est la loi hypergéométrique.'], ['Écrire V(X) = np.', 'V(X) = npq = np(1 − p).']])],
      check: [CHK(numeric({ id: 'chk-b4-1', concepts: ['binomiale'], prompt: '$X \\sim \\mathcal B(20 ; 0{,}25)$. Calculer V(X).', solution: '$npq = 20 \\times 0{,}25 \\times 0{,}75 = 3{,}75$.' }, { value: 3.75, tolerance: 0.001, traps: [{ value: 5, tolerance: 0, errorTag: 'binomial-moments', feedback: '5 = np est l’espérance.' }] }))],
    },
  ),
  lesson(
    { id: 'b4-hyper-geo-pascal', chapterId: 'B4', title: 'Lois hypergéométrique, géométrique, de Pascal et binomiale négative', origin: 'official', sources: [VA('diapos 24-35')], concepts: ['reconnaitre-loi', 'lois-attente'], minutes: 20, practice: ['g.law-recognition', 'g.geometric', 'g.hypergeom'], validation: { generators: ['g.law-recognition', 'g.geometric', 'g.hypergeom'], count: 6 } },
    {
      why: [T('Le plus difficile n’est pas de calculer, c’est de **reconnaître la loi**. Le cours présente toutes ces lois avec le même modèle d’urne (boules blanches en proportion p, noires en proportion q) : seul le protocole de tirage change. Identifier ce protocole, c’est identifier la loi.')],
      intuition: [DJ('Nafs l’urne, protocoles mkhtalfin :'), TBL(['Protocole', 'Ce que compte X', 'Loi'], [['n tirages **avec** remise', 'nombre de blanches', 'Binomiale $\\mathcal B(n,p)$'], ['n tirages **sans** remise', 'nombre de blanches', 'Hypergéométrique $\\mathcal H(n,p,N)$'], ['avec remise jusqu’à la 1re blanche', 'nombre de tirages', 'Géométrique, $k \\ge 1$'], ['avec remise jusqu’à la r-ième blanche', 'nombre de tirages', 'Pascal $\\mathcal P(r,p)$, $k \\ge r$'], ['avec remise jusqu’à la r-ième blanche', 'nombre d’échecs', 'Binomiale négative $\\mathcal{BN}(r,p)$']], 'Synthèse du modèle d’urne du cours.'), DJ('Sou2al dima : « wach katrje3 l’boule ? » w « wach 3adad dyal tirages fixe wla kantsennaw succès ? ».')],
      definition: [
        DEF('Loi hypergéométrique', 'On tire simultanément (ou successivement sans remise) n boules dans une urne contenant $N_1 = pN$ boules gagnantes et $N_2 = qN$ perdantes ; X = nombre de boules gagnantes extraites : $P(X = k) = \\dfrac{C_{pN}^k\\,C_{qN}^{n-k}}{C_N^n}$, notée $\\mathcal H(n, p, N)$ ; $E(X) = np$, $V(X) = npq\\dfrac{N-n}{N-1}$.', 'official', VA('diapos 24-25')),
        DEF('Loi géométrique', 'On renouvelle une épreuve de Bernoulli de manière indépendante jusqu’au premier succès ; X = rang du premier succès : $P(X = k) = p(1-p)^{k-1}$, $k \\ge 1$ ; $E(X) = \\dfrac1p$, $V(X) = \\dfrac q{p^2}$.', 'official', VA('diapos 27-28')),
        DEF('Loi de Pascal', 'Tirages avec remise jusqu’à obtenir r succès ; X = nombre de tirages : $P(X = k) = C_{k-1}^{r-1}p^r(1-p)^{k-r}$, $k \\ge r$ ; $E(X) = \\dfrac rp$, $V(X) = \\dfrac{rq}{p^2}$.', 'official', VA('diapos 30-31')),
        DEF('Loi binomiale négative (loi de Polya)', 'Y = nombre d’échecs avant le r-ième succès, Y = X − r : $P(Y = k) = C_{k+r-1}^{k}p^r(1-p)^k$ ; $E(Y) = \\dfrac{r(1-p)}{p}$, $V(Y) = \\dfrac{r(1-p)}{p^2}$.', 'official', VA('diapos 33-34')),
      ],
      example: [
        EX({ title: 'Exemple du cours : les brochets', statement: 'Un lac renferme une centaine de poissons dont un quart sont des brochets. On pêche 10 poissons ; X = nombre de brochets.', steps: ['Pêche sans remise dans une population finie : $X \\sim \\mathcal H(10, \\frac14, 100)$.', '$E(X) = 10 \\times \\frac14 = 2{,}5$.', '$V(X) = 10\\times\\frac14\\times\\frac34\\times\\frac{100-10}{100-1} = 1{,}875\\times0{,}909 \\approx 1{,}705$.', '$P(X = 0) = \\dfrac{C_{25}^0C_{75}^{10}}{C_{100}^{10}} \\approx 0{,}0479$.'], result: 'On attend 2,5 brochets ; la variance est plus faible qu’en binomiale (1,875) grâce au facteur $\\frac{N-n}{N-1}$.', origin: 'official', source: VA('diapo 26') }),
        EX({ title: 'Attente du premier succès', statement: 'Un commercial conclut une vente à chaque appel avec probabilité 0,2. X = rang du premier appel gagnant.', steps: ['$X$ suit la loi géométrique de paramètre 0,2.', '$P(X = 3) = 0{,}2\\times0{,}8^2 = 0{,}128$.', '$E(X) = 1/0{,}2 = 5$ appels en moyenne.'], result: 'Il faut en moyenne 5 appels pour la première vente.', origin: 'supplementary' }),
        NOTE('warning', 'Convention : le cours définit la géométrique sur $k \\ge 1$ (rang du premier succès). Le TD 1, exercice 3, utilise la variante « nombre d’échecs » ($k \\ge 0$, $P(X=k) = p(1-p)^k$). Lisez toujours l’énoncé pour savoir ce que compte X.'),
      ],
      visual: [V('discrete-law', { law: 'geometric', p: 0.2 }, 'Loi géométrique : décroissance de raison q = 1 − p.')],
      interpretation: [T('En Data Science, la géométrique modélise le « nombre d’essais jusqu’à la conversion » ; la binomiale négative est utilisée pour des comptages surdispersés (variance > moyenne), là où la loi de Poisson est trop rigide.')],
      mistakes: [MIS([['Utiliser la binomiale pour un tirage sans remise (pêche, contrôle d’un lot sans remise).', 'Sans remise ⇒ hypergéométrique.'], ['Confondre Pascal (nombre de tirages, $k \\ge r$) et binomiale négative (nombre d’échecs, $k \\ge 0$).', 'Y = X − r.'], ['Écrire E(X) = p pour la géométrique.', 'E(X) = 1/p.']])],
      check: [CHK(qcm({ id: 'chk-b4-2', concepts: ['reconnaitre-loi'], prompt: 'On tire simultanément 5 cartes d’un jeu de 32 ; X = nombre d’as. Loi de X ?', solution: 'Tirage simultané = sans remise dans une population finie : hypergéométrique $\\mathcal H(5, \\frac18, 32)$.' }, [['Hypergéométrique', true], ['Binomiale', false, 'Il n’y a pas de remise.', 'law-confusion'], ['Géométrique', false, 'On ne tire pas jusqu’au premier succès.', 'law-confusion']]))],
    },
  ),
  lesson(
    { id: 'b4-poisson', chapterId: 'B4', title: 'Loi de Poisson', origin: 'official', sources: [VA('diapos 36-38')], concepts: ['poisson'], minutes: 12, practice: ['g.poisson-prob', 'g.law-recognition'], validation: { generators: ['g.poisson-prob', 'g.law-recognition'], count: 5 } },
    {
      why: [T('Nombre d’appels reçus par un centre d’appels en une heure, de voitures arrivant à un feu en 5 minutes, de requêtes sur un serveur par seconde : la loi de Poisson modélise les **comptages d’événements** dans un intervalle fixé.')],
      intuition: [DJ('Ila f l’moyenne kayjiw λ = 4 clients f sa3a, ch7al l’proba yjiw exactement 6 ? Hadi Poisson. Kayn paramètre wa7d λ, w l’moyenne = l’variance = λ.')],
      definition: [DEF('Loi de Poisson', 'Décrit le comportement du nombre d’événements se produisant dans un intervalle de temps fixé, si ces événements se produisent avec une fréquence moyenne connue et indépendamment du temps écoulé depuis l’événement précédent. Si le nombre moyen d’occurrences est λ : $P(X = k) = e^{-\\lambda}\\dfrac{\\lambda^k}{k!}$, $k \\in \\mathbb N$, notée $\\mathcal P(\\lambda)$ ; $E(X) = V(X) = \\lambda$.', 'official', VA('diapos 36-37'))],
      formula: [F({ title: 'Loi de Poisson', latex: 'P(X = k) = e^{-\\lambda}\\frac{\\lambda^k}{k!},\\qquad E(X) = V(X) = \\lambda', calculates: 'La probabilité d’observer exactement k événements dans l’intervalle.', symbols: [{ sym: '\\lambda', meaning: 'nombre moyen d’événements dans l’intervalle' }, { sym: 'k!', meaning: 'factorielle de k (0! = 1)' }], when: 'Comptage d’événements indépendants à taux constant.', assumptions: 'λ se rapporte à **l’intervalle étudié** : 4 par heure ⇒ λ = 2 pour 30 minutes.', origin: 'official', source: VA('diapo 36') })],
      example: [EX({ title: 'Centre d’appels', statement: 'Un standard reçoit en moyenne 3 appels par minute.', steps: ['X = nombre d’appels en une minute, $X \\sim \\mathcal P(3)$.', '$P(X = 0) = e^{-3} \\approx 0{,}0498$.', '$P(X = 2) = e^{-3}\\frac{3^2}{2!} = 4{,}5\\,e^{-3} \\approx 0{,}2240$.', '$P(X \\le 2) = e^{-3}(1 + 3 + 4{,}5) \\approx 0{,}4232$.'], result: '$P(X \\ge 3) = 1 - 0{,}4232 = 0{,}5768$.', origin: 'supplementary' })],
      visual: [V('discrete-law', { law: 'poisson', lambda: 3 }, 'Faites varier λ : la loi s’étale et se symétrise quand λ grandit.')],
      interpretation: [T('Le TD 1 (exercice 4) demande d’estimer λ à partir d’un échantillon : l’estimateur du maximum de vraisemblance est la moyenne $\\bar X$, cohérent avec $E(X) = \\lambda$.')],
      mistakes: [MIS([['Garder λ = 3 par minute pour un intervalle de 2 minutes.', 'Adapter λ à l’intervalle : λ = 6.'], ['Oublier $e^{-\\lambda}$ ou k!.', 'Les deux sont indispensables pour que la somme fasse 1.']])],
      check: [CHK(numeric({ id: 'chk-b4-3', concepts: ['poisson'], prompt: '$X \\sim \\mathcal P(2)$. Calculer $P(X = 0)$ (4 décimales).', solution: '$e^{-2} \\approx 0{,}1353$.' }, { value: Math.exp(-2), tolerance: 0.00006 }))],
    },
  ),
  // ------------------------------------------------------------------ B5
  lesson(
    { id: 'b5-va-continue', chapterId: 'B5', title: 'Variables continues : densité, uniforme et exponentielle', origin: 'official', sources: [VA('diapos 40-47')], concepts: ['va-continue'], minutes: 18, practice: ['g.density-uniform', 'g.exponential'], validation: { generators: ['g.density-uniform', 'g.exponential'], count: 5 } },
    {
      why: [T('Temps d’attente, durée de vie d’un composant, latence d’une API : ces grandeurs prennent toutes les valeurs d’un intervalle. On ne peut plus parler de P(X = x) (elle vaut 0) : on calcule des probabilités d’intervalles, comme des **aires sous une courbe**.')],
      intuition: [DJ('F continue, P(X = 12 exactement) = 0, 7it kayn infinité dyal les valeurs. Donc kanst3mlo **densité** f : la probabilité dyal intervalle [a ; b] = **l’aire** te7t l’courbe bin a w b. L’aire kamla = 1.')],
      definition: [
        DEF('Variable aléatoire continue', 'Application $X : \\Omega \\to \\mathbb R$ dont l’ensemble $X(\\Omega)$ est un intervalle (ou une réunion d’intervalles) de $\\mathbb R$.', 'official', VA('diapo 40')),
        DEF('Fonction de répartition (continu)', '$F(x) = P(X \\le x) = P(X < x)$ ; F est continue, croissante, de limites 0 en −∞ et 1 en +∞ ; $F(b) - F(a) = P[a < X < b]$.', 'official', VA('diapo 41')),
        DEF('Densité', 'Si F est dérivable, sa dérivée f est la densité de X : $P[a \\le X \\le b] = \\int_a^b f(t)dt$, aire entre la courbe de f et l’axe des abscisses. Propriétés : $f \\ge 0$, $\\int_{-\\infty}^{+\\infty}f = 1$.', 'official', VA('diapos 42-43')),
        DEF('Loi uniforme continue', 'Densité constante $f(x) = \\dfrac1{b-a}$ sur [a, b], nulle ailleurs, notée $\\mathcal U([a,b])$ ; $E = \\dfrac{a+b}2$, $V = \\dfrac{(b-a)^2}{12}$.', 'official', VA('diapo 46')),
        DEF('Loi exponentielle', '$f(x) = \\alpha e^{-\\alpha x}\\mathbb 1_{[0;+\\infty[}(x)$, notée $\\mathcal E(\\alpha)$ ; $E = \\dfrac1\\alpha$, $V = \\dfrac1{\\alpha^2}$. Utilisée pour des temps d’attente ou des durées de vie ; α est l’inverse du temps d’attente moyen.', 'official', VA('diapo 47')),
      ],
      formula: [
        F({ title: 'Espérance et variance (continu)', latex: 'E(X) = \\int_{\\mathbb R} t\\,f(t)\\,dt,\\qquad V(X) = \\int_{\\mathbb R}(t - E(X))^2 f(t)\\,dt', calculates: 'La moyenne et la dispersion théoriques d’une v.a. continue.', symbols: [{ sym: 'f', meaning: 'densité de X' }], when: 'v.a. continue à densité.', origin: 'official', source: VA('diapo 44') }),
        F({ title: 'Fonction de répartition de l’exponentielle', latex: 'F(x) = 1 - e^{-\\alpha x}\\ (x \\ge 0),\\qquad P(X > x) = e^{-\\alpha x}', calculates: 'La probabilité d’attendre au plus (ou plus de) x.', symbols: [{ sym: '\\alpha', meaning: 'taux (= 1 / durée moyenne)' }], when: 'Temps d’attente, durée de vie sans vieillissement.', origin: 'supplementary' }),
      ],
      example: [EX({ title: 'Durée de vie d’une ampoule', statement: 'La durée de vie (en milliers d’heures) suit $\\mathcal E(0{,}5)$.', steps: ['Durée moyenne : $E = 1/0{,}5 = 2$ milliers d’heures.', '$P(X > 3) = e^{-0{,}5\\times3} = e^{-1{,}5} \\approx 0{,}2231$.', '$P(1 \\le X \\le 3) = e^{-0{,}5} - e^{-1{,}5} \\approx 0{,}6065 - 0{,}2231 = 0{,}3834$.'], result: 'Environ 22 % des ampoules dépassent 3000 heures.', origin: 'supplementary' }), NOTE('warning', 'Audit : la diapo 47 reprend par erreur la phrase « équivalent continu de la loi discrète équirépartie » (copiée de la loi uniforme). Elle ne s’applique pas à l’exponentielle.')],
      visual: [V('distribution-explorer', { dist: 'exponential' }, 'Aire sous la densité = probabilité.')],
      interpretation: [T('En ingénierie de la fiabilité et en files d’attente (serveurs, guichets), l’exponentielle est le modèle de référence des durées entre deux événements de Poisson.')],
      mistakes: [MIS([['Croire que f(x) est une probabilité (et donc ≤ 1).', 'f(x) est une densité ; elle peut dépasser 1. Seules les aires sont des probabilités.'], ['Chercher P(X = 2) > 0 pour une v.a. continue.', 'P(X = x) = 0 ; donc P(X ≤ x) = P(X < x).'], ['Prendre E = α pour l’exponentielle.', 'E = 1/α.']])],
      check: [CHK(numeric({ id: 'chk-b5-1', concepts: ['va-continue'], prompt: '$X \\sim \\mathcal U([2 ; 10])$. Calculer $P(4 \\le X \\le 7)$.', solution: '$(7 - 4)/(10 - 2) = 3/8 = 0{,}375$.' }, { value: 0.375, tolerance: 0.001 }))],
    },
  ),
  lesson(
    { id: 'b5-normale', chapterId: 'B5', title: 'La loi normale', origin: 'official', sources: [VA('diapos 48-50')], concepts: ['normale'], minutes: 22, practice: ['g.normal-standardize', 'g.normal-prob', 'g.normal-quantile', 'g.table-read'], validation: { generators: ['g.normal-standardize', 'g.normal-prob', 'g.normal-quantile'], count: 6 } },
    {
      why: [T('La loi normale est « la loi la plus connue des probabilités » (cours). Elle est partout en inférence : le TCL dit que la moyenne d’un grand échantillon est approximativement normale, et les intervalles de confiance utilisent ses quantiles ($z_{0,975} = 1{,}96$).')],
      intuition: [DJ('L’courbe en cloche : mtmarkza 3la µ, w σ katgol ch7al m7lola. **Standardiser** = n7wlo ay normale l N(0 ; 1) b $Z = (X - µ)/σ$ : ya3ni « ch7al men écart-type rana b3ad 3la l’moyenne ». Men ba3d kanchofo f la table.'), DJ('9a3ida dyal 68-95-99,7 : 68 % bin µ ± σ, 95 % bin µ ± 2σ (exactement ±1,96σ), 99,7 % bin µ ± 3σ.')],
      definition: [
        DEF('Loi normale centrée réduite', 'Loi continue d’une v.a. à valeurs dans $\\mathbb R$, de densité $f(x) = \\dfrac1{\\sqrt{2\\pi}}e^{-x^2/2}$. Il n’existe pas d’expression simple de sa fonction de répartition autre que la formule intégrale $F(a) = \\int_{-\\infty}^a f(t)dt$ : on utilise des tables.', 'official', VA('diapo 49')),
        DEF('Loi normale générale', 'X suit $\\mathcal N(\\mu, \\sigma^2)$ si sa densité est $f(x) = \\dfrac1{\\sigma\\sqrt{2\\pi}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$. **Théorème** : si $X \\sim \\mathcal N(\\mu, \\sigma^2)$ alors $Z = \\dfrac{X-\\mu}{\\sigma} \\sim \\mathcal N(0;1)$.', 'official', VA('diapo 50')),
      ],
      formula: [
        F({ title: 'Standardisation', latex: 'Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal N(0;1),\\qquad P(X \\le x) = \\Phi\\!\\left(\\frac{x-\\mu}{\\sigma}\\right)', calculates: 'Ramène tout calcul sur $\\mathcal N(\\mu,\\sigma^2)$ à la table de $\\mathcal N(0;1)$.', symbols: [{ sym: '\\mu', meaning: 'espérance' }, { sym: '\\sigma', meaning: 'écart-type (attention : $\\mathcal N(\\mu, \\sigma^2)$ donne la **variance**)' }, { sym: '\\Phi', meaning: 'fonction de répartition de N(0;1)' }], when: 'Toute probabilité ou quantile d’une loi normale.', interpretation: 'z = 1,5 : la valeur est à 1,5 écart-type au-dessus de la moyenne.', origin: 'official', source: VA('diapo 50') }),
        F({ title: 'Symétrie et quantiles', latex: '\\Phi(-z) = 1 - \\Phi(z),\\qquad x_p = \\mu + \\sigma\\,z_p,\\qquad z_{0{,}95} = 1{,}645,\\ z_{0{,}975} = 1{,}96,\\ z_{0{,}995} = 2{,}576', calculates: 'Les probabilités à gauche de valeurs négatives et les quantiles.', symbols: [{ sym: 'z_p', meaning: 'quantile d’ordre p : $\\Phi(z_p) = p$' }], when: 'Lecture de table, intervalles de confiance.', origin: 'supplementary' }),
      ],
      example: [EX({ title: 'Temps de livraison', statement: 'Le temps de livraison suit $\\mathcal N(30 ; 25)$ (minutes), donc σ = 5.', steps: ['$P(X \\le 38) = \\Phi\\left(\\frac{38-30}{5}\\right) = \\Phi(1{,}6) \\approx 0{,}9452$.', '$P(X > 25) = 1 - \\Phi(-1) = \\Phi(1) \\approx 0{,}8413$.', '$P(25 \\le X \\le 35) = \\Phi(1) - \\Phi(-1) = 2\\times0{,}8413 - 1 = 0{,}6826$.', 'Délai garanti pour 95 % des livraisons : $x_{0,95} = 30 + 5\\times1{,}645 = 38{,}2$ min.'], result: 'La plateforme peut promettre « livré en moins de 39 minutes » avec 95 % de fiabilité.', origin: 'supplementary' })],
      visual: [V('normal-explorer', {}, 'Déplacez µ, σ et les bornes : l’aire colorée donne la probabilité.')],
      interpretation: [T('En Machine Learning, la standardisation $z = (x - \\bar x)/s$ (StandardScaler de scikit-learn) est exactement cette transformation, appliquée aux données.')],
      mistakes: [MIS([['Diviser par σ² au lieu de σ ($\\mathcal N(30;25)$ ⇒ σ = 5).', 'Dans $\\mathcal N(\\mu, \\sigma^2)$, le 2e paramètre est la variance.'], ['Lire Φ(−1) directement dans une table qui ne donne que z ≥ 0.', 'Φ(−z) = 1 − Φ(z).'], ['Confondre $z_{0,95}$ (1,645) et $z_{0,975}$ (1,96).', 'Bilatéral 95 % ⇒ 2,5 % de chaque côté ⇒ $z_{0,975}$.']])],
      check: [CHK(numeric({ id: 'chk-b5-2', concepts: ['normale'], prompt: '$X \\sim \\mathcal N(100 ; 225)$. Valeur standardisée z de x = 130 ?', solution: 'σ = 15, $z = (130 - 100)/15 = 2$.' }, { value: 2, tolerance: 0.001, traps: [{ value: 30 / 225, tolerance: 0.001, errorTag: 'normal-sigma-variance', feedback: 'On divise par σ = 15, pas par σ² = 225.' }] }))],
    },
  ),
  // ------------------------------------------------------------------ B6
  lesson(
    { id: 'b6-chi2-student-fisher', chapterId: 'B6', title: 'Lois du khi-deux, de Student et de Fisher', origin: 'official', sources: [VA('diapos 52-55')], concepts: ['lois-derivees', 'ddl'], minutes: 18, practice: ['g.derived-laws', 'g.table-read'], validation: { generators: ['g.derived-laws', 'g.table-read'], count: 5 } },
    {
      why: [T('Quand σ est inconnu, on ne peut plus utiliser la loi normale pour la moyenne : c’est la loi de **Student**. L’IC d’une variance utilise le **khi-deux**, celui d’un rapport de variances la loi de **Fisher**. Le cours conclut : « ces trois dernières lois seront utiles dans la théorie des tests » — et dans les intervalles de confiance.')],
      intuition: [DJ('Had les lois kaytbniw men N(0 ; 1) : **χ²(n)** = jma3 dyal n carrés dyal normales (dima positive, machi symétrique). **Student t(n)** = normale 9sem 3la racine dyal χ²/n : bhal normale walakin les queues ghlaz, w kat9rab l N(0;1) mli n kber. **Fisher F(n, m)** = rapport dyal joj χ² (kol wa7d 9sem 3la ddl dyalo).')],
      definition: [
        DEF('Loi du khi-deux', 'Si $X_1, …, X_n$ sont indépendantes de loi $\\mathcal N(0;1)$, $Z = \\sum_{i=1}^n X_i^2$ suit la loi du khi-deux à n degrés de liberté, $\\chi^2(n)$. Propriétés : Z ≥ 0, loi non symétrique ; $E(Z) = n$, $V(Z) = 2n$.', 'official', VA('diapo 52')),
        DEF('Loi de Student', 'Si $X \\sim \\mathcal N(0,1)$ et $Y \\sim \\chi^2(n)$ (indépendantes), $T = \\dfrac{X}{\\sqrt{Y/n}}$ suit la loi de Student à n degrés de liberté, t(n).', 'official', VA('diapo 53')),
        DEF('Loi de Fisher-Snedecor', 'Si $X \\sim \\chi^2(n)$ et $Y \\sim \\chi^2(m)$ sont indépendantes, $Z = \\dfrac{X/n}{Y/m}$ suit la loi de Fisher-Snedecor F(n, m).', 'official', VA('diapo 54')),
        NOTE('source', 'Cours, diapo 55 : l’expression explicite des densités de ces lois n’est pas à connaître (sauf pour la loi normale) ; on utilise des tables statistiques et des logiciels.'),
      ],
      formula: [F({ title: 'Lecture des tables (convention « à gauche »)', latex: 'P(T \\le t_{n;p}) = p,\\quad P(\\chi^2 \\le \\chi^2_{n;p}) = p,\\quad F_{n,m;\\,p} = \\frac{1}{F_{m,n;\\,1-p}}', calculates: 'Les quantiles utilisés dans les IC et les tests.', symbols: [{ sym: 'n, m', meaning: 'degrés de liberté' }, { sym: 'p', meaning: 'ordre du quantile (probabilité à gauche)' }], when: 'Exemples : $t_{9;0,975} = 2{,}262$ ; $\\chi^2_{14;0,025} = 5{,}629$ ; $\\chi^2_{14;0,975} = 26{,}119$.', assumptions: 'Certaines tables donnent la probabilité **à droite** : vérifiez toujours la convention de la table utilisée.', origin: 'supplementary' })],
      example: [EX({ title: 'Lire les quantiles utiles pour n = 15 observations', statement: 'IC à 95 % : on cherche les quantiles avec n − 1 = 14 ddl.', steps: ['Student : $t_{14;0,975} = 2{,}145$ (contre 1,96 pour la normale : queues plus épaisses).', 'Khi-deux : $\\chi^2_{14;0,025} = 5{,}629$ et $\\chi^2_{14;0,975} = 26{,}119$ (non symétriques autour de 14).', 'Fisher : $F_{10,12;0,975} \\approx 3{,}37$ ; $F_{10,12;0,025} = 1/F_{12,10;0,975} \\approx 1/3{,}62 \\approx 0{,}276$.'], result: 'Ces valeurs sont celles qui apparaissent dans les corrigés du TD 2.', origin: 'supplementary' })],
      visual: [V('distribution-explorer', { dist: 'student' }, 'Comparez t(n), χ²(n) et F(n, m) à la normale ; augmentez les ddl.')],
      interpretation: [T('Les « degrés de liberté » comptent les informations indépendantes : avec n observations et une moyenne estimée, il reste n − 1 écarts libres. C’est pourquoi l’IC d’une moyenne à σ inconnu utilise t(n − 1).')],
      mistakes: [MIS([['Utiliser n au lieu de n − 1 degrés de liberté.', 'Variance estimée par la moyenne de l’échantillon ⇒ n − 1 ddl.'], ['Croire que le χ² est symétrique.', 'Il faut lire deux quantiles distincts, $\\chi^2_{\\alpha/2}$ et $\\chi^2_{1-\\alpha/2}$.'], ['Utiliser la loi normale quand σ est inconnu et n petit.', 'C’est Student t(n − 1).']])],
      check: [CHK(qcm({ id: 'chk-b6', concepts: ['lois-derivees'], prompt: 'Quand n (ddl) devient grand, la loi de Student t(n) :', solution: 't(n) converge vers $\\mathcal N(0;1)$ : $t_{\\infty;0,975} = 1{,}96$.' }, [['se rapproche de N(0 ; 1)', true], ['se rapproche de χ²(n)', false, undefined, 'derived-law'], ['devient de plus en plus étalée', false, 'C’est l’inverse : ses queues s’amincissent.', 'derived-law']]))],
    },
  ),
]
