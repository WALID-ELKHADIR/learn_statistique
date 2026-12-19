## 2.1 Variable aléatoire, loi, répartition

:::idee Pourquoi ce chapitre ?
Un échantillon tiré au hasard donne des résultats qui changent d'un tirage à l'autre. Pour mesurer ce hasard, on a besoin des variables aléatoires, de leur **espérance** (le centre), de leur **variance** (la dispersion) et des lois usuelles. Les chapitres 3, 4 et 5 utilisent sans arrêt ces règles de calcul.
:::

:::darija
Une variable aléatoire hiya r9m kay7eddedou l'hasard. **La loi** hiya l'lista: kol valeur m3a la probabilité dyalha, o l'majmou3 dima 1. **$F(x)$** kat9oul ch7al tjme3 dyal la probabilité mn lwl 7tta l $x$.
:::

Lance un dé : avant le lancer, on ne connaît pas le résultat. On note $X$ ce résultat futur : c'est une variable aléatoire (majuscule). Après le lancer, on lit une valeur, par exemple $x = 4$ (minuscule).

:::retenir Les définitions
- **Variable aléatoire discrète** : valeurs isolées $x_1, x_2, \dots$ (nombre de pièces défectueuses, de clients…). Sa loi est le tableau des $p_i = P(X = x_i)$, avec $\sum p_i = 1$.
- **Variable aléatoire continue** : toutes les valeurs d'un intervalle (poids, durée…). Sa loi est donnée par une **densité** $f$ : $f(x) \ge 0$ et $\displaystyle\int_{-\infty}^{+\infty} f(x)\,dx = 1$
- Probabilité d'un intervalle : $P(a \le X \le b) = \displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$
- **Fonction de répartition** : $F(x) = P(X \le x)$. Elle est croissante, va de 0 à 1 ; **en escalier** pour une v.a. discrète, **continue** pour une v.a. continue.
:::

@viz discrete-law {"law":"custom","values":[0,1,2],"probs":[0.2,0.5,0.3],"fixed":true} | La loi de l'exemple de la section suivante. Passe à la fonction de répartition pour voir l'escalier.

:::piege
Pour une variable **continue**, $P(X = a) = 0$ : une probabilité est une surface sous la densité, et un point n'a pas de surface. Donc $P(X \le a) = P(X < a)$.
:::

:::quiz
? $X$ a pour densité $f(x) = x/2$ sur $[0 ; 2]$ (et 0 ailleurs). Combien vaut $\int_0^2 f(x)\,dx$ ?
= 1 ~0.001 intégrale
> $f \ge 0$ et $\int_0^2 \frac x2\,dx = \left[\frac{x^2}4\right]_0^2 = 1$ : c'est bien une densité.
? Avec la même densité, calcule $P(X \le 1)$.
= 0.25 ~0.001 $P(X \le 1)$
> $\int_0^1 \frac x2\,dx = \frac14$.
:::

## 2.2 Espérance, variance et règles de calcul

:::idee La moyenne à long terme
L'**espérance** $E(X)$ est la moyenne qu'on obtiendrait en répétant l'expérience un très grand nombre de fois. Pour un dé : $E(X) = 3,5$. La **variance** $V(X)$ mesure à quel point les valeurs s'écartent de cette moyenne.
:::

:::darija
**L'espérance** hiya la moyenne ila 3awedti l'tajriba bezzaf d l'merrat. Machi darori tkoun valeur momkina: f n-nerd hiya 3,5. Ila zedti $b$ l kolchi, la variance ma katbeddelch, 7it kolchi t7errek b nefs l'9adr. Ila drebti f $a$, la variance kattdreb f $a^2$.
:::

:::retenir Les définitions
- **Espérance** (discrète) : $E(X) = \sum_i x_i\, p_i$
- **Espérance** (continue) : $E(X) = \displaystyle\int x f(x)\,dx$
- **Variance** : $V(X) = E\big[(X - E(X))^2\big] = E(X^2) - [E(X)]^2 \ge 0$
- **Écart-type** : $\sigma_X = \sqrt{V(X)}$

On note souvent $\mu = E(X)$ et $\sigma^2 = V(X)$.
:::

