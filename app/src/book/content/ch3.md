## 3.1 Échantillon, statistique, estimateur

:::idee Pourquoi ce chapitre ?
La population suit une loi connue en forme (Poisson, normale…) mais dont le paramètre $\theta$ est inconnu. On cherche une **recette** (un estimateur) qui fabrique, à partir de l'échantillon, une valeur proche de $\theta$. Deux questions : comment fabriquer une recette (moments, maximum de vraisemblance), et comment savoir si elle est bonne (biais, variance, efficacité). C'est exactement le contenu du TD n°1.
:::

:::darija
**Le paramètre**: l'7a9i9a li ma kan3rfouhach. **L'estimateur**: t-tari9a dyal l'7sab, kat3ti r9m jdid m3a kol échantillon. **L'estimation**: r9m li tle3 lik b les données dyalek.
:::

:::retenir Les définitions
- **Échantillon aléatoire simple** (EAS) de taille $n$ : $n$ variables $X_1, \dots, X_n$ **indépendantes et de même loi** que $X$ (i.i.d.). Tirage avec remise : indépendance ; sans remise : pas d'indépendance.
- **Réalisation** de l'échantillon : les valeurs observées $(x_1, \dots, x_n)$.
- **Loi de l'échantillon** : grâce à l'indépendance, c'est un produit : $g(x_1, \dots, x_n) = \displaystyle\prod_{i=1}^n f(x_i)$
- **Statistique** : toute fonction de l'échantillon qui **ne dépend d'aucun paramètre inconnu** ($\sum X_i$, $\bar X$, $\max X_i$…). C'est une variable aléatoire.
- **Estimateur** $\hat\theta = h(X_1, \dots, X_n)$ : une statistique utilisée pour approcher $\theta$ (la recette, **aléatoire**).
- **Estimation** : sa valeur sur les données observées (le gâteau, **un nombre**).
:::

Le produit des densités sert ensuite pour la vraisemblance, l'exhaustivité et l'information de Fisher.

:::piege
$\sum (X_i - \mu)^2$ n'est une statistique que si $\mu$ est **connu**. Si $\mu$ est inconnu, on ne peut pas la calculer.
:::

:::quiz
? $\mu$ est inconnu. $\sum (X_i - \mu)^2$ est-elle une statistique ?
( ) Oui
(x) Non
> Elle dépend de $\mu$, qui est inconnu : on ne peut pas la calculer.
? « La moyenne observée vaut 12,3 » : est-ce un estimateur ou une estimation ?
( ) Un estimateur
(x) Une estimation
> C'est un nombre, donc une estimation. L'estimateur est $\bar X$, la variable aléatoire.
? Que veut dire i.i.d. ?
(x) Indépendantes et identiquement distribuées
( ) Inconnues et identiquement distribuées
( ) Indépendantes et issues des données
> Indépendance, et même loi pour toutes les variables.
:::

## 3.2 Moyenne, variance, lois d'échantillonnage

:::retenir Moyenne et variance d'échantillon
- **Moyenne** : $E(\bar X) = \mu$ et $V(\bar X) = \dfrac{\sigma^2}n$
- **Sans remise** dans une population finie de taille $N$ : $V(\bar X) = \dfrac{\sigma^2}n \times \dfrac{N-n}{N-1}$
- $S_n^2 = \dfrac1n \sum (X_i - \bar X)^2$ vérifie $E(S_n^2) = \dfrac{n-1}n\,\sigma^2$ : elle est **biaisée** (elle sous-estime).
- $S^{*2} = \dfrac1{n-1}\sum (X_i - \bar X)^2 = \dfrac n{n-1}S_n^2$ vérifie $E(S^{*2}) = \sigma^2$ : elle est **sans biais**.
:::

:::idee Pourquoi n − 1 ?
Les écarts sont mesurés autour de $\bar X$, qui est elle-même calculée sur les mêmes données : les écarts paraissent un peu trop petits. On « perd » un degré de liberté, et diviser par $n-1$ corrige exactement ce défaut.
:::

