/** Concepts suivis par le moteur de maîtrise, de faiblesses et de révision espacée (une carte par concept). */
import type { Concept } from './types'

const c = (id: string, label: string, lessonId: string, front: string, back: string): Concept => ({ id, label, lessonId, card: { front, back } })

export const concepts: Concept[] = [
  // A
  c('vocabulaire', 'Population, individu, échantillon', 'a1-vocabulaire', 'Population, individu, échantillon, caractère : définitions ?', '**Population** : ensemble des individus étudiés. **Individu** : élément observé. **Échantillon** : sous-ensemble prélevé. **Caractère** : variable qui décrit les individus.'),
  c('types-variables', 'Types de variables', 'a1-variables', 'Quels sont les types de variables statistiques ?', 'Qualitative (nominale, ordinale, dichotomique) ; quantitative discrète (valeurs isolées, on compte) ou continue (intervalle, on mesure, regroupée en classes).'),
  c('serie-distribution', 'Série et distribution', 'a1-variables', 'Différence entre série statistique et distribution statistique ?', 'Série : liste brute $S = \\{x_1,…,x_n\\}$. Distribution : valeurs regroupées avec leurs effectifs $n_i$.'),
  c('frequences', 'Effectifs et fréquences', 'a2-tableaux', 'Fréquence $f_i$ ?', '$f_i = \\dfrac{n_i}{n}$, $\\sum f_i = 1$ ; pourcentage $= f_i \\times 100$.'),
  c('cumules', 'Effectifs et fréquences cumulés', 'a2-tableaux', '$N_i^+$ et $N_i^-$ : sens ?', '$N_i^+ = \\sum_{p\\le i} n_p$ : « au plus $x_i$ ». $N_i^- = n - N_{i-1}^+$ : « au moins $x_i$ ». Impossible pour une variable nominale.'),
  c('graphiques', 'Choisir un graphique', 'a3-graph-qual-discret', 'Quel graphique pour quel type de variable ?', 'Qualitatif : bâtons, barres, secteurs ($\\alpha_i = 360 f_i$). Discret : bâtons + F en escalier. Continu : histogramme + courbe cumulative continue.'),
  c('fonction-repartition-emp', 'Fonction de répartition empirique', 'a3-graph-qual-discret', 'Forme de $F(x)$ pour une variable discrète ?', 'En escalier : constante entre deux valeurs, saut de $f_i$ en $x_i$. $F(x) = $ fréquence cumulée des valeurs $\\le x$.'),
  c('histogramme', 'Histogramme', 'a3-graph-continu', 'Hauteur d’un rectangle d’histogramme à amplitudes inégales ?', '$n_i^c = n_i \\dfrac{a_0}{a_i}$ (ou $f_i a_0/a_i$), $a_0$ = plus petite amplitude commune. C’est l’AIRE qui représente l’effectif.'),
  c('mode', 'Mode', 'a4-mode', 'Mode d’une distribution groupée ?', '$M_o = x_i + a_i\\dfrac{n_i - n_{i-1}}{(n_i - n_{i-1}) + (n_i - n_{i+1})}$, $[x_i ; x_{i+1}[$ classe modale.'),
  c('moyenne', 'Moyenne', 'a4-moyenne', 'Moyenne simple, pondérée, groupée ?', '$\\bar x = \\frac1n\\sum x_i$ ; $\\bar x = \\frac1n\\sum n_i x_i$ ; classes : $\\bar x = \\frac1n\\sum n_i c_i$ (centres). Sensible aux valeurs extrêmes.'),
  c('mediane', 'Médiane', 'a4-mediane-quartiles', 'Médiane : cas discret et continu ?', 'Série classée : n pair $\\frac{x_{(k)}+x_{(k+1)}}2$ (n = 2k), n impair $x_{(\\frac{n+1}2)}$. Continu : $M_e = x_i + a_i\\frac{0{,}5 - F(x_i)}{F(x_{i+1}) - F(x_i)}$.'),
  c('quartiles', 'Quartiles', 'a4-mediane-quartiles', 'Quartile d’ordre p (continu) ?', '$Q_p = x_i + a_i\\dfrac{p - F(x_i)}{F(x_{i+1}) - F(x_i)}$ ; $Q_1$ : p = 0,25, $Q_2 = M_e$, $Q_3$ : p = 0,75. Discret : règle n = 4p + r.'),
  c('etendue-iiq', 'Étendue et IIQ', 'a4-dispersion', 'Étendue et intervalle interquartile ?', '$E = x_{max} - x_{min}$ (sensible aux extrêmes). $IIQ = Q_3 - Q_1$ (élimine les extrêmes).'),
  c('variance', 'Variance', 'a4-dispersion', 'Variance descriptive (cours) ?', '$V(x) = \\frac1n\\sum(x_i-\\bar x)^2$ (pondérée : $\\frac1n\\sum n_i(x_i-\\bar x)^2$). Unité au carré. ≠ variance corrigée $\\frac1{n-1}$.'),
  c('ecart-type', 'Écart-type', 'a4-dispersion', 'Écart-type ?', '$\\sigma_x = \\sqrt{V(x)}$, dans l’unité des données. Faible : valeurs concentrées ; élevé : dispersées.'),
  c('cv', 'Coefficient de variation', 'a4-dispersion', 'Coefficient de variation ?', '$CV = \\dfrac{\\sigma_x}{\\bar x}\\times100$ (%). Sans unité : compare des séries d’unités différentes.'),
  c('ecart-absolu', 'Écart absolu moyen', 'a4-dispersion', 'Écart absolu moyen ?', '$e_{moy} = \\frac1n\\sum |x_i - \\bar x|$ (pondéré : $\\frac1n\\sum n_i|x_i-\\bar x|$).'),
  c('dispersion-sens', 'Interpréter la dispersion', 'a5-dispersion-sens', 'Pourquoi la moyenne ne suffit-elle pas ?', 'Deux séries de même moyenne peuvent être très différentes : il faut un indicateur de dispersion (σ, IIQ, CV). $V(ax+b) = a^2V(x)$.'),
  // B
  c('evenements', 'Événements et règles', 'b1-evenements', 'Règles de calcul de probabilités ?', '$P(\\bar A) = 1 - P(A)$ ; $P(A\\cup B) = P(A)+P(B)-P(A\\cap B)$ ; équiprobabilité : $P(A) = \\frac{\\text{card }A}{\\text{card }\\Omega}$.'),
  c('conditionnelle', 'Probabilité conditionnelle', 'b2-conditionnelle', '$P(A\\mid B)$ et indépendance ?', '$P(A\\mid B) = \\dfrac{P(A\\cap B)}{P(B)}$. A, B indépendants ssi $P(A\\cap B) = P(A)P(B)$. Incompatible ≠ indépendant.'),
  c('va-discrete', 'Variable aléatoire discrète', 'b3-va-discrete', 'Loi et fonction de répartition d’une v.a. discrète ?', 'Loi : $p_i = P(X = x_i)$, $\\sum p_i = 1$. $F(x) = P(X\\le x)$ : croissante, continue à droite, en escalier.'),
  c('esperance-variance', 'Espérance et variance', 'b3-esperance-variance', 'E(X), V(X) et propriétés ?', '$E(X) = \\sum x_i p_i$ ; $V(X) = E(X^2) - E(X)^2$ ; $E(aX+b) = aE(X)+b$ ; $V(aX+b) = a^2V(X)$.'),
  c('binomiale', 'Bernoulli et binomiale', 'b4-bernoulli-binomiale', 'Loi binomiale $\\mathcal B(n,p)$ ?', '$P(X=k) = C_n^k p^k(1-p)^{n-k}$, $E = np$, $V = npq$. n épreuves de Bernoulli indépendantes (avec remise).'),
  c('reconnaitre-loi', 'Reconnaître une loi', 'b4-hyper-geo-pascal', 'Comment reconnaître la loi dans un exercice ?', 'n essais indépendants → binomiale ; sans remise → hypergéométrique ; 1er succès → géométrique ; r-ième succès → Pascal ; nb d’événements par intervalle → Poisson ; durée de vie → exponentielle.'),
  c('lois-attente', 'Hypergéométrique, géométrique, Pascal', 'b4-hyper-geo-pascal', 'Espérances : hypergéométrique, géométrique, Pascal ?', '$\\mathcal H$ : $E = np$, $V = npq\\frac{N-n}{N-1}$. Géométrique : $E = 1/p$, $V = q/p^2$. Pascal : $E = r/p$, $V = rq/p^2$.'),
  c('poisson', 'Loi de Poisson', 'b4-poisson', 'Loi de Poisson $\\mathcal P(\\lambda)$ ?', '$P(X=k) = e^{-\\lambda}\\dfrac{\\lambda^k}{k!}$, $E(X) = V(X) = \\lambda$.'),
  c('va-continue', 'Variable aléatoire continue', 'b5-va-continue', 'Densité et probabilité d’un intervalle ?', '$f \\ge 0$, $\\int f = 1$, $P(a\\le X\\le b) = \\int_a^b f = F(b) - F(a)$. Uniforme : $E = \\frac{a+b}2$, $V = \\frac{(b-a)^2}{12}$. Exponentielle : $E = 1/\\alpha$, $V = 1/\\alpha^2$.'),
  c('normale', 'Loi normale', 'b5-normale', 'Centrer-réduire une loi normale ?', 'Si $X\\sim\\mathcal N(\\mu,\\sigma^2)$ alors $Z = \\dfrac{X-\\mu}{\\sigma}\\sim\\mathcal N(0,1)$. $z_{0,975} = 1{,}96$, $z_{0,95} = 1{,}645$, $z_{0,995} = 2{,}576$.'),
  c('lois-derivees', 'χ², Student, Fisher', 'b6-chi2-student-fisher', 'Définitions de χ², Student, Fisher ?', '$\\sum_{i=1}^n X_i^2 \\sim \\chi^2(n)$ ; $\\frac{X}{\\sqrt{Y/n}}\\sim t(n)$ ; $\\frac{X/n}{Y/m}\\sim F(n,m)$ ($X_i$, X normales centrées réduites ; Y, X, Y χ² indépendantes).'),
  // C1
  c('eas', 'Échantillon aléatoire simple', 'c1-eas', 'EAS et statistique ?', 'EAS : $X_1,…,X_n$ i.i.d. de même loi que X. Statistique : fonction de l’échantillon ne dépendant d’aucun paramètre inconnu.'),
  c('erreur-type', 'Erreur-type', 'c1-moyenne-tcl', 'Espérance et variance de $\\bar X$ ?', '$E(\\bar X) = \\mu$, $V(\\bar X) = \\frac{\\sigma^2}n$ (sans remise : $\\times\\frac{N-n}{N-1}$). Erreur-type $\\sigma/\\sqrt n$.'),
  c('tcl', 'Théorème central limite', 'c1-moyenne-tcl', 'Énoncé du TCL ?', 'Pour n grand (≥ 30), quelle que soit la loi de X (variance finie), $\\bar X \\approx \\mathcal N(\\mu, \\sigma^2/n)$, i.e. $\\sqrt n\\frac{\\bar X - \\mu}{\\sigma}\\approx\\mathcal N(0,1)$.'),
  c('lois-echantillonnage', 'Lois d’échantillonnage', 'c1-variance-student', 'Lois de $(n-1)S^2/\\sigma^2$ et de T ?', '$(n-1)\\frac{S^2}{\\sigma^2}\\sim\\chi^2_{n-1}$ ; $T = \\sqrt n\\frac{\\bar X - \\mu}{S}\\sim t(n-1)$ ; $\\frac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}\\sim F(n_1-1,n_2-1)$.'),
  c('ddl', 'Degrés de liberté', 'c1-variance-student', 'Combien de degrés de liberté ?', 'Une moyenne estimée : n − 1. Deux échantillons (variance groupée) : n₁ + n₂ − 2. Fisher : (n₁ − 1, n₂ − 1). χ² d’indépendance : (l − 1)(c − 1).'),
  // C2
  c('biais', 'Biais', 'c2-qualites', 'Biais d’un estimateur ?', '$b(\\theta) = E(\\hat\\theta) - \\theta$ ; sans biais si $E(\\hat\\theta) = \\theta$. $E(S_n^2) = \\frac{n-1}n\\sigma^2$ : biaisé.'),
  c('qualites-estimateur', 'Qualités d’un estimateur', 'c2-qualites', 'EQM, efficacité relative, convergence ?', '$EQ = V + b^2$ ; $e(\\hat\\theta_1,\\hat\\theta_2) = V(\\hat\\theta_2)/V(\\hat\\theta_1)$ ; convergent si $P(|\\hat\\theta_n - \\theta| > \\varepsilon)\\to0$ (suffit : biais et variance → 0).'),
  c('exhaustivite', 'Exhaustivité', 'c2-exhaustivite', 'Critère de factorisation ?', 'T exhaustive ssi $f(\\tilde x,\\theta) = g(T(\\tilde x),\\theta)\\,h(\\tilde x)$, h indépendante de θ. Famille exponentielle → $(T_1,…,T_k)$ exhaustive.'),
  c('methode-moments', 'Méthode des moments', 'c2-moments', 'Méthode des moments ?', 'Égaler moments théoriques et empiriques : $\\mu_j(\\theta) = M_j = \\frac1n\\sum X_i^j$, puis résoudre en θ.'),
  c('emv', 'Maximum de vraisemblance', 'c2-emv', 'Méthode de l’EMV ?', '1) $L(\\theta) = \\prod f(x_i;\\theta)$ ; 2) $\\ell = \\ln L$ ; 3) $\\ell\'(\\theta) = 0$ (vérifier le max). Bernoulli/Poisson : $\\bar X$ ; exponentielle : $1/\\bar X$ ; uniforme : $X_{(n)}$.'),
  c('esbvm', 'ESBVM', 'c2-esbvm', 'Rao-Blackwell et Lehmann-Scheffé ?', 'RB : $E[\\hat\\theta\\mid T]$ (T exhaustive) est sans biais et de variance ≤. LS : si T est exhaustive et complète, un estimateur sans biais fonction de T est l’unique ESBVM.'),
  c('fisher-cramer-rao', 'Fisher et Cramér-Rao', 'c2-fisher-cr', 'Information de Fisher et borne de Cramér-Rao ?', '$I(\\theta) = -E[\\partial^2_\\theta \\ln f]$, $I_n = nI$. $V(\\hat\\theta) \\ge \\frac{1}{I_n(\\theta)}$ ; efficace si égalité.'),
  // C3
  c('principe-ic', 'Principe d’un IC', 'c3-principe', 'Que signifie « IC à 95 % » ?', 'La méthode produit des intervalles qui contiennent θ dans 95 % des échantillons. Un intervalle calculé contient θ ou non (θ est fixe).'),
  c('ic-moyenne', 'IC d’une moyenne', 'c3-moyenne-sigma-connu', 'IC de µ (σ connu / inconnu) ?', 'σ connu : $\\bar X \\pm z_{1-\\alpha/2}\\frac{\\sigma}{\\sqrt n}$. σ inconnu : $\\bar X\\pm t_{n-1;1-\\alpha/2}\\frac{S^*}{\\sqrt n}$.'),
  c('choix-methode', 'Choisir la bonne formule', 'c3-moyenne-sigma-inconnu', 'Comment choisir z, t, χ² ou F pour un IC ?', 'Moyenne σ connu → z ; σ inconnu → t (n − 1) ; variance → χ² ; proportion → z ; rapport de variances → F ; deux moyennes σ inconnus égaux → t (n₁ + n₂ − 2).'),
  c('ic-variance', 'IC d’une variance', 'c3-variance', 'IC de σ² ?', '$\\left[\\frac{(n-1)S^{*2}}{\\chi^2_{n-1;1-\\alpha/2}} ; \\frac{(n-1)S^{*2}}{\\chi^2_{n-1;\\alpha/2}}\\right]$ (grand quantile → borne inférieure). Population normale.'),
  c('ic-proportion', 'IC d’une proportion', 'c3-proportion', 'IC de p et conditions ?', '$\\hat p\\pm z_{1-\\alpha/2}\\sqrt{\\frac{\\hat p(1-\\hat p)}n}$ ; n ≥ 30, $n\\hat p\\ge5$, $n(1-\\hat p)\\ge5$.'),
  c('taille-echantillon', 'Taille d’échantillon', 'c3-taille', 'Taille minimale pour une précision C ?', '$n^* \\ge \\dfrac{z_{1-\\alpha/2}^2\\,\\sigma^2}{C^2}$, arrondi à l’entier supérieur.'),
  c('ic-deux-populations', 'Comparer deux populations', 'c3-deux-populations', 'IC pour deux populations ?', '$\\mu_1-\\mu_2$ : z avec $\\sqrt{\\sigma_1^2/n_1+\\sigma_2^2/n_2}$ ou t avec $S_p\\sqrt{1/n_1+1/n_2}$ ; $p_1-p_2$ : z ; $\\sigma_1^2/\\sigma_2^2$ : F. Conclure via 0 ∈ IC (ou 1 pour un rapport).'),
  // C4-C5
  c('principe-tests', 'Principe des tests', 'c4-principe-tests', 'H0, α, p-valeur ?', 'α = P(rejeter H0 | H0 vraie) (type I) ; β = P(ne pas rejeter | H0 fausse) (type II). On rejette si p-valeur < α.'),
  c('tests-usuels', 'Tests Z et t', 'c4-tests-usuels', 'Statistiques des tests Z et t sur une moyenne ?', '$Z = \\frac{\\bar X - \\mu_0}{\\sigma/\\sqrt n}$ ; $T = \\frac{\\bar X - \\mu_0}{S^*/\\sqrt n}\\sim t(n-1)$ sous H0.'),
  c('choix-test', 'Choisir un test', 'c4-tests-usuels', 'Quel test pour quelle question ?', 'Moyenne : Z / t ; deux variances : F ; ≥ 3 moyennes : ANOVA ; deux variables qualitatives : χ² d’indépendance ; loi théorique : χ² d’adéquation ; avant/après : t apparié.'),
  c('tests-avances', 'χ² et ANOVA', 'c5-chi2-anova', 'Statistique du χ² d’indépendance ?', '$\\chi^2 = \\sum\\frac{(O - T)^2}{T}$, $T_{ij} = \\frac{n_{i\\cdot}n_{\\cdot j}}{N}$, ddl = (l − 1)(c − 1), effectifs théoriques ≥ 5.'),
]

export const conceptById: Record<string, Concept> = Object.fromEntries(concepts.map((x) => [x.id, x]))