:::retenir Règles de calcul, à connaître par cœur
1. $E(aX + b) = a\,E(X) + b$
2. $V(aX + b) = a^2\,V(X)$ (le $+b$ disparaît, le $a$ sort au carré)
3. $E(X + Y) = E(X) + E(Y)$ **toujours**
4. $V(X + Y) = V(X) + V(Y)$ seulement si $X$ et $Y$ sont **indépendantes**
:::

:::methode Calculer une variance en 4 lignes
1. $E(X) = \sum x_i p_i$
2. $E(X^2) = \sum x_i^2 p_i$ (on met $x$ au carré, jamais $p$)
3. $[E(X)]^2$ = le résultat de la ligne 1, au carré
4. $V(X)$ = ligne 2 − ligne 3, puis vérifier que $V(X) \ge 0$
:::

:::exemple Une loi discrète
$X$ prend les valeurs 0, 1, 2 avec les probabilités 0,2 ; 0,5 ; 0,3.

| $x$ | $p$ | $x\,p$ | $x^2$ | $x^2 p$ |
| 0 | 0,2 | 0 | 0 | 0 |
| 1 | 0,5 | 0,5 | 1 | 0,5 |
| 2 | 0,3 | 0,6 | 4 | 1,2 |
| **Total** | 1 | **1,1** | | **1,7** |
--
$E(X) = 1,1$ ; $E(X^2) = 1,7$ ; $V(X) = 1,7 - 1,1^2 = 0,49$.
--
Pour $Y = 3X - 2$ : $E(Y) = 3 \times 1,1 - 2 = 1,3$ et $V(Y) = 9 \times 0,49 = 4,41$.
:::

:::retenir Le résultat le plus utilisé du module
Si $X_1, \dots, X_n$ sont indépendantes, de même espérance $\mu$ et de même variance $\sigma^2$, alors pour $\bar X = \frac1n(X_1 + \dots + X_n)$ :

$$E(\bar X) = \frac1n(\mu + \dots + \mu) = \mu$$

$$V(\bar X) = \frac1{n^2}(\sigma^2 + \dots + \sigma^2) = \frac{\sigma^2}n$$

Sens : la moyenne d'échantillon **vise juste en moyenne**, et plus $n$ est grand, **moins elle varie**.
:::

@viz clt-simulator | Tire des échantillons et regarde la moyenne : elle se centre sur $\mu$ et se resserre quand $n$ augmente.

:::piege
- $E(X^2) \ne [E(X)]^2$ : si c'était égal, la variance serait toujours nulle.
- $V(X - Y) = V(X) + V(Y)$ (indépendantes), **jamais** $V(X) - V(Y)$.
- $V(3X) = 9\,V(X)$ et $V(X + 5) = V(X)$.
:::

:::quiz
? $X$ vaut 2 ou 4 avec la même probabilité. Calcule :
= 3 ~0.001 $E(X)$
= 10 ~0.001 $E(X^2)$
= 1 ~0.001 $V(X)$
> $E(X) = 3$ ; $E(X^2) = \frac{4+16}2 = 10$ ; $V(X) = 10 - 9 = 1$.
? Pour $Y = 3X - 2$, sans refaire de tableau :
= 7 ~0.001 $E(Y)$
= 9 ~0.001 $V(Y)$
> $E(Y) = 3 \times 3 - 2 = 7$ ; $V(Y) = 3^2 \times 1 = 9$.
? $X_1$ et $X_2$ sont indépendantes, de variance 0,49 chacune. Quelle est la variance de $(X_1 + X_2)/2$ ?
= 0.245 ~0.0005 $V(\bar X)$
> $\frac{0,49 + 0,49}4 = 0,245$, c'est-à-dire $\sigma^2/n$ avec $n = 2$.
:::

## 2.3 Les lois discrètes usuelles

:::darija
Chouf chno kat7seb: mouhawala we7da (**Bernoulli**), ch7al mn succès f $n$ mouhawalat (**Binomiale**), ch7al d l'mouhawalat 7tta l lwl succès (**Géométrique**), ch7al mn 7aja w9e3 f wa7ed l'we9t (**Poisson**).
:::

