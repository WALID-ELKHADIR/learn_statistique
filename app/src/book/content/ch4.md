## 4.1 Principe d'un intervalle de confiance

:::idee Pourquoi ce chapitre ?
Dire « la durée de vie moyenne vaut 850 h » est presque sûrement faux à l'heure près : une estimation ponctuelle ne dit pas à quel point on peut lui faire confiance. Un intervalle de confiance répond : « $\mu$ est entre 840,2 h et 859,8 h, avec 95 % de confiance ». C'est la forme sous laquelle on annonce un résultat sérieux (sondage, précision d'un modèle, contrôle qualité).
:::

:::darija
Bla ma t9oul « 850 » o t7bess, 9oul « bin 840 o 860 ». **95 %** kat9isse t-tari9a: ila 3awedti l'khedma 100 merra, t9riban 95 intervalle ghadi ychddou $\mu$. L'intervalle dyalek y9der ykoun mn l'5 li ghletou, o ma t9derch t3ref.
:::

:::retenir Les définitions
- **Intervalle de confiance** : on cherche $\theta_1$ et $\theta_2$ tels que $1 - \alpha = P(\theta_1 < \theta < \theta_2)$
- **Niveau de confiance** (degré) : $1 - \alpha$, souvent 95 %. **Risque** : $\alpha$, souvent 5 %.
- **Avant** le tirage, les bornes sont aléatoires (elles dépendent de $\bar X$). **Après** le tirage, on remplace par les valeurs observées et on obtient un intervalle numérique.
- **Bilatéral symétrique** : $\alpha/2$ à gauche et $\alpha/2$ à droite (le cas le plus fréquent). **Unilatéral** : tout le risque d'un seul côté.
- **Interprétation** : si on répétait l'expérience, 95 % des intervalles ainsi construits contiendraient $\theta$ ; l'intervalle « tombe à côté » dans 5 % des cas.
:::

@viz ci-visualizer {"mode":"z"} | Chaque trait est un intervalle calculé sur un nouvel échantillon. Compte ceux qui ratent $\mu$.

:::retenir Ce qui fait varier la largeur
- Niveau $1-\alpha$ plus grand (99 % au lieu de 95 %) : intervalle **plus large**.
- Taille $n$ plus grande : intervalle **plus étroit** (la marge est proportionnelle à $1/\sqrt n$ : multiplier $n$ par 4 divise la marge par 2).
- Dispersion $\sigma$ plus grande : intervalle **plus large**.
:::

:::methode Construire n'importe quel intervalle (méthode du pivot)
1. Choisir une statistique qui contient $\theta$ et dont la loi est connue et ne dépend pas de $\theta$ (le « pivot ») : par exemple $Z = \dfrac{\bar X - \mu}{\sigma/\sqrt n} \sim \mathcal N(0 ; 1)$.
2. Encadrer le pivot entre deux quantiles : $1 - \alpha = P(z_{\alpha/2} < Z < z_{1-\alpha/2})$.
3. Isoler $\theta$ au milieu de l'encadrement.
4. Remplacer par les valeurs numériques et conclure par une phrase avec l'unité.
:::

:::quiz
? On passe de 95 % à 99 % de confiance. L'intervalle devient…
(x) plus large
( ) plus étroit
( ) identique
> Plus de confiance demande une fourchette plus large.
? On multiplie $n$ par 4. La marge d'erreur est…
( ) divisée par 4
(x) divisée par 2
( ) multipliée par 2
> La marge varie comme $1/\sqrt n$ et $\sqrt 4 = 2$.
? Pour un intervalle bilatéral symétrique à 90 %, quel quantile de $\mathcal N(0 ; 1)$ utilise-t-on ?
= 1.645 ~0.005 $z$
> $\alpha = 10\ \%$, donc $1 - \alpha/2 = 0,95$ et $z_{0,95} = 1,645$.
:::

## 4.2 Moyenne, écart-type connu

:::darija
$\sigma$ m3roufa: bda mn $\bar x$, zid 3liha o n9es mnha $1,96 \times \sigma/\sqrt n$. Bghiti ti9a ktr? L'intervalle kaywse3. Bghiti intervalle d9i9? Zid $n$.
:::

:::retenir Intervalle pour µ, σ connu
Population normale (ou $n \ge 30$), $\sigma$ connu :

$$IC_{1-\alpha}(\mu) = \left[\bar x - z_{1-\alpha/2}\,\frac\sigma{\sqrt n}\ ;\ \bar x + z_{1-\alpha/2}\,\frac\sigma{\sqrt n}\right]$$

- **Marge d'erreur** (demi-largeur) : $E = z_{1-\alpha/2}\,\sigma/\sqrt n$
- **Unilatéral** : borne inférieure $\bar x - z_{1-\alpha}\,\sigma/\sqrt n$, ou borne supérieure $\bar x + z_{1-\alpha}\,\sigma/\sqrt n$
:::

:::exemple L'exemple du cours
$X \sim \mathcal N(\mu, 4)$, donc $\sigma = 2$ ; $n = 100$ ; $\bar x = 10$ ; 95 % bilatéral : $z_{0,975} = 1,96$.
--
$$IC_{95\%} = 10 \pm 1,96 \times \frac2{10} = 10 \pm 0,392 = [9,61 ; 10,39]$$
--
Bornes unilatérales à 95 % ($z_{0,95} = 1,6449$) : borne supérieure $10 + 0,329 = 10,33$ ; borne inférieure $10 - 0,329 = 9,67$.
:::

:::piege
- $\mathcal N(\mu, 4)$ dans le cours IC signifie variance 4, donc $\sigma = 2$.
- Sur la diapositive de la borne inférieure, le résultat affiché est 9,767. D'après le calcul, $10 - 1,6449 \times 0,2 = 9,671$. Vérifie toujours ta soustraction.
- Bilatéral : $z_{1-\alpha/2}$ (**1,96** à 95 %). Unilatéral : $z_{1-\alpha}$ (**1,645** à 95 %).
:::

:::quiz
? $\sigma = 5$, $n = 25$, $\bar x = 40$. Donne l'intervalle de confiance de $\mu$ à 95 %.
= 38.04 ~0.01 borne inférieure
= 41.96 ~0.01 borne supérieure
> $40 \pm 1,96 \times \frac55 = [38,04 ; 41,96]$.
:::

## 4.3 Moyenne, écart-type inconnu

:::idee Student est plus prudente
On ne connaît pas $\sigma$, alors on le remplace par son estimation $s^*$. Cette estimation ajoute de l'incertitude : on utilise la loi de Student, plus « prudente » que la normale (quantiles plus grands), surtout quand $n$ est petit.
:::

:::darija
Ma kan3rfouch $\sigma$, kan3ewdouha b $s^*$ li 7sebna. Had l'9ima 7tta hiya fiha chekk, dakchi 3lach kankhdmou b **Student**: kat3ti intervalle wase3 chwiya.
:::

:::retenir Intervalle pour µ, σ inconnu
Population normale, $\sigma$ inconnu :

$$IC_{1-\alpha}(\mu) = \left[\bar x - t_{n-1;\,1-\alpha/2}\,\frac{s^*}{\sqrt n}\ ;\ \bar x + t_{n-1;\,1-\alpha/2}\,\frac{s^*}{\sqrt n}\right]$$

- **Variance corrigée** : $s^{*2} = \dfrac1{n-1}\sum (x_i - \bar x)^2$
- **Écriture équivalente du cours**, avec l'écart-type biaisé $s_n$ : $\bar x \pm t_{n-1;\,1-\alpha/2}\,\dfrac{s_n}{\sqrt{n-1}}$ (car $s^*/\sqrt n = s_n/\sqrt{n-1}$)
- Si $n \ge 30$ : $t_{n-1;\,1-\alpha/2} \approx z_{1-\alpha/2}$
:::

:::exemple Intervalle de Student
$n = 16$, $\bar x = 52$, $s^* = 6$, 95 % : $t_{15;0,975} = 2,131$ ; $s^*/\sqrt n = 6/4 = 1,5$.
--
$$IC_{95\%} = 52 \pm 2,131 \times 1,5 = 52 \pm 3,20 = [48,80 ; 55,20]$$
:::

:::exemple TD n°2, exercice 2 : la variance est donnée biaisée
$n = 12$, $\bar x = 1,08$ g/L, $s_n^2 = 0,0132$ (biaisée).

**Corriger** : $s^{*2} = \dfrac{12}{11} \times 0,0132 = 0,0144$, donc $s^* = 0,12$.
--
$t_{11;0,975} = 2,201$ (et non $t_{12}$) ; $0,12/\sqrt{12} \approx 0,0346$ ; marge $E \approx 0,0762$.
--
$IC_{95\%}(\mu) = [1,004 ; 1,156]$ g/L.
:::

:::piege
- Degrés de liberté : **n − 1**. L'énoncé donne souvent $t_{n-1}$ **et** $t_n$ pour voir si tu choisis le bon.
- Si l'énoncé donne la variance biaisée, corrige-la d'abord : $s^{*2} = \frac n{n-1}s_n^2$.
:::

:::quiz
? $n = 9$, $\sigma$ inconnu, 95 % : quel quantile utilise-t-on ?
( ) $z_{0,975} = 1,96$
(x) $t_{8;0,975} = 2,306$
( ) $t_{9;0,975} = 2,262$
> $\sigma$ inconnu : Student, avec $n - 1 = 8$ degrés de liberté.
? Pour $n = 9$ on donne $s_n^2 = 8$. Que vaut $s^*$ ?
= 3 ~0.001 $s^*$
> $s^{*2} = \frac98 \times 8 = 9$, donc $s^* = 3$.
:::

## 4.4 Proportion

:::darija
Nefs l'fikra dyal la moyenne, ghir $F$ (la fréquence) hiya li f l'west. 9bel ma t7seb, t2ekked mn les conditions: khassek 3la l'a9ell 30 d l'observations, 5 d succès o 5 d échecs.
:::

:::retenir Intervalle pour p
$F$ (ou $\hat p$) est la fréquence observée. Si $n \ge 30$, $nF \ge 5$ et $n(1-F) \ge 5$ :

$$IC_{1-\alpha}(p) = \left[F - z_{1-\alpha/2}\sqrt{\frac{F(1-F)}n}\ ;\ F + z_{1-\alpha/2}\sqrt{\frac{F(1-F)}n}\right]$$

On a remplacé $p$ et $q$ par leurs estimations $F$ et $1-F$ dans les bornes (« méthode des estimateurs »).
:::

:::exemple Un sondage
Sur $n = 400$ personnes, 92 utilisent un service : $F = 0,23$.

Conditions : $nF = 92 \ge 5$ et $n(1-F) = 308 \ge 5$.
--
$\sqrt{0,23 \times 0,77/400} \approx 0,0210$ ; marge $1,96 \times 0,0210 \approx 0,0412$.
--
$IC_{95\%}(p) = [0,189 ; 0,271]$, soit entre 18,9 % et 27,1 %.
:::

:::quiz
? Sur 200 essais, on observe 50 succès. Donne l'intervalle de confiance de $p$ à 95 %.
= 0.19 ~0.002 borne inférieure
= 0.31 ~0.002 borne supérieure
> $F = 0,25$ ; $\sqrt{0,25 \times 0,75/200} = 0,0306$ ; marge 0,060 ; $[0,190 ; 0,310]$.
:::

## 4.5 Variance

:::darija
La loi dyal la variance (khi-deux) machi symétrique, dakchi 3lach ma kaynch « $\pm$ ». Redd l'bal: **l'quantile l'kbir kaymchi l l'borne s-sghira**, 7it kat9sem 3lih.
:::

:::retenir Intervalle pour σ²
Population normale : on part de $\dfrac{(n-1)S^{*2}}{\sigma^2} \sim \chi^2(n-1)$.

$$IC_{1-\alpha}(\sigma^2) = \left[\frac{(n-1)s^{*2}}{\chi^2_{n-1;\,1-\alpha/2}}\ ;\ \frac{(n-1)s^{*2}}{\chi^2_{n-1;\,\alpha/2}}\right]$$

Pour l'écart-type $\sigma$, on prend la **racine carrée des deux bornes**.
:::

:::exemple Intervalle d'une variance
$n = 10$, $s^{*2} = 4$, 95 % : $(n-1)s^{*2} = 36$ ; $\chi^2_{9;0,025} = 2,700$ et $\chi^2_{9;0,975} = 19,023$.
--
$$IC_{95\%}(\sigma^2) = \left[\frac{36}{19,023} ; \frac{36}{2,700}\right] = [1,89 ; 13,33]$$
--
$IC_{95\%}(\sigma) = [1,38 ; 3,65]$
:::

:::piege
- Le **grand** quantile ($1-\alpha/2$) va sous la borne **inférieure** : diviser par un grand nombre donne un petit résultat.
- La loi du $\chi^2$ n'est pas symétrique : il faut lire deux valeurs dans la table, pas une valeur et son opposé.
- L'intervalle n'est pas centré sur $s^{*2}$.
:::

@viz distribution-explorer {"dist":"chi2","df":9,"tails":[0.025,0.975]} | Loi du khi-deux à 9 degrés de liberté : les deux quantiles ne sont pas à égale distance du sommet.

:::quiz
? Pour $n = 10$ et 95 %, quel quantile va au dénominateur de la borne **inférieure** de l'intervalle de $\sigma^2$ ?
( ) $\chi^2_{9;0,025} = 2,700$
(x) $\chi^2_{9;0,975} = 19,023$
( ) $\chi^2_{10;0,975} = 20,483$
> On lit les deux ($q = 0,025$ et $0,975$, 9 d.d.l.) ; le grand va sous la borne inférieure.
:::

## 4.6 Taille d'échantillon et précision

:::darija
Bghiti la marge tn9es l'ness? Khassek **4 d l'merrat** d les données, 7it $n$ te7t racine. O l'natija dima kaddewwerha l l'fo9.
:::

:::retenir Taille minimale
On veut une marge d'erreur (précision absolue) au plus égale à $C$ :

$$z_{1-\alpha/2}\,\frac\sigma{\sqrt n} \le C \iff n \ge \left(\frac{z_{1-\alpha/2}\,\sigma}C\right)^2$$

- On arrondit toujours à l'**entier supérieur**.
- **Précision relative** ($\lvert\bar X - \mu\rvert \le C\mu$) : $n \ge z_{1-\alpha/2}^2\,\dfrac{\sigma^2}{\mu^2}\,\dfrac1{C^2}$
- Si $\sigma$ est inconnu, on le remplace par $s^*$ (échantillon pilote) et $z$ par $t$.
- **Proportion** (complément utile) : $n \ge \dfrac{z_{1-\alpha/2}^2\,p(1-p)}{C^2}$, et au pire $p(1-p) \le \frac14$
:::

@fig marge | Pour diviser la marge par 2, il faut 4 fois plus de données.

:::exemple TD n°2, exercice 1
$\sigma = 40$ h, précision ±5 h à 95 % : $\sqrt n \ge 1,96 \times 40/5 = 15,68$.
--
Donc $n \ge 245,86$ : il faut au moins **246 batteries**.
:::

:::piege
On arrondit toujours **vers le haut** : $n \ge 245,86$ donne 246, jamais 245.
:::

:::quiz
? $\sigma = 10$, on veut une marge de 1 à 95 %. Quelle taille minimale ?
= 385 ~0 $n$
> $n \ge (1,96 \times 10)^2 = 384,16$, donc 385.
:::

## 4.7 Comparer deux populations

:::darija
Kandiro intervalle dyal **l'far9**. Ila 0 wst l'intervalle, y9der ma ykoun 7tta far9. F les variances kan9esmou, dakchi 3lach kan9ellbou 3la **1** f blasst 0.
:::

Deux échantillons indépendants, de tailles $n_1$ et $n_2$.

:::retenir Les quatre formules (bilatérales symétriques)
| Paramètre | Intervalle |
| $\mu_1 - \mu_2$, $\sigma_1, \sigma_2$ connus | $(\bar x_1 - \bar x_2) \pm z_{1-\alpha/2}\sqrt{\dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}}$ |
| $\mu_1 - \mu_2$, $\sigma_1 = \sigma_2$ inconnus, $\nu = n_1 + n_2 - 2$ | $(\bar x_1 - \bar x_2) \pm t_{\nu;\,1-\alpha/2}\;s_p\sqrt{\dfrac1{n_1} + \dfrac1{n_2}}$ |
| $p_1 - p_2$ ($n_1, n_2 \ge 30$) | $(F_1 - F_2) \pm z_{1-\alpha/2}\sqrt{\dfrac{F_1(1-F_1)}{n_1} + \dfrac{F_2(1-F_2)}{n_2}}$ |
| $\sigma_1^2/\sigma_2^2$ (normales) | $\left[\dfrac{s_1^{*2}}{s_2^{*2}} \cdot \dfrac1{F_{n_1-1,\,n_2-1;\,1-\alpha/2}}\ ;\ \dfrac{s_1^{*2}}{s_2^{*2}} \cdot F_{n_2-1,\,n_1-1;\,1-\alpha/2}\right]$ |

