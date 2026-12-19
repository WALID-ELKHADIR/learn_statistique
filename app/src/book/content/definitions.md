# 1-1
Population :: Ensemble des individus étudiés.
Individu (unité statistique) :: Un élément de la population.
Échantillon :: Partie de la population prélevée pour être étudiée.
Caractère (variable statistique) :: Ce qu'on observe sur chaque individu de la population.
Recensement :: Étude de **tous** les individus de la population (méthode exhaustive).
Sondage :: Étude d'un **échantillon** seulement (méthode non exhaustive).
Variable qualitative nominale :: Variable dont les modalités n'ont **pas d'ordre** (couleur des yeux, nationalité, code postal).
Variable qualitative ordinale :: Variable dont les modalités ont un **ordre** (mention, niveau d'étude, satisfaction).
Variable quantitative discrète :: Variable qui prend des **valeurs isolées** (nombre d'enfants, nombre de pannes).
Variable quantitative continue :: Variable qui peut prendre toutes les valeurs d'un **intervalle**, souvent regroupées en classes (taille, poids, durée).
# 1-2
Fréquence $f_i$ :: Part de l'effectif total : $f_i = \dfrac{n_i}n$, avec $\sum f_i = 1$.
Effectif cumulé croissant $N_i^+$ :: $N_i^+ = n_1 + \dots + n_i$. Il se lit « **au plus** » (« moins de » la borne supérieure, pour des classes).
Effectif cumulé décroissant $N_i^-$ :: $N_i^- = n_i + \dots + n_k$. Il se lit « **au moins** ».
# 1-4
Mode :: Valeur (ou modalité) **la plus fréquente**. Pour des classes, la classe modale est celle de plus grand effectif, corrigé si les amplitudes diffèrent.
Médiane :: Valeur qui partage l'effectif **en deux moitiés** : $F(M_e) = 0,5$.
Quartiles :: Les trois valeurs $Q_1$, $Q_2 = M_e$ et $Q_3$ qui partagent l'effectif **en quatre**.
# 1-5
Étendue :: Écart entre la plus grande et la plus petite valeur : $x_{max} - x_{min}$.
Intervalle interquartile :: $IIQ = Q_3 - Q_1$. Il contient la moitié centrale des données et il est **insensible aux valeurs extrêmes**.
Variance descriptive :: Moyenne des carrés des écarts à la moyenne : $V = \dfrac1n\sum n_i(x_i - \bar x)^2 = \dfrac1n\sum n_ix_i^2 - \bar x^2$.
Écart-type :: Racine carrée de la variance, $\sigma = \sqrt V$, dans la **même unité** que les données.
Coefficient de variation :: $CV = \dfrac\sigma{\bar x}$, **sans unité** : il sert à comparer la dispersion de plusieurs séries.
# 2-1
Variable aléatoire discrète :: Variable aléatoire qui prend des valeurs isolées. Sa loi est donnée par les probabilités $p_i = P(X = x_i)$, avec $\sum p_i = 1$.
Densité de probabilité :: Fonction $f$ telle que $f(x) \ge 0$ et $\displaystyle\int_{-\infty}^{+\infty}f(x)\,dx = 1$. Elle définit la loi d'une variable continue.
Fonction de répartition :: $F(x) = P(X \le x)$. Elle est croissante et va de 0 à 1 ; **en escalier** pour une variable discrète, **continue** pour une variable continue.
# 2-2
Espérance :: Moyenne théorique de $X$ : $E(X) = \sum x_ip_i$ (discrète) ou $E(X) = \displaystyle\int xf(x)\,dx$ (continue).
Variance (d'une variable aléatoire) :: $V(X) = E\big[(X - E(X))^2\big] = E(X^2) - [E(X)]^2 \ge 0$.
# 2-3
Loi binomiale $\mathcal B(n, p)$ :: Loi du nombre de succès dans $n$ épreuves **indépendantes** de même probabilité $p$ : $P(X=k) = C_n^kp^kq^{n-k}$, $E = np$, $V = npq$.
Loi de Poisson $\mathcal P(\lambda)$ :: Loi du nombre d'événements dans un temps ou un espace : $P(X=k) = e^{-\lambda}\dfrac{\lambda^k}{k!}$, $E = V = \lambda$.
Loi géométrique $\mathcal G(p)$ :: Loi du nombre d'essais **jusqu'au premier succès** : $P(X=k) = pq^{k-1}$ pour $k \ge 1$, $E = 1/p$, $V = q/p^2$.
# 2-4
Loi exponentielle $\mathcal E(\alpha)$ :: Loi de densité $\alpha e^{-\alpha x}$ pour $x \ge 0$. Elle modélise des **durées de vie** : $E = 1/\alpha$, $V = 1/\alpha^2$, $P(X > t) = e^{-\alpha t}$.
# 2-5
Centrer-réduire :: Passer de $X \sim \mathcal N(\mu, \sigma^2)$ à $Z = \dfrac{X-\mu}\sigma \sim \mathcal N(0 ; 1)$ pour lire la table.
Quantile d'ordre $q$ :: Valeur $x_q$ telle que $P(X \le x_q) = q$. Pour une loi normale, $x_q = \mu + z_q\sigma$.
# 2-6
Loi du khi-deux $\chi^2(n)$ :: Loi de la **somme des carrés** de $n$ variables $\mathcal N(0 ; 1)$ indépendantes. Positive, non symétrique, $E = n$, $V = 2n$.
Loi de Student $t(n)$ :: Loi de $T = \dfrac Z{\sqrt{Y/n}}$ avec $Z \sim \mathcal N(0 ; 1)$ et $Y \sim \chi^2(n)$ **indépendantes**. Symétrique, queues plus épaisses que la normale.
Loi de Fisher $F(n, m)$ :: Loi de $F = \dfrac{X/n}{Y/m}$ avec $X \sim \chi^2(n)$ et $Y \sim \chi^2(m)$ **indépendantes**.
# 3-1
Échantillon aléatoire simple :: $n$ variables $X_1, \dots, X_n$ **indépendantes et de même loi** que $X$ (i.i.d.).
Statistique :: Toute fonction de l'échantillon qui **ne dépend d'aucun paramètre inconnu**. C'est une variable aléatoire.
Estimateur :: Statistique $\hat\theta = h(X_1, \dots, X_n)$ utilisée pour approcher le paramètre inconnu $\theta$. Il est **aléatoire**.
Estimation :: Valeur prise par l'estimateur sur les données observées. C'est **un nombre**.
# 3-2
Variance d'échantillon biaisée $S_n^2$ :: $S_n^2 = \dfrac1n\sum(X_i - \bar X)^2$. Elle sous-estime $\sigma^2$ : $E(S_n^2) = \dfrac{n-1}n\sigma^2$.
Variance corrigée $S^{*2}$ :: $S^{*2} = \dfrac1{n-1}\sum(X_i - \bar X)^2 = \dfrac n{n-1}S_n^2$. Elle est **sans biais** : $E(S^{*2}) = \sigma^2$.
# 3-3
Biais d'un estimateur :: $b(\theta) = E(\hat\theta) - \theta$.
Estimateur sans biais :: Estimateur tel que $E(\hat\theta) = \theta$.
Estimateur asymptotiquement sans biais :: Estimateur dont le biais tend vers 0 quand $n \to \infty$.
Erreur quadratique moyenne :: $EQM(\hat\theta) = E\big[(\hat\theta-\theta)^2\big] = V(\hat\theta) + b(\theta)^2$.
Estimateur convergent :: Pour tout $\varepsilon > 0$, $P(\lvert\hat\theta_n - \theta\rvert > \varepsilon) \to 0$. Condition suffisante : $E(\hat\theta_n) \to \theta$ et $V(\hat\theta_n) \to 0$.
# 3-5
Vraisemblance :: Loi de l'échantillon vue comme fonction de $\theta$ : $L(\theta) = \displaystyle\prod_{i=1}^nf(x_i;\theta)$.
Estimateur du maximum de vraisemblance :: Valeur de $\theta$ qui **maximise** $L(\theta)$ (ou $\ell = \ln L$). On résout $\ell'(\theta) = 0$ et on vérifie $\ell''(\theta) < 0$.
# 3-6
Statistique exhaustive :: $T$ est exhaustive si la loi de l'échantillon sachant $T = t$ **ne dépend pas de** $\theta$ : elle garde toute l'information utile.
Théorème de factorisation (Fisher-Neyman) :: $T$ est exhaustive si et seulement si $L(x;\theta) = g\big(T(x),\theta\big) \times h(x)$, où $h$ ne dépend pas de $\theta$.
# 3-7
Information de Fisher :: $I(\theta) = -E\!\left[\dfrac{\partial^2\ln f(X;\theta)}{\partial\theta^2}\right]$ pour une observation ; $I_n(\theta) = nI(\theta)$ pour un échantillon i.i.d.
Borne de Cramér-Rao :: Plancher de la variance des estimateurs sans biais : $V(\hat\theta) \ge \dfrac1{I_n(\theta)}$.
Estimateur efficace :: Estimateur **sans biais** dont la variance atteint la borne de Cramér-Rao : $V(\hat\theta) = \dfrac1{I_n(\theta)}$.
# 3-8
Statistique complète :: $T$ est complète si $E_\theta[\varphi(T)] = 0$ pour tout $\theta$ implique $\varphi = 0$ (presque partout).
Théorème de Rao-Blackwell :: Si $\hat\theta$ est sans biais et $T$ exhaustive, alors $Z = E[\hat\theta \mid T]$ est sans biais et $V(Z) \le V(\hat\theta)$.
Théorème de Lehmann-Scheffé :: Si $T$ est exhaustive **et complète**, un estimateur sans biais fonction de $T$ est l'**unique ESBVM**.
ESBVM :: Estimateur **sans biais de variance minimale**.
# 4-1
Intervalle de confiance :: Intervalle $[\theta_1 ; \theta_2]$ calculé sur l'échantillon tel que $P(\theta_1 < \theta < \theta_2) = 1-\alpha$.
Niveau de confiance :: $1-\alpha$ : proportion des intervalles qui contiendraient $\theta$ si on répétait l'expérience.
Pivot :: Statistique qui contient $\theta$ et dont la loi est **connue et ne dépend pas de** $\theta$.
# 4-2
Marge d'erreur :: Demi-largeur de l'intervalle. Pour $\mu$ avec $\sigma$ connu : $E = z_{1-\alpha/2}\,\dfrac\sigma{\sqrt n}$.
# 4-7
Différence significative :: Différence dont l'intervalle de confiance **ne contient pas 0**.
# 5-1
Hypothèse nulle $H_0$ :: Hypothèse de départ, qu'on garde tant que les données ne la contredisent pas. Elle contient toujours l'**égalité**.
Hypothèse alternative $H_1$ :: Ce qu'on veut montrer. Elle décide du type de test, bilatéral ou unilatéral.
Statistique de test :: Calcul fait sur l'échantillon, dont la loi est connue **si $H_0$ est vraie**.
Région critique :: Ensemble des valeurs de la statistique de test qui conduisent à **rejeter** $H_0$.
# 5-2
Risque de première espèce $\alpha$ (seuil) :: Probabilité de **rejeter** $H_0$ **alors qu'elle est vraie**. On le fixe à l'avance.
Risque de deuxième espèce $\beta$ :: Probabilité de **ne pas rejeter** $H_0$ **alors qu'elle est fausse**.
Puissance d'un test :: $1-\beta$ : probabilité de rejeter $H_0$ quand elle est fausse.
# 5-9
p-value :: Probabilité, **si $H_0$ est vraie**, d'obtenir une statistique au moins aussi extrême que celle observée.
# 5-10
Test d'adéquation :: Test du khi-deux de $H_0$ : « les données suivent une loi donnée ». $\nu = k-1-r$.
Test d'indépendance :: Test du khi-deux de $H_0$ : « les deux variables sont indépendantes ». $\nu = (l-1)(c-1)$.