:::methode Reconnaître la loi dans un énoncé
| Si l'énoncé dit… | alors la loi est… |
| une seule épreuve, succès ou échec | **Bernoulli** $\mathcal B(p)$ |
| $n$ épreuves indépendantes, on compte les succès | **Binomiale** $\mathcal B(n, p)$ |
| même chose mais tirage **sans remise** dans $N$ objets | **Hypergéométrique** $\mathcal H(n, p, N)$ |
| on répète jusqu'au **premier** succès | **Géométrique** $\mathcal G(p)$ |
| on répète jusqu'au $r$-ième succès | **Pascal** $(r, p)$ |
| on compte des événements dans un temps ou un espace (clients par minute, pannes par jour) | **Poisson** $\mathcal P(\lambda)$ |
:::

:::retenir Les lois discrètes (q = 1 − p)
| Loi | $P(X = k)$ | $E(X)$ | $V(X)$ |
| Uniforme sur $\{1, \dots, n\}$ | $\frac1n$ | $\frac{n+1}2$ | $\frac{n^2-1}{12}$ |
| Bernoulli $\mathcal B(p)$ | $p^k q^{1-k}$, $k \in \{0 ; 1\}$ | $p$ | $pq$ |
| Binomiale $\mathcal B(n, p)$ | $C_n^k\, p^k q^{n-k}$, $k = 0..n$ | $np$ | $npq$ |
| Hypergéométrique $\mathcal H(n, p, N)$ | $\dfrac{C_{Np}^k\, C_{Nq}^{n-k}}{C_N^n}$ | $np$ | $npq\,\frac{N-n}{N-1}$ |
| Géométrique $\mathcal G(p)$ | $p\,q^{k-1}$, $k \ge 1$ | $\frac1p$ | $\frac q{p^2}$ |
| Pascal $(r, p)$ | $C_{k-1}^{r-1}\, p^r q^{k-r}$, $k \ge r$ | $\frac rp$ | $\frac{rq}{p^2}$ |
| Poisson $\mathcal P(\lambda)$ | $e^{-\lambda}\,\dfrac{\lambda^k}{k!}$, $k \in \mathbb N$ | $\lambda$ | $\lambda$ |

Rappel : $C_n^k = \dfrac{n!}{k!\,(n-k)!}$ et $0! = 1$. La binomiale est une somme de $n$ Bernoulli indépendantes, d'où $E = np$ et $V = npq$ par les règles 3 et 4.
:::

@viz discrete-law {"law":"binomial","n":5,"p":0.25} | Change la loi et ses paramètres : regarde où se place l'espérance.

:::exemple Trois calculs types
**Binomiale.** QCM de 5 questions à 4 choix, réponses au hasard : $X \sim \mathcal B(5 ; 0,25)$.

$$P(X = 2) = C_5^2\,(0,25)^2(0,75)^3 = 10 \times 0,0625 \times 0,4219 \approx 0,264$$

et $E(X) = 5 \times 0,25 = 1,25$.
--
**Poisson.** 3 clients par minute en moyenne : $X \sim \mathcal P(3)$. $P(X = 0) = e^{-3} \approx 0,050$ ; $P(X = 2) = e^{-3}\,\frac{3^2}{2!} \approx 0,224$ ; $P(X \ge 1) = 1 - e^{-3} \approx 0,950$.
--
**Géométrique.** On lance un dé jusqu'au premier 6 : $P(X = 3) = \left(\frac56\right)^2 \times \frac16 \approx 0,116$ ; en moyenne $E(X) = 6$ lancers.
:::

:::piege La loi géométrique du TD n°1
Dans le **cours**, $X$ compte le nombre d'essais jusqu'au premier succès ($k \ge 1$, $E(X) = 1/p$). Dans l'**exercice 3 du TD n°1**, $X$ compte le nombre d'échecs avant le premier succès : $P(X = k) = p(1-p)^k$ pour $k \in \mathbb N$, et $E(X) = (1-p)/p$. Lis toujours la définition donnée dans l'énoncé.
:::