**Variance groupée** :

$$s_p^2 = \frac{(n_1-1)s_1^{*2} + (n_2-1)s_2^{*2}}{n_1 + n_2 - 2}$$
:::

Dans le cours, la variance groupée s'écrit avec les variances biaisées : $\dfrac{n_1S_1^2 + n_2S_2^2}{n_1+n_2-2}$ ; c'est le même nombre, car $n_iS_i^2 = (n_i-1)S_i^{*2}$. Le cours donne aussi la « méthode par excès » pour $p_1 - p_2$ : remplacer chaque $p_iq_i$ par $1/4$.

:::retenir La phrase d'interprétation
- IC de $\mu_1 - \mu_2$ (ou $p_1 - p_2$) qui **ne contient pas 0** : différence **significative**. S'il contient 0 : pas de différence significative.
- IC de $\sigma_1^2/\sigma_2^2$ qui **contient 1** : l'égalité des variances est **plausible**.
:::

:::exemple Résultats du TD n°2
**Ex. 5, salaires, σ connus.** $\sqrt{1200^2/36 + 1500^2/45} = 300$ ; $IC_{95\%}(\mu_A - \mu_B) = 700 \pm 588 = [112 ; 1288]$ DH. 0 n'y est pas : le secteur A paie significativement plus.
--
**Ex. 6, engrais, σ inconnus égaux.** $s_p^2 = \dfrac{9 \times 18 + 11 \times 22}{20} = 20,2$ ; $IC_{95\%} = 5 \pm 2,086 \times 4,494 \times 0,4282 = [0,99 ; 9,01]$ q/ha.
--
**Ex. 7, vaccins.** $F_1 - F_2 = 0,09$ ; erreur-type 0,0370 ; $IC_{95\%} = [0,0175 ; 0,1625]$.
--
**Ex. 8, machines, 90 %.** $s_1^{*2}/s_2^{*2} = 2,4$ ; $IC = [2,4/2,62 ; 2,4 \times 2,48] = [0,916 ; 5,952]$. 1 y est : variances égales plausibles.
:::