:::darija
Hezz bezzaf d les échantillons o 7seb $\bar x$ dyal kol wa7ed: kolhom kaytjem3ou 7da $\mu$. Kol ma kber $n$, kol ma 9erbou, 7it l'écart-type dyal $\bar X$ houwa $\sigma/\sqrt n$.
:::

@viz bias-simulator | Répète l'expérience : la moyenne des $S_n^2$ reste sous $\sigma^2$, celle des $S^{*2}$ tombe dessus.

:::retenir Lois d'échantillonnage (échantillon normal)
1. $\bar X \sim \mathcal N\!\left(\mu, \dfrac{\sigma^2}n\right)$, donc $\dfrac{\bar X - \mu}{\sigma/\sqrt n} \sim \mathcal N(0 ; 1)$
2. $\dfrac{(n-1)S^{*2}}{\sigma^2} = \dfrac{nS_n^2}{\sigma^2} \sim \chi^2(n-1)$
3. $\bar X$ et $S^{*2}$ sont indépendantes, d'où $T = \dfrac{\bar X - \mu}{S^*/\sqrt n} \sim t(n-1)$. Si $n \ge 30$, $T \approx \mathcal N(0 ; 1)$
4. Deux échantillons indépendants : $\dfrac{S_1^{*2}/\sigma_1^2}{S_2^{*2}/\sigma_2^2} \sim F(n_1-1, n_2-1)$
:::

Ces quatre lois sont la base des intervalles de confiance (ch. 4) et des tests (ch. 5).

:::exemple Le robot du cours
Un robot remplit des boîtes ; le poids suit $\mathcal N(\mu ; 1,53^2)$. On prélève $n = 10$ boîtes. Quelle est la probabilité que la variance d'échantillon $S^{*2}$ soit inférieure à 4,41 ?
--
On utilise la loi n°2 : $\dfrac{9\,S^{*2}}{\sigma^2} \sim \chi^2(9)$.
--
$$P(S^{*2} < 4,41) = P\!\left(\frac{9S^{*2}}{\sigma^2} < \frac{9 \times 4,41}{1,53^2}\right) = P\big(\chi^2(9) < 16,95\big) \approx 0,95$$
:::

:::quiz
? $\sigma = 12$ et $n = 36$ :
= 4 ~0.001 $V(\bar X)$
= 2 ~0.001 écart-type de $\bar X$
> $V(\bar X) = 144/36 = 4$ ; écart-type $\sqrt 4 = 2$.
? Pour $n = 10$, on trouve $S_n^2 = 9$. Que vaut $S^{*2}$ ?
= 10 ~0.001 $S^{*2}$
> $\frac{10}9 \times 9 = 10$.
? Échantillon normal de taille 16 : quelle est la loi de $15\,S^{*2}/\sigma^2$ ?
( ) $t(15)$
(x) $\chi^2(15)$
( ) $\chi^2(16)$
( ) $\mathcal N(0 ; 1)$
> C'est la loi n°2 avec $n - 1 = 15$ degrés de liberté.
:::

## 3.3 Biais, EQM, convergence

:::idee Le jeu de fléchettes
Le centre de la cible est $\theta$ ; chaque échantillon est un lancer. Un bon estimateur a des fléchettes **centrées** (sans biais) et **groupées** (petite variance). L'erreur quadratique moyenne combine les deux défauts.
:::

:::darija
**Le biais**: wach f la moyenne katdreb f l'west dyal la cible. **La variance**: wach les tirs dyalek mjmou3in. **L'EQM** katjme3 bjouj. **Convergent**: kol ma zedti les données, kol ma 9rebti l l'7a9i9a.
:::

@fig flechettes | Règle le biais et la dispersion. Un tir légèrement décalé mais groupé peut battre un tir centré mais dispersé.

