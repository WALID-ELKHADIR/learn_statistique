/** Étape A — Statistique descriptive (cours officiel « Statistique descriptive » + compléments). */
import { qcm, numeric } from '../exercises/helpers'
import type { Lesson } from '../types'
import { CHK, DEF, DJ, EX, F, lesson, MIS, NOTE, src, T, TBL, V } from './builders'

const SD = (loc: string) => src('cours-stat-desc', loc)

const laitClasses = [
  { a: 10, b: 13, n: 5 }, { a: 13, b: 16, n: 2 }, { a: 16, b: 19, n: 7 }, { a: 19, b: 22, n: 3 }, { a: 22, b: 25, n: 3 },
]

export const stageALessons: Lesson[] = [
  // ------------------------------------------------------------------ A1
  lesson(
    { id: 'a1-vocabulaire', chapterId: 'A1', title: 'Population, individu, échantillon, caractère', origin: 'official', sources: [SD('diapos 4-8')], concepts: ['vocabulaire'], minutes: 12, practice: ['g.vocab'], validation: { generators: ['g.vocab'], count: 5 } },
    {
      why: [
        T('Le Haut-Commissariat au Plan veut connaître le revenu des ménages marocains. Interroger **tous** les ménages (des millions) coûte des années et des milliards : c’est le recensement, réalisé tous les 10 ans. Le reste du temps, on interroge **une partie** bien choisie. Pour parler de ces situations avec précision, la statistique a besoin d’un vocabulaire exact.'),
        T('En Data Science, c’est le même problème : un jeu de données n’est presque jamais la population entière, c’est un échantillon. Toute la statistique inférentielle (étape C) repose sur cette distinction.'),
      ],
      intuition: [
        DJ('Tkhayel m3aya : nta bghiti t3ref chno kaydir **ga3** talaba dyal l’EST Béni Mellal f l’week-end. Ga3 had talaba homa **l’population**. Kol taleb wa7d bo7do howa **individu** (unité statistique). Walakin ma3endekch lwe9t tsowel kolchi, donc katsowel 80 taleb f la cafétéria : hado homa **l’échantillon**. W dakchi li katsowel 3lih (chno kaydir f l’week-end, ch7al kayqra…) howa **le caractère** wla la variable.'),
        DJ('F l’football : ila bghiti tdrs ch7al men but kaytmarka f Botola, **l’population** hiya ga3 les matchs dyal saison, **individu** = match wa7d, **caractère** = 3adad dyal les buts. Ila khditi ghir 40 match, hadak échantillon.'),
      ],
      definition: [
        DEF('Statistique', 'La statistique est une méthode scientifique qui consiste à réunir des données chiffrées sur des ensembles nombreux, puis à analyser, à commenter et à critiquer ces données. Il ne faut pas confondre *la* statistique (science) et *une* statistique (ensemble de données chiffrées sur un sujet précis).', 'official', SD('diapo 4')),
        DEF('Population', 'Ensemble des unités statistiques ou d’individus sur lesquels on effectue une analyse statistique.', 'official', SD('diapo 6')),
        DEF('Unité statistique (individu)', 'Élément de la population sur lequel porte l’observation.', 'official', SD('diapo 6')),
        DEF('Échantillon', 'Ensemble d’individus prélevés dans une population déterminée.', 'official', SD('diapo 6')),
        DEF('Caractère (critère ou variable statistique)', 'Permet de décrire et de classer la population.', 'official', SD('diapo 6')),
        DEF('Collecte des données', '**Méthode exhaustive (recensement)** : chaque individu de la population est étudié, sans exception. **Enquête par sondage (échantillonnage)** : on n’examine qu’un sous-ensemble de la population appelé échantillon ; elle n’est pas exhaustive. L’échantillonnage est l’ensemble des opérations qui ont pour objet de prélever un certain nombre d’individus dans une population donnée.', 'official', SD('diapo 7')),
      ],
      example: [
        EX({ title: 'Identifier les éléments d’une étude', statement: 'Une entreprise de livraison veut connaître la satisfaction de ses 12 000 clients de Casablanca. Elle envoie un questionnaire à 300 clients tirés au hasard. Chaque client note le service de 1 à 5.', steps: ['**Population** : les 12 000 clients casablancais de l’entreprise.', '**Individu** : un client.', '**Échantillon** : les 300 clients tirés au hasard (taille n = 300).', '**Caractère** : la note de satisfaction (de 1 à 5).', '**Méthode de collecte** : enquête par sondage (pas exhaustive).'], result: 'On étudie un échantillon pour tirer des conclusions sur la population : c’est exactement le point de départ de l’inférence statistique.', origin: 'supplementary' }),
      ],
      interpretation: [
        T('Le but de la statistique descriptive est de **décrire** les données (« faire parler les chiffres ») par des tableaux, des graphiques et des indicateurs. Mais un résumé néglige certains aspects : c’est pour savoir à quel point on peut généraliser d’un échantillon à la population qu’est née la **statistique inférentielle** (cours, diapo 5).'),
        NOTE('source', 'Le cours précise que d’autres auteurs appellent la statistique inférentielle « inférence statistique », « statistique mathématique » ou « statistique paramétrique ».'),
      ],
      mistakes: [MIS([
        ['Confondre la population et l’échantillon (« la population, ce sont les 300 clients interrogés »).', 'La population est TOUJOURS l’ensemble complet visé par l’étude ; l’échantillon en est une partie.'],
        ['Confondre l’individu et le caractère (« l’individu est la note »).', 'L’individu est celui qu’on observe (le client) ; le caractère est ce qu’on mesure sur lui (la note).'],
        ['Croire qu’un sondage donne un résultat exact.', 'Un échantillon différent donnerait un résultat légèrement différent : c’est l’erreur d’échantillonnage.'],
      ])],
      check: [CHK(qcm({ id: 'chk-a1-1', concepts: ['vocabulaire'], prompt: 'On mesure la taille de 50 joueurs pris au hasard parmi les 480 joueurs de Botola Pro. Quel est l’échantillon ?', solution: 'Les 50 joueurs mesurés forment l’échantillon ; les 480 joueurs, la population ; la taille est le caractère.' }, [['Les 50 joueurs mesurés', true], ['Les 480 joueurs de Botola Pro', false, 'C’est la population.', 'confuse-population-echantillon'], ['La taille des joueurs', false, 'C’est le caractère.', 'confuse-caractere']]))],
    },
  ),
  lesson(
    { id: 'a1-variables', chapterId: 'A1', title: 'Types de variables, série et distribution', origin: 'official', sources: [SD('diapos 8-15')], concepts: ['types-variables', 'serie-distribution'], minutes: 15, practice: ['g.var-type', 'g.serie-distribution'], validation: { generators: ['g.var-type', 'g.serie-distribution'], count: 6 } },
    {
      why: [T('Le type d’une variable décide de **tout** ce qu’on a le droit de faire ensuite : calculer une moyenne, faire un cumul, tracer un histogramme… Calculer la « moyenne » des villes de naissance n’a aucun sens ! Savoir classer une variable est donc le premier réflexe de tout exercice (et de tout projet de Data Science : encodage des variables catégorielles, normalisation des numériques, etc.).')],
      intuition: [
        DJ('Kayna joj 3a2ilat dyal variables. **Qualitative** : jawab machi ra9m, b7al la couleur, la ville, la mention. **Quantitative** : jawab ra9m w t9der tdir 3lih 7sab (jma3, 9sem…), b7al l’âge, le salaire, 3adad dyal l’wlad.'),
        DJ('F qualitative : ila ma kayench tartib (Casa, Rabat, Fès) → **nominale**. Ila kayn tartib (passable < assez bien < bien) → **ordinale**. Ila ghir joj modalités (oui/non) → **dichotomique**.'),
        DJ('F quantitative : ila kat**7seb** (3adad dyal les buts : 0, 1, 2…) → **discrète**. Ila kat**9iss** (la taille, le temps, le poids) w t9der takhod ay valeur f intervalle → **continue**, w ghaliban kanjem3ouha f des classes.'),
      ],
      definition: [
        DEF('Variable qualitative', 'Variable non représentée par des nombres ; on parle de caractère qui prend des **modalités**. Nominale (un nom : couleur des yeux, profession, nationalité), ordinale (peut être classée : mention, niveau d’étude, satisfaction), dichotomique (deux modalités : sexe, vrai/faux, succès/échec).', 'official', SD('diapo 8')),
        DEF('Variable quantitative', 'Variable représentée par des nombres sur lesquels on peut faire des opérations arithmétiques ; elle prend des **valeurs**. **Discrète** : un nombre fini de valeurs isolées (nombre d’enfants par ménage). **Continue** : une infinité de valeurs, toutes les valeurs d’un intervalle ; tout ce qui est mesurable ; valeurs regroupées en classes (taille, poids, surface, température).', 'official', SD('diapo 9')),
        DEF('Série statistique', 'Suite des valeurs prises par une variable x sur les n unités d’observation : $S = \\{x_1, x_2, …, x_n\\}$. Les individus n’y sont ni regroupés ni classés.', 'official', SD('diapo 10')),
        DEF('Distribution statistique', 'Obtenue en regroupant la série par modalités (qualitatif), par valeurs (quantitatif discret) ou par classes (quantitatif continu, amplitudes égales ou inégales).', 'official', SD('diapo 10')),
      ],
      example: [
        EX({ title: 'Exemple du cours : état civil (qualitative nominale)', statement: '$S = \\{M, M, D, C, C, M, C, C, C, M, C, M, V, M, V, D, C, C, C, M\\}$ avec C : célibataire, M : marié(e), D : divorcé(e), V : veuf(ve).', steps: ['n = 20 ; $x_1 = M$, $x_2 = M$, $x_3 = D$, …, $x_{20} = M$.', 'On compte chaque modalité : C apparaît 9 fois, M 7 fois, V 2 fois, D 2 fois.', 'Vérification : 9 + 7 + 2 + 2 = 20 = n.'], result: 'Distribution : C → 9, M → 7, V → 2, D → 2 (total 20).', origin: 'official', source: SD('diapo 11') }),
        EX({ title: 'Exemple du cours : quantité de lait (quantitative continue)', statement: 'Quantités de lait (litres) vendues durant 20 jours de Ramadan : 10,68 ; 21,23 ; 20,12 ; 24,90 ; 16,47 ; 23,12 ; 10,65 ; 12,07 ; 12,90 ; 17,08 ; 19,00 ; 14,04 ; 17,94 ; 17,09 ; 13,25 ; 16,21 ; 22,10 ; 18,14 ; 21,31 ; 11,25.', steps: ['La variable est mesurée : quantitative continue.', 'On classe par ordre croissant, puis on regroupe en 5 classes d’amplitude 3.', '[10;13[ : 10,65 ; 10,68 ; 11,25 ; 12,07 ; 12,90 → 5 jours.', '[13;16[ : 13,25 ; 14,04 → 2.', '[16;19[ : 16,21 ; 16,47 ; 17,08 ; 17,09 ; 17,94 ; 18,14 → 6 valeurs ; le cours y ajoute 19,00 et obtient 7.', '[19;22[ : 20,12 ; 21,23 ; 21,31 → 3. [22;25[ : 22,10 ; 23,12 ; 24,90 → 3.'], result: 'Distribution du cours : [10;13[ → 5, [13;16[ → 2, [16;19[ → 7, [19;22[ → 3, [22;25[ → 3 (total 20).', origin: 'official', source: SD('diapo 15') }),
        NOTE('warning', 'Audit : avec des classes $[a ; b[$, la valeur 19,00 devrait appartenir à [19;22[ (ce qui donnerait 6 et 4). Le cours la range dans [16;19[. L’application conserve la distribution officielle du cours pour tous les calculs qui en dépendent (moyenne 17,05, médiane 17,28…).'),
      ],
      visual: [V('bar-chart', { data: [{ label: 'C', n: 9 }, { label: 'M', n: 7 }, { label: 'V', n: 2 }, { label: 'D', n: 2 }], title: 'Distribution de l’état civil (n = 20)' }, 'Distribution reconstruite à partir de l’exemple du cours (diapo 11).')],
      interpretation: [T('La distribution résume 20 observations brutes en 4 nombres : on voit immédiatement que la modalité la plus fréquente est « célibataire ». C’est le principe de la statistique descriptive : résumer sans trahir.')],
      mistakes: [MIS([
        ['Classer le code postal ou le numéro de maillot comme variable quantitative.', 'Ce sont des nombres-étiquettes : aucune opération n’a de sens → qualitative nominale.'],
        ['Classer « le nombre de buts » comme continue.', 'On compte (valeurs isolées 0, 1, 2…) → discrète.'],
        ['Oublier qu’une variable ordinale est qualitative.', 'Une mention se classe, mais ce n’est pas un nombre : qualitative ordinale.'],
      ])],
      check: [CHK(qcm({ id: 'chk-a1-2', concepts: ['types-variables'], prompt: 'Le temps (en secondes) qu’un utilisateur passe sur une page web est une variable :', solution: 'On mesure une durée : quantitative continue.' }, [['Quantitative continue', true], ['Quantitative discrète', false, 'On ne compte pas, on mesure.', 'confuse-discret-continu'], ['Qualitative ordinale', false, 'C’est un nombre mesuré.', 'confuse-qualitatif-quantitatif']]))],
    },
  ),
  // ------------------------------------------------------------------ A2
  lesson(
    { id: 'a2-tableaux', chapterId: 'A2', title: 'Effectifs, fréquences et cumuls', origin: 'official', sources: [SD('diapos 16-23')], concepts: ['frequences', 'cumules'], minutes: 18, practice: ['g.freq', 'g.cumul', 'g.cumul-interpret'], validation: { generators: ['g.freq', 'g.cumul', 'g.cumul-interpret'], count: 6 } },
    {
      why: [T('« 15 étudiants ont eu la moyenne » ne veut rien dire sans savoir combien d’étudiants il y avait au total. Les **fréquences** rendent les résultats comparables (15 sur 20 ≠ 15 sur 200). Les **cumuls** répondent aux questions « combien au plus ? », « combien au moins ? » — par exemple : combien de clients ont attendu au plus 10 minutes ?')],
      intuition: [
        DJ('**Effectif** $n_i$ = ch7al men wa7d 3endo had la valeur (3adad). **Fréquence** $f_i$ = had l’3adad 9sem 3la total, ya3ni nisba (0,45 = 45 %).'),
        DJ('**Cumul croissant** $N^+$ : katjme3 men lfou9 l’te7t, kat9ra « **au plus** ». Ila $N^+ = 15$ l Primaire, ya3ni 15 wa7d 3endhom **au plus** primaire. **Cumul décroissant** $N^-$ : kat9ra « **au moins** » : $N^- = 35$ l Secondaire ya3ni 35 wa7d 3endhom **au moins** secondaire.'),
      ],
      definition: [
        DEF('Effectif', 'On appelle effectif de la modalité $x_i$ le nombre $n_i$ (nombre de fois de $x_i$) ; on rencontre aussi le terme de fréquence absolue.', 'official', SD('diapo 17')),
        DEF('Fréquence', 'Fréquence de la modalité ou valeur $x_i$ : $f_i = \\dfrac{n_i}{n}$ (fréquence relative). Le pourcentage est égal à $f_i \\times 100$.', 'official', SD('diapo 17')),
        DEF('Effectifs et fréquences cumulés', '$N_i = \\sum_{p=1}^i n_p$ et $F_i = \\sum_{p=1}^i f_p$. Croissants $N_i^+$, $F_i^+$ (« au plus – moins de ») ; décroissants $N_i^-$, $F_i^-$ (« au moins – plus de »).', 'official', SD('diapos 18, 20')),
      ],
      formula: [
        F({ title: 'Fréquence et cumuls', latex: 'f_i = \\frac{n_i}{n},\\qquad N_i^+ = \\sum_{p=1}^{i} n_p,\\qquad N_i^- = n - N_{i-1}^+,\\qquad \\sum_{i=1}^k n_i = n,\\quad \\sum_{i=1}^k f_i = 1', calculates: 'La part de chaque modalité et les effectifs « au plus / au moins ».', symbols: [{ sym: 'n_i', meaning: 'effectif de la i-ème modalité' }, { sym: 'n', meaning: 'effectif total' }, { sym: 'k', meaning: 'nombre de modalités' }, { sym: 'N_i^+, N_i^-', meaning: 'effectifs cumulés croissant et décroissant' }], when: 'Variables qualitatives **ordinales** et quantitatives (pas nominales pour les cumuls).', interpretation: '$F_i^+ = 0{,}58$ : 58 % des individus ont au plus la modalité $x_i$.', origin: 'official', source: SD('diapo 18') }),
      ],
      example: [
        EX({ title: 'Exemple du cours : dernier diplôme obtenu (n = 50)', statement: 'Sd : 4, P : 11, S : 14, T : 9, U : 12.', steps: ['Fréquences : $f_{Sd} = 4/50 = 0{,}08$ ; $f_P = 0{,}22$ ; $f_S = 0{,}28$ ; $f_T = 0{,}18$ ; $f_U = 0{,}24$.', '$N^+$ : 4 ; 4 + 11 = 15 ; 15 + 14 = 29 ; 29 + 9 = 38 ; 38 + 12 = 50.', '$N^-$ : 50 ; 50 − 4 = 46 ; 46 − 11 = 35 ; 35 − 14 = 21 ; 21 − 9 = 12.', '$F^+$ : 0,08 ; 0,30 ; 0,58 ; 0,76 ; 1. $F^-$ : 1 ; 0,92 ; 0,70 ; 0,42 ; 0,24.'], result: '15 personnes ont au plus un diplôme primaire ; 35 ont au moins un diplôme secondaire ; 58 % ont au plus un diplôme secondaire ; 70 % ont au moins un diplôme secondaire.', origin: 'official', source: SD('diapos 20-21') }),
        TBL(['$x_i$', '$n_i$', '$N_i^+$', '$N_i^-$', '$f_i$', '$F_i^+$', '$F_i^-$'], [['Sd', 4, 4, 50, '0,08', '0,08', '1'], ['P', 11, 15, 46, '0,22', '0,30', '0,92'], ['S', 14, 29, 35, '0,28', '0,58', '0,70'], ['T', 9, 38, 21, '0,18', '0,76', '0,42'], ['U', 12, 50, 12, '0,24', '1', '0,24']], 'Tableau statistique du cours (diapo 21).'),
      ],
      interpretation: [T('Le tableau répond directement à des questions concrètes de décision : « quelle part des clients a attendu au plus 10 minutes ? » ($F^+$) ou « combien de ménages ont au moins 4 personnes ? » ($N^-$).'), NOTE('source', 'Remarque du cours : on ne peut pas calculer les effectifs cumulés et les fréquences cumulées pour les variables qualitatives nominales.')],
      mistakes: [MIS([
        ['Lire $N^+$ comme « au moins ».', '$N^+$ (croissant) = « au plus » ; $N^-$ (décroissant) = « au moins ».'],
        ['Calculer $N_i^- = n - N_i^+$.', 'C’est $N_i^- = n - N_{i-1}^+$ : on garde la valeur $x_i$ elle-même.'],
        ['Cumuler une variable nominale (villes, couleurs).', 'Pas d’ordre → pas de cumul.'],
      ])],
      check: [CHK(numeric({ id: 'chk-a2', concepts: ['cumules'], origin: 'official', source: SD('diapo 22'), prompt: 'Ménages (cours) : valeurs 1, 2, 3, 4, 5, 6, 8 avec effectifs 5, 9, 15, 10, 6, 3, 2. Donner $N^-$ pour la valeur 4.', solution: '$N^-_4 = n - N^+_3 = 50 - 29 = 21$ : 21 ménages ont au moins 4 personnes.' }, { value: 21, tolerance: 0, traps: [{ value: 39, tolerance: 0, errorTag: 'cumul-direction', feedback: '39 est $N^+$ (au plus 4).' }, { value: 11, tolerance: 0, errorTag: 'cumul-direction', feedback: 'Il faut garder la valeur 4 : $N_i^- = n - N_{i-1}^+$.' }] }))],
    },
  ),
  // ------------------------------------------------------------------ A3
  lesson(
    { id: 'a3-graph-qual-discret', chapterId: 'A3', title: 'Graphiques : caractère qualitatif et variable discrète', origin: 'official', sources: [SD('diapos 24-34')], concepts: ['graphiques', 'fonction-repartition-emp'], minutes: 14, practice: ['g.graph-choice', 'g.pie-angle', 'g.step-cdf'], validation: { generators: ['g.graph-choice', 'g.pie-angle', 'g.step-cdf'], count: 6 } },
    {
      why: [T('Un tableau de 50 lignes ne « parle » pas ; un graphique montre en une seconde l’allure générale de la distribution. Mais chaque graphique est spécifique à un type de variable : un mauvais choix de graphique trompe le lecteur (et l’examinateur).')],
      intuition: [DJ('Ila l’variable qualitative (ville, état civil) : diagramme en **bâtons**, en **barres**, wla **circulaire** (camembert). Ila discrète (3adad dyal l’wlad) : **bâtons**, w l’fréquences cumulées katwelli **escalier** (dorouj) : tab9a tal l’valeur jaya, men ba3d katnoz.')],
      definition: [
        DEF('Caractère qualitatif', 'Diagramme en bâtons : à chaque modalité $x_i$, on associe un bâton de longueur proportionnelle à $n_i$ ou $f_i$. Diagramme en barres : même principe. Diagramme circulaire : à chaque modalité on associe un angle $\\alpha_i = f_i \\times 360$.', 'official', SD('diapo 25')),
        DEF('Variable quantitative discrète', 'Deux représentations : l’une des effectifs (ou fréquences) — diagramme en bâtons —, l’autre des effectifs cumulés (ou fréquences cumulées), qui ne sont que la fonction de répartition F(x). Les courbes cumulatives dans le cas discret sont en escalier.', 'official', SD('diapo 26')),
      ],
      formula: [
        F({ title: 'Angle d’un secteur', latex: '\\alpha_i = f_i \\times 360°', calculates: 'L’angle du secteur associé à la modalité $x_i$.', symbols: [{ sym: 'f_i', meaning: 'fréquence de la modalité' }], when: 'Diagramme circulaire (variable qualitative).', origin: 'official', source: SD('diapo 25') }),
        F({ title: 'Fonction de répartition (discret)', latex: 'F(x) = \\begin{cases} 0 & x < x_1\\\\ f_1 + \\dots + f_i & x_i \\le x < x_{i+1}\\\\ 1 & x \\ge x_k\\end{cases}', calculates: 'La proportion d’individus dont la valeur est ≤ x.', symbols: [{ sym: 'x_i', meaning: 'valeurs classées par ordre croissant' }, { sym: 'f_i', meaning: 'fréquences' }], when: 'Variable quantitative discrète.', interpretation: 'F est constante entre deux valeurs et fait un saut de hauteur $f_i$ en $x_i$.', origin: 'official', source: SD('diapo 26') }),
      ],
      example: [EX({ title: 'Angles du diagramme circulaire de l’état civil', statement: 'C : 0,45 ; M : 0,35 ; V : 0,10 ; D : 0,10.', steps: ['$\\alpha_C = 0{,}45\\times360 = 162°$', '$\\alpha_M = 0{,}35\\times360 = 126°$', '$\\alpha_V = \\alpha_D = 0{,}10\\times360 = 36°$', 'Vérification : 162 + 126 + 36 + 36 = 360°.'], result: 'Le secteur « célibataire » occupe 162°, presque la moitié du disque.', origin: 'official', source: SD('diapos 28-29') })],
      visual: [
        V('pie-chart', { data: [{ label: 'C', n: 9 }, { label: 'M', n: 7 }, { label: 'V', n: 2 }, { label: 'D', n: 2 }] }, 'Figure 1 du cours (diagramme en secteurs), reconstruite.'),
        V('bar-chart', { data: [1, 2, 3, 4, 5, 6, 8].map((v, i) => ({ label: String(v), n: [5, 9, 15, 10, 6, 3, 2][i] })), title: 'Nombre de personnes par ménage', sticks: true }, 'Figure 3 : diagramme en bâtons (variable discrète).'),
        V('cumulative-curve', { kind: 'discrete', values: [1, 2, 3, 4, 5, 6, 8], counts: [5, 9, 15, 10, 6, 3, 2] }, 'Figure 4 : fonction de répartition en escalier.'),
      ],
      interpretation: [T('Sur la fonction de répartition des ménages, on lit par exemple F(3,5) = 0,58 : 58 % des ménages comptent au plus 3 personnes.')],
      mistakes: [MIS([['Relier les points de la fonction de répartition discrète par des segments.', 'Discret = escalier ; seul le cas continu relie les points.'], ['Tracer un histogramme pour une variable qualitative.', 'Histogramme = variable continue en classes.'], ['Utiliser le pourcentage comme angle.', 'Angle = $f_i \\times 360$, pas $f_i \\times 100$.']])],
      check: [CHK(numeric({ id: 'chk-a3-1', concepts: ['graphiques'], prompt: 'Une modalité a une fréquence de 0,25. Angle dans le diagramme circulaire (en degrés) ?', solution: '$0{,}25 \\times 360 = 90°$.' }, { value: 90, tolerance: 0.01, traps: [{ value: 25, tolerance: 0.01, errorTag: 'pie-angle', feedback: 'C’est le pourcentage.' }] }))],
    },
  ),
  lesson(
    { id: 'a3-graph-continu', chapterId: 'A3', title: 'Histogramme et courbe cumulative (variable continue)', origin: 'official', sources: [SD('diapos 27, 35-37')], concepts: ['histogramme'], minutes: 14, practice: ['g.hist-height', 'g.hist-read', 'g.graph-choice'], validation: { generators: ['g.hist-height', 'g.hist-read', 'g.graph-choice'], count: 5 } },
    {
      why: [T('Pour une variable continue (temps, poids, revenu), les valeurs sont presque toutes différentes : on les regroupe en classes. L’histogramme montre où se concentrent les données ; c’est aussi le graphique de base pour vérifier la forme d’une distribution avant d’appliquer un modèle (normalité, asymétrie).')],
      intuition: [DJ('L’histogramme rectangles mlas9in b3dhom. Ila ga3 les classes 3endhom nafs l’3ord (amplitude), l’3olou = l’effectif. Walakin ila kayna classe 3ridha double, khassek t9sem l’3olou 3la 2, sinon ghadi tban kbira bzaf b la ma3na. L’**aire** dyal rectangle hiya li katmathel l’effectif.')],
      definition: [
        DEF('Histogramme', 'Cas d’amplitudes égales : en abscisse l’amplitude des classes, en ordonnée les fréquences (ou effectifs). Cas d’amplitudes inégales : on corrige, $f_i^c = f_i \\dfrac{a_0}{a_i}$ (ou $n_i^c = n_i\\dfrac{a_0}{a_i}$) est la hauteur du rectangle, $a_0$ étant la plus petite amplitude commune.', 'official', SD('diapo 27')),
        DEF('Courbe cumulative (continu)', 'Les courbes cumulatives sont continues : on relie les points extrêmes de chaque classe par un segment de droite.', 'official', SD('diapo 27')),
        DEF('Boîte à moustaches (complément)', 'Graphique résumant $x_{min}$, $Q_1$, $M_e$, $Q_3$, $x_{max}$. Non présent dans le cours ; utile pour comparer des distributions et repérer des valeurs extrêmes.', 'supplementary'),
      ],
      formula: [F({ title: 'Hauteur corrigée', latex: 'n_i^c = n_i\\,\\frac{a_0}{a_i}', calculates: 'La hauteur du rectangle quand les amplitudes sont inégales.', symbols: [{ sym: 'n_i', meaning: 'effectif de la classe' }, { sym: 'a_i', meaning: 'amplitude de la classe' }, { sym: 'a_0', meaning: 'plus petite amplitude commune' }], when: 'Histogramme à classes d’amplitudes inégales.', origin: 'official', source: SD('diapo 27') })],
      example: [EX({ title: 'Histogramme des quantités de lait (amplitudes égales)', statement: '[10;13[ : 5 ; [13;16[ : 2 ; [16;19[ : 7 ; [19;22[ : 3 ; [22;25[ : 3.', steps: ['Toutes les amplitudes valent 3 : pas de correction.', 'Rectangle le plus haut : [16;19[ (7 jours).', 'Fréquences cumulées : 0,25 ; 0,35 ; 0,70 ; 0,85 ; 1, placées aux bornes supérieures 13, 16, 19, 22, 25.'], result: 'La classe modale est [16;19[ ; la courbe cumulative passe par (10 ; 0), (13 ; 0,25), (16 ; 0,35), (19 ; 0,70), (22 ; 0,85), (25 ; 1).', origin: 'official', source: SD('diapos 35-37') })],
      visual: [
        V('histogram', { classes: laitClasses, showCorrection: true }, 'Figure 5 du cours (histogramme des effectifs), reconstruite. Activez « amplitudes inégales » pour voir la correction.'),
        V('cumulative-curve', { kind: 'continuous', classes: laitClasses }, 'Figure 6 : fonction de répartition d’une distribution groupée.'),
        V('box-plot', {}, 'Complément : boîte à moustaches (non traitée dans le cours).'),
      ],
      interpretation: [T('L’histogramme du lait montre une concentration des ventes entre 16 et 19 litres, avec des jours de faibles ventes (10-13 L) assez nombreux : la distribution n’est pas symétrique.')],
      mistakes: [MIS([['Garder la hauteur $n_i$ quand une classe est deux fois plus large.', 'Corriger : $n_i a_0/a_i$, sinon la classe large est surreprésentée.'], ['Laisser des espaces entre les rectangles.', 'Les classes sont contiguës : rectangles accolés (sinon c’est un diagramme en barres).'], ['Placer les fréquences cumulées au centre des classes.', 'On les place à la borne supérieure de chaque classe.']])],
      check: [CHK(numeric({ id: 'chk-a3-2', concepts: ['histogramme'], prompt: 'Classes : [0;10[ (n = 12) et [10;30[ (n = 20), $a_0 = 10$. Hauteur corrigée de la classe [10;30[ ?', solution: '$20 \\times 10/20 = 10$.' }, { value: 10, tolerance: 0.01, traps: [{ value: 20, tolerance: 0, errorTag: 'hist-unequal-width', feedback: 'Il faut corriger par $a_0/a_i$.' }] }))],
    },
  ),
  // ------------------------------------------------------------------ A4
  lesson(
    { id: 'a4-mode', chapterId: 'A4', title: 'Le mode', origin: 'official', sources: [SD('diapos 39-41')], concepts: ['mode'], minutes: 10, practice: ['g.mode-discrete', 'g.mode-grouped', 'g.hist-read'], validation: { generators: ['g.mode-discrete', 'g.mode-grouped'], count: 5 } },
    {
      why: [T('Quelle taille de chaussure un magasin doit-il commander en plus grande quantité ? Quelle offre mobile est la plus choisie ? Le mode répond à « quelle valeur est la plus fréquente ? » — et c’est le seul indicateur de position utilisable pour une variable nominale.')],
      intuition: [DJ('L’mode howa la valeur li **katerja3 ktar** : li 3endha akbar effectif. F l’état civil, l’mode = célibataire (9 n3as). F classes, kanl9aw **la classe modale** (akbar effectif), w men ba3d kanst3mlo formule bach n7ddo l’mode b précision.')],
      definition: [DEF('Mode', 'Valeur la plus fréquente, valeur distincte correspondant au plus grand effectif. Calculable pour tous les types de variables ; pas nécessairement unique. Pour une variable continue découpée en classes, on définit une classe modale.', 'official', SD('diapo 39'))],
      formula: [F({ title: 'Mode d’une distribution groupée', latex: 'M_o = x_i + a_i\\,\\frac{n_i - n_{i-1}}{(n_i - n_{i-1}) + (n_i - n_{i+1})}', calculates: 'La position du mode à l’intérieur de la classe modale.', symbols: [{ sym: '[x_i ; x_{i+1}[', meaning: 'classe modale' }, { sym: 'a_i', meaning: 'amplitude de la classe modale' }, { sym: 'n_i', meaning: 'effectif de la classe modale' }, { sym: 'n_{i-1}, n_{i+1}', meaning: 'effectifs des classes précédente et suivante' }], when: 'Variable continue regroupée en classes d’amplitudes égales.', interpretation: 'Le mode est attiré vers la classe voisine la plus chargée.', origin: 'official', source: SD('diapos 40-41') })],
      example: [EX({ title: 'Mode des quantités de lait', statement: 'Classe modale [16;19[ : $n_i = 7$, $n_{i-1} = 2$, $n_{i+1} = 3$, $a_i = 3$, $x_i = 16$.', steps: ['$n_i - n_{i-1} = 7 - 2 = 5$', '$n_i - n_{i+1} = 7 - 3 = 4$', '$M_o = 16 + 3\\times\\dfrac{5}{5+4} = 16 + \\dfrac{15}{9} = 16 + 1{,}6667$'], result: '$M_o = 17{,}666…$ Le cours affiche 17,66 (troncature) ; en arrondi : 17,67 L.', origin: 'official', source: SD('diapo 41') }), NOTE('warning', 'Précision de calcul : 15/9 = 1,6666… L’application affiche 17,67 (arrondi au centième) et signale la valeur 17,66 du cours (troncature).')],
      visual: [V('histogram', { classes: laitClasses, highlightMode: true }, 'La classe modale est le rectangle le plus haut.')],
      interpretation: [T('Le jour « typique » de vente se situe autour de 17,7 litres. Remarque du cours : le mode n’est pas affecté par les valeurs extrêmes ; une série peut n’avoir aucun mode ou en avoir plusieurs.')],
      mistakes: [MIS([['Donner l’effectif maximal (7) comme mode.', 'Le mode est une VALEUR (17,67 L), pas un effectif.'], ['Prendre le centre de la classe modale (17,5).', 'C’est une approximation ; l’examen attend la formule.']])],
      check: [CHK(qcm({ id: 'chk-a4-1', concepts: ['mode'], prompt: 'Diplômes (Sd : 4, P : 11, S : 14, T : 9, U : 12). Mode ?', solution: 'Plus grand effectif : S (14). ⚠ Le cours (diapo 39) indique « T » : c’est une coquille, le plus grand effectif est 14 pour S.' }, [['S (secondaire)', true], ['T (technicien)', false, 'L’effectif de T est 9.', 'mode-confusion'], ['14', false, 'C’est l’effectif, pas la modalité.', 'mode-confusion']]))],
    },
  ),
  lesson(
    { id: 'a4-moyenne', chapterId: 'A4', title: 'La moyenne arithmétique', origin: 'official', sources: [SD('diapos 42-44')], concepts: ['moyenne'], minutes: 14, practice: ['g.mean-simple', 'g.mean-weighted', 'g.mean-grouped'], validation: { generators: ['g.mean-simple', 'g.mean-weighted', 'g.mean-grouped'], count: 6 } },
    {
      why: [T('La moyenne est l’indicateur le plus utilisé (note moyenne, salaire moyen, panier moyen) et c’est le paramètre central de l’inférence : estimer µ, construire un IC de µ, tester µ. Il faut savoir la calculer dans les trois situations du cours : série, distribution, classes.')],
      intuition: [DJ('L’moyenne = njem3o ga3 les valeurs w n9esmo 3la 3adadhom : ila ga3 kano 3endhom nafs l’valeur, ch7al ghadi tkoun ? Ila 3endek distribution (valeur + effectif), kol valeur kat7seb $n_i$ n3as : ya3ni moyenne **pondérée**. W f classes, kanakhdo **centre** dyal kol classe.')],
      definition: [DEF('Moyenne arithmétique', 'Définie uniquement pour une variable quantitative : somme des valeurs observées divisée par leur nombre, notée $\\bar x$. Le cours utilise uniquement la moyenne arithmétique, simple ou pondérée.', 'official', SD('diapo 42'))],
      formula: [
        F({ title: 'Moyenne simple (série)', latex: '\\bar x = \\frac{1}{n}\\sum_{i=1}^{n} x_i', calculates: 'Le centre de gravité de la série.', symbols: [{ sym: 'x_i', meaning: 'i-ème observation' }, { sym: 'n', meaning: 'nombre d’observations' }], when: 'Données brutes (série statistique).', origin: 'official', source: SD('diapo 42') }),
        F({ title: 'Moyenne pondérée (distribution)', latex: '\\bar x = \\frac{1}{n}\\sum_{i=1}^{k} n_i x_i', calculates: 'La même moyenne, calculée à partir du tableau des effectifs.', symbols: [{ sym: 'n_i', meaning: 'effectif de la valeur $x_i$' }, { sym: 'k', meaning: 'nombre de valeurs distinctes' }], when: 'Distribution statistique (variable discrète).', origin: 'official', source: SD('diapo 43') }),
        F({ title: 'Moyenne d’une distribution groupée', latex: '\\bar x = \\frac{1}{n}\\sum_{i=1}^{k} n_i c_i,\\qquad c_i = \\frac{x_i + x_{i+1}}{2}', calculates: 'Une approximation de la moyenne, chaque classe étant représentée par son centre.', symbols: [{ sym: 'c_i', meaning: 'centre de la classe i' }, { sym: 'k', meaning: 'nombre de classes' }], when: 'Variable continue regroupée en classes.', assumptions: 'On suppose les valeurs réparties uniformément dans chaque classe : le résultat est une **approximation** de la moyenne des données brutes.', origin: 'official', source: SD('diapo 44') }),
      ],
      example: [
        EX({ title: 'Nombre d’enfants de 8 familles', statement: '$S = \\{0, 0, 1, 1, 1, 2, 3, 4\\}$.', steps: ['Simple : $\\bar x = \\frac18(0+0+1+1+1+2+3+4) = \\frac{12}{8} = 1{,}5$.', 'Pondérée : valeurs 0, 1, 2, 3, 4 d’effectifs 2, 3, 1, 1, 1.', '$\\bar x = \\frac18(2\\times0 + 3\\times1 + 1\\times2 + 1\\times3 + 1\\times4) = \\frac{12}8 = 1{,}5$.'], result: 'Les deux méthodes donnent 1,5 enfant par famille.', origin: 'official', source: SD('diapos 42-43') }),
        EX({ title: 'Quantités de lait (classes)', statement: 'Centres : 11,5 ; 14,5 ; 17,5 ; 20,5 ; 23,5 avec effectifs 5, 2, 7, 3, 3.', steps: ['$n_i c_i$ : 57,5 ; 29 ; 122,5 ; 61,5 ; 70,5.', 'Somme : 57,5 + 29 + 122,5 + 61,5 + 70,5 = 341.', '$\\bar x = 341 / 20 = 17{,}05$.'], result: '$\\bar x = 17{,}05$ litres par jour.', origin: 'official', source: SD('diapo 44') }),
      ],
      visual: [V('descriptive-explorer', { preset: 'notes' }, 'Ajoutez une valeur extrême et observez la moyenne se déplacer (et pas la médiane).')],
      interpretation: [T('Le laitier vend en moyenne 17,05 L par jour, soit environ 341 L sur 20 jours. Remarque du cours : **la moyenne est affectée par les valeurs extrêmes** — un seul salaire de PDG fait exploser le salaire moyen d’une entreprise.')],
      mistakes: [MIS([['Faire la moyenne des valeurs distinctes sans pondérer.', 'Chaque valeur compte $n_i$ fois.'], ['Utiliser la borne inférieure de la classe.', 'On utilise le centre $c_i$.'], ['Présenter la moyenne groupée comme exacte.', 'C’est une approximation (hypothèse de répartition uniforme dans les classes).']])],
      check: [CHK(numeric({ id: 'chk-a4-2', concepts: ['moyenne'], prompt: 'Valeurs 10, 12, 15 avec effectifs 3, 5, 2. Moyenne ?', solution: '$\\frac{3\\times10+5\\times12+2\\times15}{10} = \\frac{120}{10} = 12$.' }, { value: 12, tolerance: 0.01, traps: [{ value: 37 / 3, tolerance: 0.01, errorTag: 'mean-unweighted', feedback: 'Il faut pondérer par les effectifs.' }] }))],
    },
  ),
  lesson(
    { id: 'a4-mediane-quartiles', chapterId: 'A4', title: 'Médiane et quartiles', origin: 'official', sources: [SD('diapos 45-58')], concepts: ['mediane', 'quartiles'], minutes: 22, practice: ['g.median', 'g.quartiles', 'g.grouped-median'], validation: { generators: ['g.median', 'g.quartiles', 'g.grouped-median'], count: 6 } },
    {
      why: [T('Le salaire médian au Maroc dit plus sur le « salarié typique » que le salaire moyen, tiré vers le haut par quelques très hauts revenus. La médiane et les quartiles découpent la population en parts égales et résistent aux valeurs extrêmes.')],
      intuition: [DJ('**Médiane** = la valeur li f lwest : 50 % te7tha w 50 % fou9ha, b chart tkoun la série **mrattba**. **Quartiles** = kan9esmo l’population l 4 dyal l’ajza2 : $Q_1$ (25 % te7to), $Q_2$ = médiane, $Q_3$ (75 % te7to).')],
      definition: [
        DEF('Médiane (discret)', 'On classe les unités par ordre croissant. Si $n = 2k$ est pair : $M_e = \\dfrac{x_{(k)} + x_{(k+1)}}{2}$. Si n est impair : $M_e = x_{(\\frac{n+1}{2})}$.', 'official', SD('diapos 45-47')),
        DEF('Médiane (continu)', 'On cherche la classe où la fréquence cumulée croissante atteint 0,5 (classe médiane $[x_i ; x_{i+1}[$) et $M_e = x_i + a_i\\dfrac{0{,}5 - F(x_i)}{F(x_{i+1}) - F(x_i)}$.', 'official', SD('diapo 48')),
        DEF('Quartiles', 'Valeurs qui partagent l’effectif total en quatre parties égales : $Q_1$, $Q_2 = M_e$, $Q_3$.', 'official', SD('diapo 50')),
      ],
      formula: [
        F({ title: 'Quartiles d’une série (règle du cours)', latex: '\\begin{array}{l|l|l|l} n & Q_1 & Q_2 & Q_3\\\\\\hline 4p & \\frac{x_{(p)}+x_{(p+1)}}2 & \\frac{x_{(2p)}+x_{(2p+1)}}2 & \\frac{x_{(3p)}+x_{(3p+1)}}2\\\\ 4p+1 & \\frac{x_{(p)}+x_{(p+1)}}2 & x_{(2p+1)} & \\frac{x_{(3p+1)}+x_{(3p+2)}}2\\\\ 4p+2 & x_{(p+1)} & \\frac{x_{(2p+1)}+x_{(2p+2)}}2 & x_{(3p+2)}\\\\ 4p+3 & x_{(p+1)} & x_{(2p+2)} & x_{(3p+3)}\\end{array}', calculates: 'Les trois quartiles d’une série classée.', symbols: [{ sym: 'x_{(i)}', meaning: 'i-ème valeur de la série classée par ordre croissant' }, { sym: 'p', meaning: 'quotient de la division de n par 4' }], when: 'Variable discrète / série brute.', assumptions: 'D’autres conventions existent (logiciels : interpolation). À l’examen, utilisez celle du cours.', origin: 'official', source: SD('diapo 51') }),
        F({ title: 'Quantile d’ordre p (classes)', latex: 'Q_p = x_i + a_i\\,\\frac{p - F(x_i)}{F(x_{i+1}) - F(x_i)}', calculates: 'La valeur sous laquelle se trouve une proportion p de la population.', symbols: [{ sym: '[x_i ; x_{i+1}[', meaning: 'classe contenant p dans les F cumulées' }, { sym: 'F(x_i)', meaning: 'fréquence cumulée à la borne inférieure' }, { sym: 'a_i', meaning: 'amplitude de la classe' }], when: 'Variable continue regroupée ; p = 0,25 ($Q_1$), 0,5 ($M_e$), 0,75 ($Q_3$).', interpretation: 'Interpolation linéaire : on suppose les valeurs uniformément réparties dans la classe.', origin: 'official', source: SD('diapo 55') }),
      ],
      example: [
        EX({ title: 'Médiane discrète (n pair)', statement: '$S = \\{0, 1, 1, 2, 4, 2, 3, 4, 5, 2\\}$.', steps: ['Série classée : 0, 1, 1, 2, 2, 2, 3, 4, 4, 5.', 'n = 10 = 2 × 5, donc k = 5.', '$M_e = \\frac{x_{(5)} + x_{(6)}}2 = \\frac{2+2}2 = 2$.'], result: '$M_e = 2$.', origin: 'official', source: SD('diapo 46') }),
        EX({ title: 'Quartiles discrets (n = 20 = 4 × 5)', statement: '$S = \\{4, 0, 1, 1, 2, 2, 2, 3, 3, 4, 2, 3, 4, 5, 2, 1, 3, 3, 4, 5\\}$, p = 5.', steps: ['Série classée : 0, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5.', '$Q_1 = \\frac{x_{(5)} + x_{(6)}}2 = \\frac{2+2}2 = 2$.', '$Q_2 = \\frac{x_{(10)} + x_{(11)}}2 = \\frac{3+3}2 = 3$.', '$Q_3 = \\frac{x_{(15)} + x_{(16)}}2 = \\frac{4+4}2 = 4$.'], result: '$Q_1 = 2$, $Q_2 = 3$, $Q_3 = 4$.', origin: 'official', source: SD('diapos 52-54') }),
        EX({ title: 'Médiane et quartiles du lait (classes)', statement: '$F^+$ : 0,25 ; 0,35 ; 0,70 ; 0,85 ; 1.', steps: ['$M_e$ : 0,5 est entre 0,35 et 0,70 → classe [16;19[ : $M_e = 16 + 3\\frac{0{,}5 - 0{,}35}{0{,}70 - 0{,}35} = 16 + 3\\times0{,}4286 = 17{,}2857$.', '$Q_1$ : 0,25 tombe exactement à la fin de [10;13[ : $Q_1 = 10 + 3\\frac{0{,}25 - 0}{0{,}25 - 0} = 13$.', '$Q_3$ : 0,75 entre 0,70 et 0,85 → [19;22[ : $Q_3 = 19 + 3\\frac{0{,}75-0{,}70}{0{,}85-0{,}70} = 19 + 1 = 20$.'], result: '$M_e \\approx 17{,}28$ L ; $Q_1 = 13$ L ; $Q_3 = 20$ L.', origin: 'official', source: SD('diapos 49, 57-58') }),
      ],
      visual: [V('cumulative-curve', { kind: 'continuous', classes: laitClasses, showQuantiles: true }, 'Lecture graphique de $Q_1$, $M_e$ et $Q_3$ sur la courbe cumulative.')],
      interpretation: [T('La moitié des jours, le laitier vend moins de 17,28 L ; un quart des jours, moins de 13 L ; un quart des jours, plus de 20 L. Remarque du cours : la médiane n’est pas affectée par les valeurs extrêmes.')],
      mistakes: [MIS([['Prendre la valeur du milieu sans classer la série.', 'Toujours classer d’abord par ordre croissant.'], ['Confondre le rang et la valeur (« la médiane est 5,5 » pour n = 10).', '5,5 est un rang ; la médiane est la valeur à ce rang.'], ['Utiliser les effectifs au lieu des fréquences cumulées dans la formule continue.', 'La formule utilise $F(x_i)$ et $F(x_{i+1})$.']])],
      check: [CHK(numeric({ id: 'chk-a4-3', concepts: ['mediane'], origin: 'official', source: SD('diapo 47'), prompt: 'Série $\\{0, 1, 3, 4, 2, 3, 4, 5, 2\\}$. Médiane ?', solution: 'Classée : 0, 1, 2, 2, 3, 3, 4, 4, 5 ; n = 9 impair : $M_e = x_{(5)} = 3$.' }, { value: 3, tolerance: 0, traps: [{ value: 2, tolerance: 0, errorTag: 'median-unsorted', feedback: 'Classez d’abord la série.' }] }))],
    },
  ),
  lesson(
    { id: 'a4-dispersion', chapterId: 'A4', title: 'Indicateurs de dispersion', origin: 'official', sources: [SD('diapos 59-64')], concepts: ['etendue-iiq', 'variance', 'ecart-type', 'cv', 'ecart-absolu'], minutes: 22, practice: ['g.range-iqr', 'g.variance', 'g.std-vs-var', 'g.cv', 'g.mad', 'g.var-formula'], validation: { generators: ['g.range-iqr', 'g.variance', 'g.std-vs-var', 'g.cv', 'g.mad'], count: 7 } },
    {
      why: [T('Deux classes ont 12 de moyenne : dans l’une, tout le monde a entre 11 et 13 ; dans l’autre, la moitié a 6 et l’autre 18. Les indicateurs de dispersion mesurent cet écart. L’écart-type sera ensuite partout en inférence : erreur-type $\\sigma/\\sqrt n$, IC, tests.')],
      intuition: [DJ('**Étendue** = akbar valeur na9s sghar valeur (sahla walakin kat7ma9 b valeur wa7da chadda). **IIQ** = $Q_3 - Q_1$ : l’3ord dyal 50 % li f lwest. **Variance** = moyenne dyal les carrés dyal les écarts 3la l’moyenne. **Écart-type** = racine dyal variance, bach nrej3o l’nafs l’unité (DH machi DH²). **CV** = écart-type 9sem 3la moyenne, b l’pourcentage, bach nqarno 7wayej 3endhom units mkhtalfin.')],
      definition: [
        DEF('Étendue', '$E = x_{max} - x_{min}$ ; mesure la dispersion, sensible aux valeurs extrêmes.', 'official', SD('diapo 59')),
        DEF('Intervalle interquartile', '$IIQ = Q_3 - Q_1$ ; mesure la dispersion en se concentrant autour de la médiane, il élimine les valeurs extrêmes.', 'official', SD('diapo 60')),
        DEF('Variance', 'Somme des carrés des écarts à la moyenne divisée par le nombre d’observations. Plus elle est élevée, plus la dispersion autour de la moyenne est élevée. Elle sert à calculer l’écart-type et le coefficient de variation.', 'official', SD('diapo 61')),
        DEF('Écart-type', '$\\sigma_x = \\sqrt{V(x)}$. Faible : valeurs assez centrées ; élevé : valeurs assez dispersées.', 'official', SD('diapo 62')),
        DEF('Coefficient de variation', '$CV_x = \\dfrac{\\sigma_x}{\\bar x}\\times100$, toujours en pourcentage ; dispersion relative à la moyenne ; permet de comparer des séries exprimées en unités différentes.', 'official', SD('diapo 63')),
      ],
      formula: [
        F({ title: 'Variance (trois cas du cours)', latex: 'V(x) = \\frac1n\\sum_{i=1}^n (x_i-\\bar x)^2 \\quad;\\quad V(x) = \\frac1n\\sum_{i=1}^k n_i(x_i-\\bar x)^2 \\quad;\\quad V(x) = \\frac1n\\sum_{i=1}^k n_i(c_i - \\bar x)^2', calculates: 'La moyenne des carrés des écarts à la moyenne (simple, pondérée, groupée).', symbols: [{ sym: 'x_i', meaning: 'valeurs (ou $c_i$ centres de classes)' }, { sym: '\\bar x', meaning: 'moyenne' }, { sym: 'n_i', meaning: 'effectifs' }], when: 'Décrire la dispersion d’une série observée.', assumptions: 'Dénominateur **n** (statistique descriptive). En estimation (étape C), on utilisera la variance corrigée de dénominateur n − 1.', interpretation: 'Unité au carré : on interprète plutôt l’écart-type.', origin: 'official', source: SD('diapo 61') }),
        F({ title: 'Écart absolu moyen', latex: 'e_{moy} = \\frac1n\\sum_{i=1}^n|x_i - \\bar x| \\quad;\\quad e_{moy} = \\frac1n\\sum_{i=1}^k n_i|x_i-\\bar x| \\quad;\\quad e_{moy} = \\frac1n\\sum_{i=1}^k n_i|c_i - \\bar x|', calculates: 'L’écart moyen (en valeur absolue) à la moyenne.', symbols: [{ sym: '|x_i - \\bar x|', meaning: 'distance de l’observation à la moyenne' }], when: 'Mesure de dispersion dans l’unité des données, moins sensible aux extrêmes que la variance.', origin: 'official', source: SD('diapo 64') }),
      ],
      example: [EX({ title: 'Dispersion des buts d’un attaquant', statement: 'Buts sur 8 saisons : 2, 4, 4, 4, 5, 5, 7, 9.', steps: ['$\\bar x = 40/8 = 5$.', 'Écarts : −3, −1, −1, −1, 0, 0, 2, 4 ; carrés : 9, 1, 1, 1, 0, 0, 4, 16 (somme 32).', '$V(x) = 32/8 = 4$ ; $\\sigma_x = \\sqrt4 = 2$ buts.', '$CV = 2/5\\times100 = 40\\,\\%$ ; $E = 9 - 2 = 7$.', 'Écarts absolus : 3, 1, 1, 1, 0, 0, 2, 4 (somme 12) : $e_{moy} = 12/8 = 1{,}5$.'], result: 'σ = 2 buts : en moyenne, une saison s’écarte d’environ 2 buts de la moyenne de 5.', origin: 'supplementary' })],
      visual: [V('dispersion-compare', {}, 'Faites varier la dispersion de deux séries de même moyenne.')],
      interpretation: [T('Un CV de 40 % indique une forte irrégularité de l’attaquant. Pour comparer sa régularité à celle d’un gardien (arrêts par match), on comparera les CV, pas les écarts-types.')],
      mistakes: [MIS([['Donner σ quand on demande V (ou l’inverse).', 'σ = √V ; V en unité², σ dans l’unité des données.'], ['Diviser par n − 1 en statistique descriptive.', 'Le cours divise par n ; n − 1 sert à l’estimation (variance corrigée).'], ['Comparer les écarts-types de séries d’unités différentes.', 'Utiliser le CV.']])],
      check: [CHK(numeric({ id: 'chk-a4-4', concepts: ['variance'], prompt: 'Série 1, 3, 5. Variance (cours, dénominateur n) ? (2 décimales)', solution: '$\\bar x = 3$, carrés des écarts : 4, 0, 4 → $V = 8/3 \\approx 2{,}67$.' }, { value: 8 / 3, tolerance: 0.006, traps: [{ value: 4, tolerance: 0.001, errorTag: 'variance-n-vs-n1', feedback: 'Vous avez divisé par n − 1 = 2.' }, { value: Math.sqrt(8 / 3), tolerance: 0.006, errorTag: 'variance-std-confusion', feedback: 'C’est l’écart-type.' }] }))],
    },
  ),
  // ------------------------------------------------------------------ A5
  lesson(
    { id: 'a5-dispersion-sens', chapterId: 'A5', title: 'Pourquoi la moyenne ne suffit pas', origin: 'supplementary', sources: [], concepts: ['dispersion-sens'], minutes: 12, practice: ['g.compare-dispersion', 'g.std-interpret', 'g.cv'], validation: { generators: ['g.compare-dispersion', 'g.std-interpret', 'g.cv'], count: 5 } },
    {
      why: [T('« Un statisticien a la tête dans le four et les pieds dans le congélateur : en moyenne, il se sent bien. » La moyenne seule cache la variabilité. Or toute l’inférence statistique repose sur la variabilité : c’est elle qui fait qu’un échantillon ne donne jamais exactement la valeur de la population.')],
      intuition: [DJ('Joj livreurs 3endhom nafs l’moyenne dyal l’wa9t : 30 min. Walakin l’awel dima bin 28 w 32 min, w tani mrra 10 min w mrra 50 min. Chkoun ghadi tkhtar ? L’awel ! 7it **l’écart-type** dyalo sghir : howa regulier. Hadchi 3lach dima khassna moyenne + indicateur de dispersion.')],
      definition: [DEF('Variabilité', 'Tendance des observations à différer les unes des autres. Elle se mesure par les indicateurs de dispersion (étendue, IIQ, variance, écart-type, CV) et constitue la source des fluctuations d’échantillonnage.', 'supplementary'), DEF('Effet d’une transformation linéaire', 'Si $y_i = a x_i + b$ : $\\bar y = a\\bar x + b$, $V(y) = a^2V(x)$, $\\sigma_y = |a|\\sigma_x$. Ajouter une constante ne change pas la dispersion.', 'supplementary')],
      example: [EX({ title: 'Deux livreurs, même moyenne', statement: 'Livreur A : 28, 30, 31, 29, 32 min. Livreur B : 10, 50, 20, 45, 25 min.', steps: ['$\\bar x_A = 150/5 = 30$ ; $\\bar x_B = 150/5 = 30$.', 'A : carrés des écarts 4, 0, 1, 1, 4 → $V_A = 10/5 = 2$, $\\sigma_A \\approx 1{,}41$ min.', 'B : carrés 400, 400, 100, 225, 25 → $V_B = 1150/5 = 230$, $\\sigma_B \\approx 15{,}17$ min.'], result: 'Même moyenne, mais B est plus de 10 fois plus irrégulier.', origin: 'supplementary' })],
      visual: [V('dispersion-compare', { preset: 'livreurs' }, 'Même moyenne, dispersions différentes : comparez les histogrammes.')],
      interpretation: [T('En Data Science, c’est la même idée quand on standardise des variables ($z = (x - \\bar x)/\\sigma$) : on mesure les écarts en « nombre d’écarts-types », unité commune à toutes les variables.')],
      mistakes: [MIS([['Conclure que deux groupes sont identiques parce que leurs moyennes sont égales.', 'Toujours regarder aussi la dispersion.'], ['Penser qu’ajouter 2 points à toutes les notes augmente σ.', 'Une translation ne change pas σ.']])],
      check: [CHK(qcm({ id: 'chk-a5', concepts: ['dispersion-sens'], prompt: 'On multiplie toutes les valeurs par 3. L’écart-type est :', solution: '$\\sigma_{3x} = 3\\sigma_x$ (et la variance est multipliée par 9).' }, [['Multiplié par 3', true], ['Multiplié par 9', false, 'C’est la variance.', 'variance-std-confusion'], ['Inchangé', false]]))],
    },
  ),
]