:::quiz
? $IC_{95\%}(\mu_1 - \mu_2) = [-3 ; 5]$. La différence est-elle significative ?
( ) Oui
(x) Non
> L'intervalle contient 0.
? $IC_{90\%}(\sigma_1^2/\sigma_2^2) = [1,2 ; 3,4]$. Les variances peuvent-elles être égales ?
( ) Oui, c'est plausible
(x) Non, elles diffèrent
> 1 n'est pas dans l'intervalle.
:::

## 4.8 Quelle formule choisir ?

:::darija
Sewwel rassek tlata d les questions: chno bghit (moyenne, proportion, variance)? Population we7da wlla jouj? Wach $\sigma$ m3roufa? L'jwab kay3tik l'formule.
:::

@fig choisir | Réponds aux questions : la formule et sa loi apparaissent.

:::retenir Le choix en une ligne
- $\mu$, $\sigma$ connu : $\mathcal N(0 ; 1)$ avec $\sigma/\sqrt n$
- $\mu$, $\sigma$ inconnu : Student $t(n-1)$ avec $s^*/\sqrt n$
- $\sigma^2$ : loi $\chi^2(n-1)$
- $p$ : loi $\mathcal N(0 ; 1)$ avec $\sqrt{F(1-F)/n}$
- Deux populations : $\mu_1 - \mu_2$ avec $z$ ($\sigma$ connus) ou $t(n_1+n_2-2)$ ; $p_1 - p_2$ avec $z$ ; $\sigma_1^2/\sigma_2^2$ avec Fisher
:::