:::quiz
? 5 % des pièces sont défectueuses, on en contrôle 20. $X$ = nombre de défectueuses.
(x) $\mathcal B(20 ; 0,05)$
( ) $\mathcal P(20)$
( ) $\mathcal G(0,05)$
> $n = 20$ épreuves indépendantes, on compte les « succès » : binomiale.
? 4 commandes par heure en moyenne. $X$ = nombre de commandes en une heure.
( ) $\mathcal B(4 ; 0,5)$
(x) $\mathcal P(4)$
( ) $\mathcal G(0,25)$
> On compte des événements dans un temps : Poisson de paramètre 4.
? On appelle un ami jusqu'à ce qu'il réponde, chaque appel réussit avec probabilité 0,3. $X$ = nombre d'appels.
( ) $\mathcal B(0,3)$
( ) $\mathcal P(0,3)$
(x) $\mathcal G(0,3)$
> On répète jusqu'au premier succès : géométrique.
? 10 % des pièces sont défectueuses ; on en prend 4. Calcule :
= 0.2916 ~0.001 $P(X=1)$
= 0.4 ~0.001 $E(X)$
= 0.36 ~0.001 $V(X)$
> $X \sim \mathcal B(4 ; 0,1)$ : $P(X=1) = 4 \times 0,1 \times 0,9^3 = 0,2916$ ; $E = 0,4$ ; $V = 0,36$.
? 2 pannes par jour en moyenne (Poisson). Calcule :
= 0.135 ~0.002 $P(\text{aucune panne})$
= 0.865 ~0.002 $P(\text{au moins une})$
> $e^{-2} \approx 0,135$ ; $1 - e^{-2} \approx 0,865$.
:::

## 2.4 Uniforme et exponentielle

:::darija
**Uniforme**: kol l'blays f l'intervalle 3ndhom nefs l'7edd. **Exponentielle**: ch7al ghadi tsenna 7tta tw9e3 chi 7aja. $\alpha$ hiya l'me9loub dyal la durée moyenne: ila l'bola kat3ich 1000 h f la moyenne, $\alpha = 1/1000$.
:::

:::retenir Les lois continues
| Loi | Densité | $E(X)$ | $V(X)$ |
| Uniforme $\mathcal U([a, b])$ | $\dfrac1{b-a}$ sur $[a, b]$ | $\dfrac{a+b}2$ | $\dfrac{(b-a)^2}{12}$ |
| Exponentielle $\mathcal E(\alpha)$ | $\alpha\,e^{-\alpha x}$ pour $x \ge 0$ | $\dfrac1\alpha$ | $\dfrac1{\alpha^2}$ |

- Pour l'exponentielle : $F(x) = 1 - e^{-\alpha x}$ et $P(X > t) = e^{-\alpha t}$
- Elle modélise des **durées de vie** et des temps d'attente ; $\alpha$ est l'**inverse de la durée moyenne**.
:::

:::exemple Durée de vie d'une ampoule
Une ampoule dure en moyenne 1000 h, selon une loi exponentielle. Donc $\alpha = 1/1000$.
--
$P(X > 500) = e^{-500/1000} = e^{-0,5} \approx 0,607$
:::

@viz distribution-explorer {"dist":"exponential"} | La densité exponentielle décroît : les petites durées sont les plus fréquentes.

:::piege
Le cours note le paramètre de l'exponentielle $\alpha$, le TD n°1 le note $\theta$ : $f(x ; \theta) = \theta e^{-\theta x}$, $E(X) = 1/\theta$. **C'est la même loi.**
:::

:::quiz
? $X \sim \mathcal U([0 ; 10])$ : calcule
= 5 ~0.001 $E(X)$
= 8.33 ~0.01 $V(X)$
= 0.3 ~0.001 $P(X > 7)$
> $E = 5$ ; $V = 100/12 \approx 8,33$ ; $P(X > 7) = 3/10$.
? $X \sim \mathcal E(0,5)$ : calcule
= 2 ~0.001 $E(X)$
= 0.368 ~0.002 $P(X > 2)$
> $E = 1/0,5 = 2$ ; $P(X > 2) = e^{-0,5 \times 2} = e^{-1} \approx 0,368$.
:::

## 2.5 La loi normale

:::idee La courbe en cloche
La plupart des valeurs sont proches de la moyenne, et les valeurs extrêmes sont rares. La loi normale apparaît dès qu'on additionne **beaucoup de petits effets indépendants**. C'est pour cela que $\bar X$ suit (presque) une loi normale.
:::