:::retenir Les définitions
- **Biais** : $b(\theta) = E(\hat\theta) - \theta$. **Sans biais** si $E(\hat\theta) = \theta$. **Asymptotiquement sans biais** si $b(\theta) \to 0$ quand $n \to \infty$.
- **Erreur quadratique moyenne** : $EQM(\hat\theta) = E\big[(\hat\theta - \theta)^2\big] = V(\hat\theta) + b(\theta)^2$. Si $\hat\theta$ est sans biais, $EQM = V(\hat\theta)$.
- **Efficacité relative** de deux estimateurs sans biais : $e(\hat\theta_1, \hat\theta_2) = \dfrac{V(\hat\theta_2)}{V(\hat\theta_1)}$ ; si $e > 1$, $\hat\theta_1$ est plus efficace.
- **Convergent** : pour tout $\varepsilon > 0$, $P(\lvert\hat\theta_n - \theta\rvert > \varepsilon) \to 0$. Condition suffisante : $E(\hat\theta_n) \to \theta$ **et** $V(\hat\theta_n) \to 0$.
:::

:::exemple TD n°1, exercice 8
On compare $\bar X$ et $T_n = \dfrac1{n+1}\sum X_i$ pour estimer $\mu$.

$E(T_n) = \dfrac{n\mu}{n+1}$, donc $b(T_n) = -\dfrac\mu{n+1}$ : biaisé, mais le biais tend vers 0 (asymptotiquement sans biais).
--
$V(T_n) = \dfrac{n\sigma^2}{(n+1)^2}$ et $EQM(T_n) = \dfrac{n\sigma^2 + \mu^2}{(n+1)^2}$
--
$\bar X$ est sans biais et $V(\bar X) = \sigma^2/n \to 0$ : convergent.
:::

:::piege
« Sans biais » ne veut pas dire « bon » : un estimateur sans biais mais très dispersé peut avoir une EQM plus grande qu'un estimateur légèrement biaisé. Exemple : $V = 4$, $b = 0$ donne $EQM = 4$ ; $V = 1$, $b = 1,5$ donne $EQM = 3,25$.
:::

:::quiz
? $E(\hat\theta) = \theta + 2/n$. L'estimateur est…
( ) sans biais
(x) biaisé, mais asymptotiquement sans biais
( ) biaisé, même pour $n$ très grand
> Le biais vaut $2/n$ : non nul, mais il tend vers 0.
? $V(\hat\theta) = 3$ et $b = 1$ : que vaut l'EQM ?
= 4 ~0.001 $EQM$
> $3 + 1^2 = 4$.
? Deux estimateurs sans biais ont pour variances 2 et 5. Calcule $e(\hat\theta_1, \hat\theta_2)$.
= 2.5 ~0.001 $e$
> $e = 5/2 = 2,5 > 1$ : $\hat\theta_1$, de variance 2, est le plus efficace.
:::

## 3.4 Méthode des moments

:::idee La balance
On met d'un côté ce que la théorie prévoit ($E(X)$, qui dépend de $\theta$), de l'autre ce qu'on observe ($\bar X$), et on résout l'égalité.
:::

:::darija
La loi kat9oul: la moyenne khassha tkoun $E(X)$. Les données kay9oulou: la moyenne hiya $\bar x$. **Dir bjoujhom metsawyin** o kherrej $\theta$. Ila 3ndek jouj paramètres, zid l'mou3adala dyal la variance.
:::