:::quiz
? $\sigma$ inconnu, $n = 12$, population normale, on cherche un intervalle pour $\mu$. Quelle loi ?
( ) $\mathcal N(0 ; 1)$
(x) $t(11)$
( ) $\chi^2(11)$
> C'est l'exercice 2 du TD n°2 : Student à $n-1 = 11$ degrés de liberté.
? On cherche un intervalle pour $\sigma^2$ avec $n = 20$. Quelle loi ?
( ) $t(19)$
(x) $\chi^2(19)$
( ) $F(19, 20)$
> Une seule variance : khi-deux à $n-1$ degrés de liberté. Fisher sert à en comparer deux.
:::

## 4.9 Comment ça tombe à l'examen

Les huit exercices du TD n°2 ont tous la même allure : un contexte concret, les données numériques, puis une ligne « Données : » qui fournit les quantiles. Ce sont des exercices de calcul et d'interprétation.

:::examen Les questions types du TD n°2
- « Estimer ponctuellement $p$ (ou $\mu$, $\sigma^2$). »
- « Calculer l'écart-type corrigé $s^*$ » (à partir d'une variance biaisée).
- « Déterminer l'intervalle de confiance de $\mu$ (de $p$, de $\sigma^2$) au niveau 95 % (99 %, 90 %). »
- « En déduire l'intervalle de confiance de l'écart-type $\sigma$. »
- « Quelle taille minimale d'échantillon pour une précision de $\pm C$ ? »
- « Peut-on conclure à une différence significative ? » / « Peut-on considérer les variances comme égales ? »
:::