:::darija
Aghlabiyat n-nas 9rab mn la moyenne, o li b3ad bezzaf 9lal. **Centrer-réduire** ya3ni tsewwel: ch7al mn écart-type b3id 3la la moyenne? B had s-so2al, table we7da katkfi l ga3 les lois normales.
:::

@viz normal-explorer | Pour la loi centrée réduite, 95 % de la surface se trouve entre −1,96 et 1,96.

:::retenir Ce qu'il faut savoir faire
- **Loi normale** $X \sim \mathcal N(\mu, \sigma^2)$ : $f(x) = \dfrac1{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}$, avec $E(X) = \mu$ et $V(X) = \sigma^2$
- **Centrer-réduire** : $Z = \dfrac{X - \mu}\sigma \sim \mathcal N(0 ; 1)$. On lit ensuite $\Phi(z) = P(Z \le z)$ dans la table.
- **Symétrie** : $\Phi(-z) = 1 - \Phi(z)$
- **Entre deux valeurs** : $P(a < X < b) = \Phi\!\left(\dfrac{b-\mu}\sigma\right) - \Phi\!\left(\dfrac{a-\mu}\sigma\right)$
- **Quantile** : la valeur $x_q$ telle que $P(X \le x_q) = q$ vaut $x_q = \mu + z_q\,\sigma$
- **Valeurs à connaître** : $z_{0,95} = 1,645$ ; $z_{0,975} = 1,96$ ; $z_{0,995} = 2,576$
- **Moyenne** : si les $X_i \sim \mathcal N(\mu, \sigma^2)$ sont i.i.d., $\bar X \sim \mathcal N(\mu, \sigma^2/n)$. Si la population n'est pas normale, c'est vrai approximativement dès que $n \ge 30$.
:::

:::exemple Tailles d'étudiants
La taille suit $\mathcal N(170 ; 10^2)$ (en cm).

$P(X < 185) = P\!\left(Z < \dfrac{185 - 170}{10}\right) = \Phi(1,5) \approx 0,9332$
--
$P(160 < X < 185) = \Phi(1,5) - \Phi(-1) = 0,9332 - (1 - 0,8413) \approx 0,7745$
--
Taille dépassée par seulement 10 % des étudiants : $x_{0,90} = 170 + 1,2816 \times 10 \approx 182,8$ cm.
:::

:::piege
On divise par l'**écart-type** $\sigma$, pas par la variance $\sigma^2$. Dans $\mathcal N(170 ; 10^2)$, $\sigma = 10$. Attention aussi au cours IC qui écrit parfois $\mathcal N(\mu, 4)$ pour une variance de 4, donc $\sigma = 2$.
:::

:::quiz
? $X \sim \mathcal N(50 ; 4^2)$. Calcule :
= 0.9772 ~0.001 $P(X < 58)$
= 0.6827 ~0.001 $P(46 < X < 54)$
> $\Phi(2) = 0,9772$ ; $\Phi(1) - \Phi(-1) = 0,6827$.
? Même loi : quelle valeur est dépassée par 5 % des observations ?
= 56.58 ~0.02 $x_{0,95}$
> $50 + 1,645 \times 4 = 56,58$.
:::

## 2.6 Khi-deux, Student, Fisher

:::darija
**Khi-deux**: majmou3 dyal des carrés, dakchi 3lach dima positif, o kankhdmou bih m3a la variance. **Student**: b7al la normale walakin l'atraf dyalha tkhan, 7it ma kan3rfouch $\sigma$. **Fisher**: kat9aren jouj variances.
:::

:::retenir Trois lois dérivées de la normale
Soient $Z, Z_1, \dots, Z_n$ des variables $\mathcal N(0 ; 1)$ indépendantes.

- **Khi-deux** : $\chi^2(n) = Z_1^2 + \dots + Z_n^2$. Toujours positive, non symétrique ; $E = n$, $V = 2n$
- **Student** : $T = \dfrac Z{\sqrt{Y/n}}$ avec $Y \sim \chi^2(n)$ indépendante de $Z$. Symétrique, comme $\mathcal N(0 ; 1)$ mais avec des queues plus épaisses ; quand $n$ grandit, $t(n) \to \mathcal N(0 ; 1)$
- **Fisher-Snedecor** : $F = \dfrac{X/n}{Y/m}$ avec $X \sim \chi^2(n)$, $Y \sim \chi^2(m)$ indépendantes. Positive ; propriété $F_q(n, m) = \dfrac1{F_{1-q}(m, n)}$