:::methode Méthode des moments
1. Calculer les moments théoriques $\mu_j(\theta) = E(X^j)$, autant que de paramètres.
2. Les égaler aux moments empiriques $M_j = \frac1n\sum X_i^j$ (d'abord $\mu_1(\theta) = \bar X$).
3. Résoudre en $\theta$ : la solution est $\hat\theta_M$.
:::

:::retenir Principe d'invariance
L'estimateur de $q(\theta)$ est $q(\hat\theta)$. Exemple, Bernoulli : $V(X) = p(1-p)$ est estimée par $\bar X(1 - \bar X)$.
:::

:::exemple L'exemple du cours
Densité $f(x) = (\theta+1)\,x^\theta$ sur $]0 ; 1[$. On calcule l'espérance :

$$E(X) = \int_0^1 (\theta+1)\,x^{\theta+1}\,dx = \frac{\theta+1}{\theta+2}$$
--
On pose $\dfrac{\theta+1}{\theta+2} = \bar X$.
--
On résout : $\hat\theta_M = \dfrac{2\bar X - 1}{1 - \bar X}$
:::

:::quiz
? Estimateur des moments de $\lambda$ pour une loi de Poisson ?
(x) $\bar X$
( ) $1/\bar X$
( ) $2\bar X$
> $E(X) = \lambda$, donc $\hat\lambda = \bar X$.
? Estimateur des moments de $\theta$ pour $\mathcal U([0, \theta])$ ?
( ) $\bar X$
(x) $2\bar X$
( ) $\max X_i$
> $E(X) = \theta/2$, donc $\hat\theta_M = 2\bar X$. Le maximum est l'EMV, pas l'estimateur des moments.
:::

## 3.5 Maximum de vraisemblance (EMV)

:::idee Le détective
On a observé des indices (les données). Le détective choisit le suspect $\theta$ qui rend ces indices **les plus probables**. Si on obtient 8 succès sur 10 essais, la valeur de $p$ qui explique le mieux ce résultat est $p = 0,8$.
:::

:::darija
3ndek les données, o kat9elleb 3la $\theta$ li kay3ti **akbar 7edd** bach tchouf had les données b7al li homa. Kandiro $\ln$ 7it kay7ewwel d-derb l l'jem3, o l'maximum kayb9a f nefs l'blassa.
:::

@viz likelihood | Déplace le paramètre et cherche le sommet de la vraisemblance.

:::methode EMV en 4 étapes, rédaction attendue au TD n°1
1. **Vraisemblance** : $L(\theta) = \displaystyle\prod_{i=1}^n f(x_i ; \theta)$ (produit grâce à l'indépendance).
2. **Log-vraisemblance** : $\ell(\theta) = \ln L(\theta) = \sum \ln f(x_i ; \theta)$ (le produit devient une somme).
3. **Équation de vraisemblance** : $\dfrac{\partial\ell}{\partial\theta} = 0$, on résout en $\theta$.
4. **Vérifier le maximum** : $\dfrac{\partial^2\ell}{\partial\theta^2} < 0$ (et que la solution est dans le domaine de $\theta$).
:::

:::retenir Résultats du TD n°1
| Loi | EMV | Remarque |
| Bernoulli $\mathcal B(p)$ | $\hat p = \bar X$ | sans biais |
| Binomiale $\mathcal B(m, p)$, $m$ connu | $\hat p = \bar X/m$ | sans biais |
| Géométrique (échecs avant 1er succès) | $\hat p = \dfrac1{1+\bar X}$ | biaisé |
| Poisson $\mathcal P(\lambda)$ | $\hat\lambda = \bar X$ | sans biais |
| Uniforme $\mathcal U([0, \theta])$ | $\hat\theta = X_{(n)} = \max X_i$ | biaisé ; $\frac{n+1}n X_{(n)}$ sans biais |
| Exponentielle $\mathcal E(\theta)$ | $\hat\theta = 1/\bar X$ | biaisé |
| Normale $\mathcal N(\mu, \sigma^2)$ | $\hat\mu = \bar X$, $\hat\sigma^2 = S_n^2$ | $S_n^2$ biaisée, corriger en $S^{*2}$ |
:::

:::piege
- L'EMV **maximise** la vraisemblance. La diapositive du cours écrit « minimise » : c'est une coquille, la définition juste en dessous ($L(\hat\theta) \ge L(\theta)$) montre qu'il s'agit d'un maximum.
- Loi uniforme $\mathcal U([0, \theta])$ : $L(\theta) = 1/\theta^n$ pour $\theta \ge \max x_i$. La dérivée ne s'annule jamais ; $L$ décroît, donc le maximum est **au bord** : $\hat\theta = X_{(n)}$. Ne pas dériver bêtement.
:::

:::quiz
? Pour Bernoulli, les données sont 1, 0, 1, 1, 0. Estimation de $p$ par maximum de vraisemblance ?
= 0.6 ~0.001 $\hat p$
> $\hat p = \bar x = 3/5 = 0,6$.
? Pour une loi exponentielle $\mathcal E(\theta)$, la moyenne observée vaut 4. Estimation de $\theta$ ?
= 0.25 ~0.001 $\hat\theta$
> $\hat\theta = 1/\bar x = 1/4$.
? Pourquoi passe-t-on au logarithme ?
( ) Parce que la vraisemblance est négative
(x) Parce que le produit devient une somme, plus facile à dériver
( ) Parce que cela déplace le maximum
> Et le maximum reste au même endroit, car $\ln$ est croissante.
:::

## 3.6 Exhaustivité et factorisation

:::idee Le résumé parfait
Un contrôleur teste 100 pièces (1 = défectueuse). Pour estimer la proportion de défauts, l'ordre des 0 et des 1 ne sert à rien : le nombre total de défauts $\sum X_i$ suffit. Une statistique exhaustive est un **résumé qui ne perd aucune information utile** sur $\theta$.
:::

:::darija
Une statistique **exhaustive** hiya résumé li ma kaydeyye3 walo 3la $\theta$. F Bernoulli, kafi t3ref ch7al mn succès: t-tartib dyalhom ma kayzid walo.
:::

:::retenir Les définitions
- **Statistique exhaustive** : $T$ est exhaustive si la loi de l'échantillon sachant $T = t$ **ne dépend pas de** $\theta$.
- **Théorème de factorisation** (Fisher-Neyman) : $T$ est exhaustive si et seulement si $L(x_1, \dots, x_n ; \theta) = g\big(T(x), \theta\big) \times h(x_1, \dots, x_n)$, où $h$ ne dépend pas de $\theta$. C'est la méthode utilisée au TD n°1.
- **Famille exponentielle** : si $L(x ; \theta) = \mathbb 1_A(x)\exp\Big[\sum_j C_j(\theta)T_j(x) + d(\theta) + S(x)\Big]$ avec $A$ indépendant de $\theta$, alors $(T_1, \dots, T_k)$ est exhaustive.
:::

| Loi | Statistique exhaustive | Famille exponentielle ? |
| Bernoulli, binomiale, Poisson, géométrique, exponentielle | $\sum X_i$ | oui |
| Normale ($\mu, \sigma^2$ inconnus) | $\big(\bar X, \sum(X_i - \bar X)^2\big)$ | oui |
| Uniforme $\mathcal U([0, \theta])$ | $X_{(n)} = \max X_i$ | non (le support dépend de $\theta$) |

:::exemple Factorisation pour Poisson
On écrit la vraisemblance :

$$L(\lambda) = \prod_{i=1}^n \frac{e^{-\lambda}\lambda^{x_i}}{x_i!}$$
--
On sépare ce qui contient $\lambda$ du reste :

$$L(\lambda) = \underbrace{e^{-n\lambda}\,\lambda^{\sum x_i}}_{g(\sum x_i,\ \lambda)} \times \underbrace{\frac1{\prod x_i!}}_{h(x)}$$
--
Donc $T = \sum X_i$ est exhaustive (et $\hat\lambda = \bar X = T/n$, fonction de $T$, l'est aussi).
:::

:::quiz
? Pour Bernoulli, $L = p^{\sum x_i}(1-p)^{n - \sum x_i} \times 1$. Quelle est la statistique exhaustive ?
(x) $\sum X_i$
( ) $\max X_i$
( ) $\prod X_i$
> $g$ ne dépend des données qu'à travers $\sum x_i$, et $h(x) = 1$.
? La loi $\mathcal U([0, \theta])$ appartient-elle à la famille exponentielle ?
( ) Oui
(x) Non, son support dépend de $\theta$
( ) Non, parce qu'elle est continue
> Le support $[0, \theta]$ dépend de $\theta$, ce que la définition interdit.
:::

## 3.7 Fisher, Cramér-Rao, efficacité

:::idee La limitation de vitesse
Aucun estimateur sans biais ne peut avoir une variance plus petite qu'un certain plancher : la **borne de Cramér-Rao**. L'**information de Fisher** mesure combien les données « parlent » de $\theta$ : plus il y a d'information, plus le plancher est bas. Un estimateur qui touche le plancher est **efficace**.
:::

:::darija
**L'information de Fisher**: ch7al les données kay3elmouna 3la $\theta$. **La borne de Cramér-Rao**: l'ard li 7tta estimateur sans biais ma y9der yhbet te7tha. Li wsel liha kansemmiwh **efficace**.
:::

@fig cramer | Ajoute des observations : l'information monte, le plancher descend.

:::retenir Les définitions
- **Information de Fisher** (une observation) : $I(\theta) = E\!\left[\left(\dfrac{\partial\ln f(X;\theta)}{\partial\theta}\right)^2\right] = -E\!\left[\dfrac{\partial^2\ln f(X;\theta)}{\partial\theta^2}\right]$
- **Échantillon i.i.d.** : $I_n(\theta) = n\,I(\theta)$
- **Borne de Cramér-Rao** : si $\hat\theta$ est sans biais, $V(\hat\theta) \ge \dfrac1{I_n(\theta)}$. Pour estimer $q(\theta)$ : $V(T) \ge \dfrac{q'(\theta)^2}{I_n(\theta)}$
- **Efficace** : sans biais **et** $V(\hat\theta) = BCR$. Efficacité : $\text{eff} = \dfrac{BCR}{V(\hat\theta)} \in [0 ; 1]$
- **Conditions de régularité** nécessaires : le support ne doit pas dépendre de $\theta$ (faux pour $\mathcal U([0, \theta])$).
:::

:::methode Calculer I(θ), la voie la plus rapide
1. Écrire $\ln f(X;\theta)$ pour **une** observation.
2. Dériver **deux fois** par rapport à $\theta$.
3. Prendre l'espérance en remplaçant $E(X)$ par sa valeur (souvent donnée dans l'énoncé), puis **changer le signe**.
:::

:::exemple Poisson, pas à pas
$\ln f(X;\lambda) = -\lambda + X\ln\lambda - \ln X!$
--
$\dfrac{\partial\ln f}{\partial\lambda} = -1 + \dfrac X\lambda$ puis $\dfrac{\partial^2\ln f}{\partial\lambda^2} = -\dfrac X{\lambda^2}$
--
$I(\lambda) = -E\!\left(-\dfrac X{\lambda^2}\right) = \dfrac{E(X)}{\lambda^2} = \dfrac1\lambda$, donc $I_n = \dfrac n\lambda$ et $BCR = \dfrac\lambda n$
--
$V(\bar X) = \dfrac{V(X)}n = \dfrac\lambda n = BCR$ et $\bar X$ est sans biais : elle est **efficace**.
:::

:::retenir Tableau de synthèse du TD n°1
| Loi | $I(\theta)$ | $BCR = 1/I_n$ | Conclusion |
| Bernoulli $\mathcal B(p)$ | $\dfrac1{p(1-p)}$ | $\dfrac{p(1-p)}n$ | $\bar X$ efficace |
| Binomiale $\mathcal B(m, p)$ | $\dfrac m{p(1-p)}$ | $\dfrac{p(1-p)}{nm}$ | $\bar X/m$ efficace |
| Géométrique (échecs) | $\dfrac1{p^2(1-p)}$ | $\dfrac{p^2(1-p)}n$ | EMV biaisé, asympt. efficace |
| Poisson $\mathcal P(\lambda)$ | $\dfrac1\lambda$ | $\dfrac\lambda n$ | $\bar X$ efficace |
| Exponentielle $\mathcal E(\theta)$ | $\dfrac1{\theta^2}$ | $\dfrac{\theta^2}n$ | EMV biaisé, asympt. efficace |
| Normale, paramètre $\mu$ | $\dfrac1{\sigma^2}$ | $\dfrac{\sigma^2}n$ | $\bar X$ efficace |
| Normale, paramètre $\sigma^2$ | $\dfrac1{2\sigma^4}$ | $\dfrac{2\sigma^4}n$ | $S^{*2}$ : $V = \frac{2\sigma^4}{n-1}$, non efficace |
| Uniforme $\mathcal U([0, \theta])$ | aucune | aucune | modèle non régulier |
:::

:::quiz
? Pour Poisson avec $n = 50$, que vaut la borne de Cramér-Rao ?
( ) $50/\lambda$
(x) $\lambda/50$
( ) $1/(50\lambda)$
> $BCR = 1/I_n = \lambda/n = \lambda/50$.
? Un estimateur sans biais a une variance égale à deux fois la BCR. Quelle est son efficacité ?
= 0.5 ~0.001 eff
> $\text{eff} = BCR/V = 1/2$ : il n'est donc pas efficace.
? Pourquoi ne peut-on pas appliquer Cramér-Rao à $\mathcal U([0, \theta])$ ?
(x) Son support dépend de $\theta$ : le modèle n'est pas régulier
( ) La loi n'a pas d'espérance
( ) L'échantillon n'est pas i.i.d.
> Les conditions de régularité ne sont pas vérifiées.
:::

## 3.8 Rao-Blackwell, Lehmann-Scheffé

:::darija
**Rao-Blackwell**: khoud estimateur sans biais o dowwezou mn l'résumé exhaustif, ma 3mmro ykhreb, y9der ghir yt7essen. **Lehmann-Scheffé**: ila l'résumé **complet** 7tta houwa, rah li 3ndek houwa l'a7sen, o wa7ed ma kaynch b7alou.
:::

:::retenir Les définitions
- **Statistique complète** : $T$ est complète si $E_\theta[\varphi(T)] = 0$ pour tout $\theta$ implique $\varphi = 0$ (presque partout). Pour Bernoulli et l'exponentielle, $\sum X_i$ est exhaustive et complète.
- **Rao-Blackwell** : si $\hat\theta$ est sans biais et $T$ exhaustive, alors $Z = E[\hat\theta \mid T]$ est sans biais et $V(Z) \le V(\hat\theta)$ (on « polit » l'estimateur).
- **Lehmann-Scheffé** : si de plus $T$ est complète, $Z$ est l'**unique ESBVM** (estimateur sans biais de variance minimale).
:::

:::methode Méthode d'examen
Un estimateur **sans biais** qui est **fonction d'une statistique exhaustive et complète** est l'ESBVM.

Exemples du cours : $\bar X$ est l'ESBVM de $p$ (Bernoulli) et de $\lambda$ (Poisson) ; $\bar X^2 - \bar X/n$ est l'ESBVM de $\lambda^2$.
:::

:::piege
Efficace implique ESBVM, mais un ESBVM n'est **pas toujours** efficace : pour l'exponentielle, $(n-1)/\sum X_i$ est l'ESBVM de $\theta$ mais n'atteint pas la borne.
:::

:::quiz
? Un estimateur efficace est l'ESBVM.
(x) Vrai
( ) Faux
> Il touche le plancher : aucun estimateur sans biais ne peut faire mieux.
? L'ESBVM est toujours efficace.
( ) Vrai
(x) Faux
> Contre-exemple : l'exponentielle.
:::

## 3.9 Comment ça tombe à l'examen

Les sept premiers exercices du TD n°1 suivent toujours le même plan, quelle que soit la loi. Il faut le connaître par cœur.

:::examen Le plan type d'un exercice d'estimation
Soit $(X_1, \dots, X_n)$ un échantillon i.i.d. de loi … de paramètre $\theta$ inconnu.

1. Déterminer l'estimateur du maximum de vraisemblance $\hat\theta_n$ (parfois aussi celui des moments).
2. Calculer l'information de Fisher $I(\theta)$, puis $I_n(\theta)$.
3. En déduire la borne de Cramér-Rao.
4. Montrer que $\hat\theta_n$ est sans biais et efficace (ou étudier son biais, et son efficacité asymptotique).
5. Justifier que $\hat\theta_n$ est exhaustif et convergent.
:::

:::methode La rédaction qui rapporte les points
1. $L$, puis $\ell$, puis $\ell' = 0$, puis $\ell'' < 0$. Encadrer le résultat.
2. Une seule observation ; $\ln f$, dérivée seconde, $-E(\dots)$ en remplaçant $E(X)$ ; puis « par additivité, $I_n = nI$ ».
3. $BCR = 1/I_n(\theta)$.
4. « Par linéarité de l'espérance, $E(\hat\theta) = \dots = \theta$ » ; « par indépendance, $V(\hat\theta) = \dots$ » ; comparer à la BCR. Si $\hat\theta$ est une fonction non linéaire de $\bar X$ (comme $1/\bar X$), dire qu'il est biaisé (inégalité de Jensen) mais asymptotiquement sans biais et efficace (propriétés de l'EMV).
5. Factoriser $L = g(T, \theta)\,h(x)$ ; convergence par la loi des grands nombres ($\bar X \to E(X)$) ou par $E \to \theta$ et $V \to 0$.
:::

:::exemple Exercice type complet
Densité $f(x;\theta) = \theta\,x^{\theta-1}$ sur $]0 ; 1[$, avec $\theta > 0$.

**1. Moments.** $E(X) = \displaystyle\int_0^1 \theta x^\theta\,dx = \frac\theta{\theta+1}$. On résout $\dfrac\theta{\theta+1} = \bar X$ : $\hat\theta_M = \dfrac{\bar X}{1 - \bar X}$
--
**2. Maximum de vraisemblance.** $L(\theta) = \theta^n\big(\prod x_i\big)^{\theta-1}$ ; $\ell(\theta) = n\ln\theta + (\theta-1)\sum\ln x_i$

$\ell'(\theta) = \dfrac n\theta + \sum\ln x_i = 0$, d'où $\hat\theta_{MV} = \dfrac{-n}{\sum\ln X_i}$ (positif car $\ln x_i < 0$) ; $\ell''(\theta) = -n/\theta^2 < 0$ : c'est un maximum.
--
**3. Fisher et Cramér-Rao.** $\ln f = \ln\theta + (\theta-1)\ln X$ ; $\dfrac{\partial^2\ln f}{\partial\theta^2} = -\dfrac1{\theta^2}$, donc $I(\theta) = \dfrac1{\theta^2}$, $I_n = \dfrac n{\theta^2}$, $BCR = \dfrac{\theta^2}n$
--
**4. Exhaustivité.** $L = \theta^n\exp\big[(\theta-1)\sum\ln x_i\big] \times 1$ : famille exponentielle, $T = \sum\ln X_i$ est exhaustive.
--
**5. Convergence.** $-\ln X$ suit $\mathcal E(\theta)$, de moyenne $1/\theta$. Par la loi des grands nombres, $-\frac1n\sum\ln X_i \to 1/\theta$, donc $\hat\theta_{MV} \to \theta$ : convergent.
--
**Application.** Données 0,8 ; 0,6 ; 0,9 ; 0,7 ; 0,5 : $\bar x = 0,7$ donne $\hat\theta_M = 2,33$ ; $\sum\ln x_i = \ln 0,1512 = -1,889$ donne $\hat\theta_{MV} = 5/1,889 \approx 2,65$. Les deux méthodes ne donnent pas toujours la même valeur.
:::

:::retenir Fiche résumé du chapitre 3
- EAS : **i.i.d.** ; $L = \prod f(x_i;\theta)$
- $E(\bar X) = \mu$, $V(\bar X) = \sigma^2/n$ ; $E(S_n^2) = \frac{n-1}n\sigma^2$ ; $E(S^{*2}) = \sigma^2$
- Normal : $\dfrac{\bar X-\mu}{\sigma/\sqrt n} \sim \mathcal N(0 ; 1)$ ; $\dfrac{(n-1)S^{*2}}{\sigma^2} \sim \chi^2(n-1)$ ; $\dfrac{\bar X-\mu}{S^*/\sqrt n} \sim t(n-1)$
- Biais $= E(\hat\theta) - \theta$ ; $EQM = V + b^2$ ; convergent si $E \to \theta$ et $V \to 0$
- Moments : $E(X) = \bar X$. EMV : $L \to \ell \to \ell' = 0 \to \ell'' < 0$
- Factorisation : $L = g(T, \theta)\,h(x)$ implique $T$ exhaustive
- $I(\theta) = -E[\partial^2\ln f/\partial\theta^2]$ ; $I_n = nI$ ; $BCR = 1/I_n$ ; efficace = sans biais **et** $V = BCR$
- Lehmann-Scheffé : sans biais + fonction d'une statistique exhaustive et complète = **ESBVM**
- Pièges : l'EMV **maximise** ; uniforme = non régulier ($\hat\theta = X_{(n)}$) ; géométrique du TD = échecs avant succès.
:::