:::methode Rédaction en 5 lignes
1. Identifier le paramètre et le cas : « $\sigma$ inconnu et $n = 12 < 30$, population normale : loi de Student à 11 d.d.l. ».
2. Vérifier les conditions (normalité, $n \ge 30$, $nF \ge 5$…).
3. Écrire la formule littérale, puis la remplacer par les nombres.
4. Calculer la marge $E$, puis les deux bornes (garder 3 ou 4 décimales).
5. Conclure par une phrase avec l'unité et le niveau de confiance.
:::

Choisis dans les « Données » le quantile qui correspond : bilatéral, donc $1 - \alpha/2$ ; et le bon nombre de degrés de liberté.

:::retenir Fiche résumé du chapitre 4
- $\mu$, $\sigma$ connu : $\bar x \pm z_{1-\alpha/2}\,\sigma/\sqrt n$
- $\mu$, $\sigma$ inconnu : $\bar x \pm t_{n-1;1-\alpha/2}\,s^*/\sqrt n$, avec $s^{*2} = \frac n{n-1}s_n^2$
- $p$ : $F \pm z_{1-\alpha/2}\sqrt{F(1-F)/n}$ (si $n \ge 30$, $nF \ge 5$, $n(1-F) \ge 5$)
- $\sigma^2$ : $\left[\dfrac{(n-1)s^{*2}}{\chi^2_{1-\alpha/2}} ; \dfrac{(n-1)s^{*2}}{\chi^2_{\alpha/2}}\right]$, d.d.l. $n-1$
- Taille : $n \ge (z\sigma/C)^2$, arrondi **au-dessus**
- Deux populations : $z$ ou $t(n_1+n_2-2)$ avec $s_p^2$ ; Fisher pour les variances ; « **0** dans l'IC ? » ; « **1** dans l'IC ? »
- Quantiles bilatéraux : $1-\alpha/2$ (**1,96 ; 2,576 ; 1,645** pour 95 ; 99 ; 90 %)
:::