Leurs densités ne sont pas à connaître : on lit leurs quantiles dans des tables.
:::

@viz distribution-explorer {"dist":"student","df":4,"compareNormal":true} | Augmente les degrés de liberté : Student se confond peu à peu avec la normale.

| Loi | Elle sert à… | Chapitres |
| $\mathcal N(0 ; 1)$ | moyenne avec $\sigma$ connu ; proportion | 4, 5 |
| Student $t(n-1)$ | moyenne avec $\sigma$ inconnu | 4, 5 |
| Khi-deux $\chi^2(n-1)$ | variance ; tests d'adéquation et d'indépendance | 3, 4, 5 |
| Fisher $F(n_1-1, n_2-1)$ | comparer deux variances | 4, 5 |

:::methode Lire une table
- **Student** : ligne = degrés de liberté $\nu$, colonne = ordre $q$. Ex. $t_{9;0,975} = 2,262$.
- **Khi-deux** : ligne = $\nu$, colonne = ordre $q$. Ex. $\chi^2_{9;0,95} = 16,919$. Il faut souvent **deux valeurs** ($q = \alpha/2$ et $1-\alpha/2$) car la loi n'est pas symétrique.
- **Fisher** : $F_{5\,;\,10\,;\,0,95} = 3,326$ (5 au numérateur, 10 au dénominateur).
:::

:::quiz
? Lis dans les tables (page « Tables » du menu) :
= 2.086 ~0.002 $t_{20;0,975}$
= 9.488 ~0.005 $\chi^2_{4;0,95}$
> Student ligne 20, colonne 0,975 ; khi-deux ligne 4, colonne 0,95.
? Une variable $\chi^2(n)$ peut être négative.
( ) Vrai
(x) Faux
> C'est une somme de carrés.
? Pour $n$ grand, $t_{n;0,975}$ est proche de 1,96.
(x) Vrai
( ) Faux
> Student tend vers la loi normale.
:::

## 2.7 Comment ça tombe à l'examen

:::examen Les questions types
- « Vérifier que c'est une loi de probabilité ; calculer $E(X)$, $V(X)$, $F(x)$ » (tableau ou densité).
- « Calculer $E(aX+b)$, $V(aX+b)$, $E(\bar X)$, $V(\bar X)$ » avec les règles.
- « Reconnaître la loi et calculer une probabilité » (binomiale, Poisson, exponentielle).
- « Centrer-réduire et lire la table » pour une loi normale ; trouver un quantile.
- Les rappels du TD n°1 donnent souvent $E$ et $V$ de la loi : à utiliser directement.
:::

:::retenir Fiche résumé du chapitre 2
- $E(X) = \sum x_i p_i$ ; $V(X) = E(X^2) - [E(X)]^2$
- $E(aX+b) = aE(X)+b$ ; $V(aX+b) = a^2V(X)$ ; $V(X+Y) = V(X)+V(Y)$ si **indépendantes**
- $E(\bar X) = \mu$ et $V(\bar X) = \sigma^2/n$
- Bernoulli $(p, pq)$ ; binomiale $(np, npq)$ ; géométrique $(1/p, q/p^2)$ ; Poisson $(\lambda, \lambda)$
- Uniforme $\left(\frac{a+b}2, \frac{(b-a)^2}{12}\right)$ ; exponentielle $(1/\alpha, 1/\alpha^2)$, $P(X > t) = e^{-\alpha t}$
- $Z = (X-\mu)/\sigma \sim \mathcal N(0 ; 1)$ ; $\Phi(-z) = 1 - \Phi(z)$ ; $x_q = \mu + z_q\sigma$ ; **1,645 / 1,96 / 2,576**
- $\chi^2(n)$ : somme de $n$ carrés de $\mathcal N(0 ; 1)$ ; Student : $Z/\sqrt{\chi^2(n)/n}$ ; Fisher : rapport de deux $\chi^2$ divisés par leurs d.d.l.
:::
