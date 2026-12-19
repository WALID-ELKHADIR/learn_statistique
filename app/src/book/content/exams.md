# mini-1 | Mini-examen 1 : statistique descriptive | 1 | 30

## Exercice 1
Voici le nombre d'heures de sport par semaine de 9 étudiants : 3, 7, 2, 9, 5, 4, 8, 6, 5.

? Quel est le type de la variable ?
> Variable **quantitative discrète** (nombre entier d'heures).
? Calculer la moyenne et la variance (divisée par $n$).
= 5.44 ~0.01 $\bar x$
= 4.69 ~0.05 $V$
> $\bar x = 49/9 \approx 5,44$ h. $\sum x_i^2 = 309$, donc $V = 309/9 - 5,44^2 \approx 34,33 - 29,64 = 4,69$.
? Déterminer la médiane, $Q_1$, $Q_3$ et l'intervalle interquartile.
= 5 ~0.001 $M_e$
= 3.5 ~0.001 $Q_1$
= 7.5 ~0.001 $Q_3$
= 4 ~0.001 $IIQ$
> Série rangée : 2, 3, 4, 5, 5, 6, 7, 8, 9 ; $n = 9 = 4 \times 2 + 1$ ($p = 2$).

$M_e = x_{(5)} = 5$ ; $Q_1 = \dfrac{x_{(2)} + x_{(3)}}2 = 3,5$ ; $Q_3 = \dfrac{x_{(7)} + x_{(8)}}2 = 7,5$ ; $IIQ = 4$ h.

## Exercice 2
Durée de trajet domicile–école (en minutes) de 40 étudiants :

| Classe | [0 ; 10[ | [10 ; 20[ | [20 ; 30[ | [30 ; 50[ |
| $n_i$ | 8 | 14 | 10 | 8 |

? Les amplitudes sont-elles égales ? Calculer les hauteurs corrigées de l'histogramme.
= 4 ~0.001 hauteur corrigée de [30 ; 50[
> Non (10, 10, 10, 20). Avec $a_0 = 10$ : hauteurs 8 ; 14 ; 10 ; $8 \times 10/20 = 4$.
? Calculer la moyenne, la variance, l'écart-type et le coefficient de variation.
= 20.5 ~0.01 $\bar x$ (min)
= 139.75 ~0.1 $V$
= 11.82 ~0.02 $\sigma$ (min)
= 57.7 ~0.2 $CV$ (%)
> Centres 5, 15, 25, 40. $\sum n_ic_i = 820$, $\bar x = 20,5$ min. $\sum n_ic_i^2 = 22\,400$, $V = 560 - 20,5^2 = 139,75$, $\sigma \approx 11,82$ min, $CV \approx 57,7\ \%$.
? Calculer la médiane, $Q_1$ et $Q_3$, puis le mode.
= 18.57 ~0.02 $M_e$
= 11.43 ~0.02 $Q_1$
= 28 ~0.02 $Q_3$
= 16 ~0.02 $M_o$
> $F^+$ : 0,20 ; 0,55 ; 0,80 ; 1.

$M_e = 10 + 10 \times \dfrac{0,5 - 0,2}{0,35} \approx 18,57$ ; $Q_1 = 10 + 10 \times \dfrac{0,05}{0,35} \approx 11,43$ ; $Q_3 = 20 + 10 \times \dfrac{0,75 - 0,55}{0,25} = 28$.

Classe modale $[10 ; 20[$ : $M_o = 10 + 10 \times \dfrac{14-8}{(14-8)+(14-10)} = 16$ min.
? Interpréter $F^+$ de la classe $[20 ; 30[$ par une phrase.
> $F^+ = 0,80$ : 80 % des étudiants mettent **moins de** 30 minutes.

# mini-2 | Mini-examen 2 : variables aléatoires et lois | 2 | 40

## Exercice 1
$X$ prend les valeurs 0, 1, 2, 3 avec les probabilités 0,1 ; 0,3 ; 0,4 ; 0,2.

? Vérifier que c'est une loi de probabilité. Calculer $F(1)$ et $P(X \ge 2)$.
= 0.4 ~0.001 $F(1)$
= 0.6 ~0.001 $P(X \ge 2)$
> $0,1 + 0,3 + 0,4 + 0,2 = 1$ ; $F(1) = 0,4$ ; $P(X \ge 2) = 0,6$.
? Calculer $E(X)$ et $V(X)$.
= 1.7 ~0.001 $E(X)$
= 0.81 ~0.001 $V(X)$
> $E(X) = 0,3 + 0,8 + 0,6 = 1,7$ ; $E(X^2) = 0,3 + 1,6 + 1,8 = 3,7$ ; $V(X) = 3,7 - 2,89 = 0,81$.
? Soit $Y = 5 - 2X$. Calculer $E(Y)$ et $V(Y)$.
= 1.6 ~0.001 $E(Y)$
= 3.24 ~0.001 $V(Y)$
> $E(Y) = 5 - 3,4 = 1,6$ ; $V(Y) = 4 \times 0,81 = 3,24$.

## Exercice 2
? 20 % des visiteurs d'un site achètent. On observe 10 visiteurs indépendants. Donner la loi de $X$ (nombre d'acheteurs), puis $P(X = 0)$, $P(X \le 1)$, $E(X)$ et $V(X)$.
= 0.107 ~0.001 $P(X=0)$
= 0.376 ~0.001 $P(X \le 1)$
= 2 ~0.001 $E(X)$
= 1.6 ~0.001 $V(X)$
> $X \sim \mathcal B(10 ; 0,2)$ : $P(X=0) = 0,8^{10} \approx 0,107$ ; $P(X \le 1) = 0,107 + 10 \times 0,2 \times 0,8^9 \approx 0,376$ ; $E = 2$ ; $V = 1,6$.
? Un standard reçoit en moyenne 1,5 appel par minute. Donner la loi de $Y$ (appels en une minute), puis $P(Y = 0)$ et $P(Y \ge 2)$.
= 0.223 ~0.001 $P(Y=0)$
= 0.442 ~0.001 $P(Y \ge 2)$
> $Y \sim \mathcal P(1,5)$ : $P(Y = 0) = e^{-1,5} \approx 0,223$ ; $P(Y \ge 2) = 1 - e^{-1,5}(1 + 1,5) \approx 0,442$.

## Exercice 3
Les notes d'un examen suivent $\mathcal N(12 ; 3^2)$.

? Calculer $P(X \ge 15)$ et $P(9 < X < 15)$.
= 0.159 ~0.001 $P(X \ge 15)$
= 0.683 ~0.001 $P(9 < X < 15)$
> $P(X \ge 15) = 1 - \Phi(1) \approx 0,159$ ; $P(9 < X < 15) = \Phi(1) - \Phi(-1) \approx 0,683$.
? Quelle note faut-il avoir pour faire partie des 5 % meilleurs ?
= 16.93 ~0.02 note
> $12 + 1,645 \times 3 \approx 16,93$.

## Exercice 4
? Lire dans les tables $t_{12;0,975}$, $\chi^2_{12;0,025}$ et $\chi^2_{12;0,975}$. Pour chacune, dire à quoi elle servira (chapitre 4).
= 2.179 ~0.002 $t_{12;0,975}$
= 4.404 ~0.002 $\chi^2_{12;0,025}$
= 23.337 ~0.002 $\chi^2_{12;0,975}$
> $t_{12;0,975} = 2,179$ : IC d'une moyenne, $\sigma$ inconnu, $n = 13$. $\chi^2_{12;0,025} = 4,404$ et $\chi^2_{12;0,975} = 23,337$ : IC d'une variance, $n = 13$.

# mini-3 | Mini-examen 3 : estimation ponctuelle | 3 | 60

## Exercice 1
Soit $(X_1, \dots, X_n)$ un échantillon i.i.d. de densité $f(x;\theta) = \dfrac1\theta e^{-x/\theta}$ pour $x \ge 0$, avec $\theta > 0$ inconnu. On rappelle $E(X) = \theta$ et $V(X) = \theta^2$.

? Déterminer l'estimateur des moments de $\theta$.
> $E(X) = \theta$, donc $\hat\theta_M = \bar X$.
? Déterminer l'EMV $\hat\theta_n$.
> $L(\theta) = \theta^{-n}e^{-\sum x_i/\theta}$ ; $\ell = -n\ln\theta - \dfrac{\sum x_i}\theta$ ; $\ell' = -\dfrac n\theta + \dfrac{\sum x_i}{\theta^2} = 0$, d'où $\hat\theta_n = \bar X$.

$\ell''(\hat\theta) = \dfrac n{\hat\theta^2} - \dfrac{2n\hat\theta}{\hat\theta^3} = -\dfrac n{\hat\theta^2} < 0$ : c'est un maximum.
? Calculer $I(\theta)$ et $I_n(\theta)$, puis la borne de Cramér-Rao.
> $\ln f = -\ln\theta - \dfrac X\theta$ ; $\dfrac{\partial^2\ln f}{\partial\theta^2} = \dfrac1{\theta^2} - \dfrac{2X}{\theta^3}$

$I(\theta) = -\dfrac1{\theta^2} + \dfrac{2\theta}{\theta^3} = \dfrac1{\theta^2}$ ; $I_n = \dfrac n{\theta^2}$ ; $BCR = \dfrac{\theta^2}n$.
? Montrer que $\hat\theta_n$ est sans biais et efficace.
> $E(\bar X) = \theta$ (sans biais) ; $V(\bar X) = \dfrac{\theta^2}n = BCR$ : efficace.
? Montrer que $\hat\theta_n$ est exhaustif et convergent.
> $L = \theta^{-n}e^{-\sum x_i/\theta} \times 1 = g(\sum x_i, \theta)\,h(x)$ : $\sum X_i$, donc $\bar X$, est exhaustive. $E = \theta$ et $V = \theta^2/n \to 0$ : convergent.

## Exercice 2
Soit $(X_1, \dots, X_n)$, $n \ge 2$, un échantillon i.i.d. d'espérance $\mu$ et de variance $\sigma^2$. On propose $T_1 = \bar X$, $T_2 = \dfrac{X_1 + X_n}2$ et $T_3 = \dfrac1{n+1}\sum X_i$.

? Calculer le biais et la variance de chacun.
> $T_1$ : biais 0, $V = \sigma^2/n$.

$T_2$ : biais 0, $V = \dfrac{\sigma^2 + \sigma^2}4 = \dfrac{\sigma^2}2$.

$T_3$ : biais $-\dfrac\mu{n+1}$, $V = \dfrac{n\sigma^2}{(n+1)^2}$.
? Calculer l'EQM de $T_3$.
> $EQM(T_3) = \dfrac{n\sigma^2}{(n+1)^2} + \dfrac{\mu^2}{(n+1)^2} = \dfrac{n\sigma^2 + \mu^2}{(n+1)^2}$.
? Lesquels sont convergents ? Lequel choisir ?
> $T_1$ et $T_3$ sont convergents (biais et variance tendent vers 0). $T_2$ ne l'est pas : sa variance reste $\sigma^2/2$. On choisit $T_1 = \bar X$ : sans biais, de plus petite variance parmi les sans biais proposés, et convergent.

## Exercice 3
? Montrer que la loi de Poisson appartient à la famille exponentielle et en déduire une statistique exhaustive.
> $P(X = x) = \dfrac1{x!}\exp(x\ln\lambda - \lambda)$, donc $L = \mathbb 1_{\mathbb N^n}(x)\exp\big[\ln\lambda\sum x_i - n\lambda - \sum\ln x_i!\big]$.

C'est une famille exponentielle avec $C(\lambda) = \ln\lambda$, $T = \sum x_i$, $d(\lambda) = -n\lambda$, $S = -\sum\ln x_i!$. Donc $T = \sum X_i$ est exhaustive.

# mini-4 | Mini-examen 4 : intervalles de confiance | 4 | 45

## Exercice 1
On mesure le diamètre (en mm) de 9 pièces, supposé de loi normale : 12,1 ; 11,8 ; 12,4 ; 12,0 ; 11,6 ; 12,3 ; 12,2 ; 11,9 ; 12,5.

**Données :** $t_{8;0,975} = 2,306$ ; $t_{9;0,975} = 2,262$ ; $\chi^2_{8;0,025} = 2,180$ ; $\chi^2_{8;0,975} = 17,535$.

? Calculer $\bar x$, la variance biaisée $s_n^2$ et l'écart-type corrigé $s^*$.
= 12.089 ~0.002 $\bar x$
= 0.0765 ~0.0005 $s_n^2$
= 0.2934 ~0.001 $s^*$
> $\bar x = 108,8/9 \approx 12,089$ mm ; $s_n^2 \approx 0,0765$ ; $s^{*2} = \frac98 s_n^2 \approx 0,0861$ ; $s^* \approx 0,2934$ mm.
? Construire l'intervalle de confiance de $\mu$ à 95 %.
= 11.863 ~0.003 borne inférieure
= 12.314 ~0.003 borne supérieure
> $\sigma$ inconnu, $n = 9$ : Student à 8 d.d.l. ; marge $2,306 \times 0,2934/3 \approx 0,2256$ ; $IC_{95\%}(\mu) = [11,863 ; 12,314]$ mm.
? Construire l'intervalle de confiance de $\sigma^2$ à 95 %.
= 0.039 ~0.001 borne inférieure
= 0.316 ~0.002 borne supérieure
> $(n-1)s^{*2} \approx 0,6889$ ; $IC_{95\%}(\sigma^2) = [0,6889/17,535 ; 0,6889/2,180] \approx [0,039 ; 0,316]$ mm².

## Exercice 2
Dans un sondage auprès de 600 clients, 210 se disent prêts à payer un abonnement.

**Données :** $z_{0,975} = 1,96$.

? Estimer ponctuellement la proportion $p$, puis donner son intervalle de confiance à 95 %.
= 0.35 ~0.001 $\hat p$
= 0.312 ~0.001 borne inférieure
= 0.388 ~0.001 borne supérieure
> $\hat p = 210/600 = 0,35$ ; $\sqrt{0,35 \times 0,65/600} \approx 0,0195$ ; marge $\approx 0,0382$ ; $IC_{95\%}(p) = [0,312 ; 0,388]$.
? Combien de clients faut-il interroger pour une marge de ±3 % à 95 %, sans rien savoir de $p$ ?
= 1068 ~0 $n$
> Au pire $p(1-p) = 1/4$ : $n \ge 1,96^2 \times 0,25/0,03^2 \approx 1067,1$, donc **1068** clients.

## Exercice 3
Deux méthodes d'apprentissage sont comparées sur deux groupes indépendants (notes supposées normales, de même variance inconnue). Groupe 1 : $n_1 = 15$, $\bar x_1 = 78$, $s_1^{*2} = 64$. Groupe 2 : $n_2 = 12$, $\bar x_2 = 72$, $s_2^{*2} = 49$.

**Données :** $t_{25;0,975} = 2,060$.

? Calculer la variance groupée $s_p^2$.
= 57.4 ~0.01 $s_p^2$
> $s_p^2 = \dfrac{14 \times 64 + 11 \times 49}{25} = \dfrac{1435}{25} = 57,4$ ; $s_p \approx 7,576$.
? Construire l'intervalle de confiance de $\mu_1 - \mu_2$ à 95 %. Peut-on conclure que la méthode 1 est meilleure ?
= -0.04 ~0.02 borne inférieure
= 12.04 ~0.02 borne supérieure
> $\sqrt{1/15 + 1/12} \approx 0,3873$ ; marge $2,060 \times 7,576 \times 0,3873 \approx 6,04$ ; $IC_{95\%} = 6 \pm 6,04 = [-0,04 ; 12,04]$.

L'intervalle contient 0 : on ne peut pas conclure, au niveau 95 %, que la méthode 1 est meilleure.

# mini-5 | Mini-examen 5 : tests d'hypothèses | 5 | 45

## Exercice 1
Un fabricant affirme que l'autonomie moyenne de ses téléphones est d'au moins 20 h. Sur 36 téléphones : $\bar x = 19,2$ h et $s^* = 2,4$ h.

**Données :** $z_{0,95} = 1,645$.

? Au seuil de 5 %, peut-on dire que l'autonomie est inférieure à l'annonce ?
= -2 ~0.001 $Z$
> $H_0 : \mu = 20$ ; $H_1 : \mu < 20$ (unilatéral à gauche). $n = 36 \ge 30$, $\sigma$ inconnu : $Z = \dfrac{\bar X - 20}{S^*/6} \approx \mathcal N(0 ; 1)$. Rejet si $Z < -1,645$.

$Z = \dfrac{19,2 - 20}{2,4/6} = -2$. On rejette $H_0$ : au seuil de 5 %, l'autonomie est inférieure à l'annonce (p-value $\approx 0,023$).

## Exercice 2
Un fournisseur annonce un taux de pièces défectueuses de 5 %. Sur 300 pièces contrôlées, 24 sont défectueuses.

? Au seuil de 5 %, le taux réel est-il supérieur à l'annonce ? Donner aussi la p-value.
= 2.38 ~0.02 $Z$
= 0.009 ~0.001 p-value
> $H_0 : p = 0,05$ ; $H_1 : p > 0,05$. $np_0 = 15 \ge 5$. $F = 24/300 = 0,08$ ; $\sqrt{0,05 \times 0,95/300} \approx 0,0126$ ; $Z = 0,03/0,0126 \approx 2,38 > 1,645$.

On rejette $H_0$ : le taux réel dépasse 5 %. p-value $= P(Z > 2,38) \approx 0,009$.

## Exercice 3
On relève l'outil préféré d'étudiants de deux filières :

| | R | Python | Excel | total |
| Filière IA | 30 | 45 | 25 | 100 |
| Filière Gestion | 20 | 25 | 55 | 100 |

**Données :** $\chi^2_{2;0,95} = 5,991$.

? L'outil préféré dépend-il de la filière ? (seuil 5 %)
= 18.96 ~0.03 $\chi^2$
= 2 ~0 $\nu$
> Totaux des colonnes : 50, 70, 80 ; $n = 200$. Effectifs théoriques (identiques pour les deux lignes) : 25 ; 35 ; 40.

$\chi^2 = 2 \times \left(\dfrac{5^2}{25} + \dfrac{10^2}{35} + \dfrac{15^2}{40}\right) = 2 \times (1 + 2,857 + 5,625) \approx 18,96$ ; $\nu = (2-1)(3-1) = 2$.

$18,96 > 5,991$ : on rejette l'indépendance, l'outil préféré dépend de la filière.

# blanc | Examen blanc | 0 | 120

## Exercice 1 : probabilités
Une variable aléatoire $X$ prend les valeurs 1, 2, 3, 4 avec $P(X = k) = c\,k$.

?[0.5] Déterminer la constante $c$.
= 0.1 ~0.001 $c$
> $c(1 + 2 + 3 + 4) = 10c = 1$, donc $c = 1/10$.
?[1] Calculer $E(X)$ et $V(X)$.
= 3 ~0.001 $E(X)$
= 1 ~0.001 $V(X)$
> $E(X) = \sum k \cdot \frac k{10} = \dfrac{1+4+9+16}{10} = 3$ ; $E(X^2) = \dfrac{1+8+27+64}{10} = 10$ ; $V(X) = 10 - 9 = 1$.
?[0.75] Soit $Y = 2X - 1$. Calculer $E(Y)$ et $V(Y)$.
= 5 ~0.001 $E(Y)$
= 4 ~0.001 $V(Y)$
> $E(Y) = 2 \times 3 - 1 = 5$ ; $V(Y) = 4 \times 1 = 4$.
?[0.75] $X_1, \dots, X_{25}$ sont i.i.d. de même loi que $X$. Calculer $E(\bar X)$ et $V(\bar X)$.
= 3 ~0.001 $E(\bar X)$
= 0.04 ~0.0005 $V(\bar X)$
> $E(\bar X) = 3$ ; $V(\bar X) = 1/25 = 0,04$.

## Exercice 2 : estimation ponctuelle
Soit $(X_1, \dots, X_n)$ un échantillon i.i.d. de loi normale $\mathcal N(\mu_0, \theta)$, où la moyenne $\mu_0$ est connue et la variance $\theta = \sigma^2 > 0$ est inconnue. On rappelle que $\dfrac{(X_i - \mu_0)^2}\theta \sim \chi^2(1)$, de variance 2.

?[1.5] Déterminer l'estimateur du maximum de vraisemblance $\hat\theta_n$ de $\theta$.
> $L(\theta) = (2\pi\theta)^{-n/2}\exp\left[-\dfrac{\sum(x_i-\mu_0)^2}{2\theta}\right]$ ; $\ell(\theta) = -\dfrac n2\ln(2\pi) - \dfrac n2\ln\theta - \dfrac{\sum(x_i-\mu_0)^2}{2\theta}$

$\ell'(\theta) = -\dfrac n{2\theta} + \dfrac{\sum(x_i-\mu_0)^2}{2\theta^2} = 0$, d'où $\hat\theta_n = \dfrac1n\sum(X_i - \mu_0)^2$.

$\ell''(\hat\theta) = \dfrac n{2\hat\theta^2} - \dfrac{n\hat\theta}{\hat\theta^3} = -\dfrac n{2\hat\theta^2} < 0$ : maximum.
?[0.75] Montrer que $\hat\theta_n$ est sans biais.
> $E\big[(X_i - \mu_0)^2\big] = V(X_i) = \theta$ car $E(X_i) = \mu_0$ ; donc $E(\hat\theta_n) = \frac1n \times n\theta = \theta$ : sans biais.
?[1.5] Calculer l'information de Fisher $I(\theta)$ pour une observation, puis $I_n(\theta)$, et en déduire la borne de Cramér-Rao.
> $\ln f = -\dfrac12\ln(2\pi) - \dfrac12\ln\theta - \dfrac{(X-\mu_0)^2}{2\theta}$ ; $\dfrac{\partial\ln f}{\partial\theta} = -\dfrac1{2\theta} + \dfrac{(X-\mu_0)^2}{2\theta^2}$ ; $\dfrac{\partial^2\ln f}{\partial\theta^2} = \dfrac1{2\theta^2} - \dfrac{(X-\mu_0)^2}{\theta^3}$

$I(\theta) = -\dfrac1{2\theta^2} + \dfrac\theta{\theta^3} = \dfrac1{2\theta^2}$ ; $I_n(\theta) = \dfrac n{2\theta^2}$ ; $BCR = \dfrac{2\theta^2}n$.
?[1] Calculer $V(\hat\theta_n)$. L'estimateur est-il efficace ?
> $V\big[(X_i-\mu_0)^2\big] = \theta^2\,V(\chi^2(1)) = 2\theta^2$ ; par indépendance, $V(\hat\theta_n) = \dfrac1{n^2} \times n \times 2\theta^2 = \dfrac{2\theta^2}n = BCR$.

Sans biais et de variance égale à la borne : **efficace**.
?[0.75] Justifier que $\hat\theta_n$ est exhaustif et convergent.
> $L = (2\pi\theta)^{-n/2}\exp\left[-\dfrac T{2\theta}\right] \times 1$ avec $T = \sum(x_i-\mu_0)^2$ : par factorisation, $T$ (donc $\hat\theta_n = T/n$) est exhaustive. $E = \theta$ et $V = 2\theta^2/n \to 0$ : convergent.
?[0.5] Application : $\mu_0 = 10$ et les observations sont 9,2 ; 10,5 ; 11,1 ; 9,8 ; 10,4. Donner l'estimation de $\theta$.
= 0.46 ~0.001 $\hat\theta$
> Écarts à 10 : −0,8 ; 0,5 ; 1,1 ; −0,2 ; 0,4. Carrés : 0,64 ; 0,25 ; 1,21 ; 0,04 ; 0,16 ; somme 2,30. $\hat\theta = 2,30/5 = 0,46$.

## Exercice 3 : intervalles de confiance
Le poids (en g) de sachets de café suit une loi normale $\mathcal N(\mu, \sigma^2)$. Sur un échantillon de $n = 25$ sachets, on obtient $\bar x = 248,6$ g et un écart-type **biaisé** $s_n = 4,8$ g.

**Données :** $z_{0,975} = 1,96$ ; $t_{24;0,975} = 2,064$ ; $t_{25;0,975} = 2,060$ ; $t_{24;0,95} = 1,711$ ; $\chi^2_{24;0,025} = 12,401$ ; $\chi^2_{24;0,975} = 39,364$ ; $\chi^2_{25;0,025} = 13,120$ ; $\chi^2_{25;0,975} = 40,646$ ; $\chi^2_{1;0,95} = 3,841$.

?[1] Calculer l'écart-type corrigé $s^*$.
= 4.899 ~0.002 $s^*$
> $s^{*2} = \frac{25}{24} \times 4,8^2 = \frac{25}{24} \times 23,04 = 24$, donc $s^* = \sqrt{24} \approx 4,899$ g.
?[1.5] Construire l'intervalle de confiance de $\mu$ au niveau 95 %.
= 246.58 ~0.02 borne inférieure
= 250.62 ~0.02 borne supérieure
> $\sigma$ inconnu, population normale, $n = 25$ : Student à 24 d.d.l., $t_{24;0,975} = 2,064$ (et non $t_{25}$). $s^*/\sqrt n = 4,899/5 \approx 0,980$ ; marge $2,064 \times 0,980 \approx 2,022$. $IC_{95\%}(\mu) = [246,58 ; 250,62]$ g.
?[1.5] Construire l'intervalle de confiance de $\sigma^2$ au niveau 95 %, puis celui de $\sigma$.
= 14.63 ~0.03 $\sigma^2$, borne inférieure
= 46.45 ~0.03 $\sigma^2$, borne supérieure
= 3.83 ~0.02 $\sigma$, borne inférieure
= 6.82 ~0.02 $\sigma$, borne supérieure
> $(n-1)s^{*2} = 24 \times 24 = 576$. $IC_{95\%}(\sigma^2) = \left[\dfrac{576}{39,364} ; \dfrac{576}{12,401}\right] \approx [14,63 ; 46,45]$ g² ; $IC_{95\%}(\sigma) \approx [3,83 ; 6,82]$ g.
?[1] En prenant $\sigma = 4,9$ g, quelle taille minimale d'échantillon faut-il pour estimer $\mu$ à ±1 g près, au niveau 95 % ?
= 93 ~0 $n$
> $n \ge \left(\dfrac{1,96 \times 4,9}1\right)^2 \approx 92,24$, donc au moins **93 sachets**.

## Exercice 4 : test sur une moyenne
Les sachets de l'exercice 3 portent l'étiquette « 250 g ».

?[1.5] Au seuil de 5 %, le poids moyen est-il conforme à l'étiquette ? (test bilatéral)
= -1.43 ~0.01 $T$
> $H_0 : \mu = 250$ ; $H_1 : \mu \ne 250$. Sous $H_0$, $T = \dfrac{\bar X - 250}{S^*/5} \sim t(24)$ ; rejet si $\lvert T\rvert > 2,064$.

$T = \dfrac{248,6 - 250}{0,980} \approx -1,43$ ; $\lvert T\rvert < 2,064$ : on ne rejette pas $H_0$. Au seuil de 5 %, le poids moyen est compatible avec l'étiquette.
?[0.5] Retrouver cette conclusion à l'aide de l'intervalle de confiance de $\mu$ (exercice 3, question 2).
> $250 \in [246,58 ; 250,62]$ : le test bilatéral au seuil 5 % ne rejette pas $\mu = 250$, ce qui est cohérent.
?[1] Une association de consommateurs soupçonne que le poids moyen est inférieur à 250 g. Faire le test unilatéral au seuil de 5 %.
> $H_1 : \mu < 250$ ; rejet si $T < -t_{24;0,95} = -1,711$. $-1,43 > -1,711$ : on ne rejette pas $H_0$ ; les données ne suffisent pas à montrer que les sachets sont trop légers.

## Exercice 5 : khi-deux d'indépendance
On a relevé la réussite à un examen pour deux filières :

| | Réussite | Échec | Total |
| Filière IA | 48 | 12 | 60 |
| Filière Informatique | 36 | 24 | 60 |
| **Total** | 84 | 36 | 120 |

?[3] La réussite est-elle indépendante de la filière, au seuil de 5 % ?
= 5.71 ~0.02 $\chi^2$
= 1 ~0 $\nu$
> $H_0$ : réussite et filière indépendantes ; $H_1$ : elles sont liées. Effectifs théoriques : réussite $60 \times 84/120 = 42$ ; échec $60 \times 36/120 = 18$ (identiques pour les deux filières).

$\chi^2 = 2 \times \left(\dfrac{36}{42} + \dfrac{36}{18}\right) \approx 5,71$ ; $\nu = (2-1)(2-1) = 1$ ; $\chi^2_{1;0,95} = 3,841$.

$5,71 > 3,841$ : on rejette $H_0$. Au seuil de 5 %, la réussite dépend de la filière (meilleure réussite en IA dans cet échantillon). Tous les $E_{ij} \ge 5$, le test est valide.
