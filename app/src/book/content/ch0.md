## 0.1 On ne peut pas tout observer

Une université veut savoir quel pourcentage de ses 20 000 étudiants utilise l'IA pour réviser. Interroger tout le monde coûte trop cher. Elle interroge donc 500 étudiants au hasard, et 310 répondent oui. Que peut-on dire des 20 000 ?

:::idee La cuillère de soupe
Pour savoir si une grande marmite de soupe est assez salée, on ne boit pas toute la marmite : on goûte une cuillère, bien mélangée. La statistique inférentielle, c'est l'art de juger toute la marmite à partir de la cuillère, **en sachant combien on risque de se tromper**.
:::

:::darija
Bach t3ref wach chorba malha, ma katchrebch l'borma kamla: katkhelletha mzyan o katdou9 m3l9a. L'borma hiya **la population**, l'm3l9a hiya **l'échantillon**. Men l'm3l9a kat7kem 3la l'borma, walakin dima kayb9a chwiya dyal l'chekk: l'inférence kat7seb lik had l'chekk.
:::

:::retenir Le vocabulaire de base
- **Population** : tout l'ensemble étudié (les 20 000 étudiants, la marmite).
- **Échantillon** : la partie observée, tirée au hasard (les 500, la cuillère).
- **Paramètre** $\theta$ : un nombre inconnu qui décrit la population (ici la vraie proportion $p$).
- **Statistique** : un nombre calculé sur l'échantillon (ici $\hat p = 310/500 = 0,62$).
- **Inférence statistique** : généraliser à la population les résultats observés sur un échantillon.
:::

### Pourquoi a-t-on besoin des probabilités ?

Si l'université tire un autre groupe de 500 étudiants, elle n'obtiendra pas exactement 62 %, mais peut-être 60 % ou 64 %. Le résultat change d'un échantillon à l'autre : il dépend du hasard. Pour savoir de combien il peut varier, il faut un modèle du hasard, c'est-à-dire les probabilités (chapitre 2).

@fig sondage | Chaque point est un sondage de 500 étudiants. Tire plusieurs échantillons : les résultats se serrent autour de la vraie valeur.

:::quiz
? Dans l'exemple de l'université, que représente 0,62 ?
( ) Un paramètre de la population
(x) Une statistique calculée sur l'échantillon
( ) La taille de l'échantillon
> $\hat p = 310/500 = 0,62$ est calculé sur les 500 étudiants interrogés. Le paramètre $p$, lui, concerne les 20 000 et reste inconnu.
? On refait le sondage avec 500 autres étudiants. Que va-t-il se passer ?
( ) On retrouve exactement 62 %
(x) On obtient un résultat proche, mais en général différent
( ) On obtient n'importe quoi entre 0 et 100 %
> C'est la fluctuation d'échantillonnage : le résultat varie d'un échantillon à l'autre, et les probabilités disent de combien.
:::

## 0.2 Les trois questions de l'inférence

:::darija
Tlata d les questions, o l'module kamel fihom: **ch7al** t9riban? (estimation ponctuelle), **bin ch7al o ch7al?** (intervalle de confiance), **wach had l'klam ma39oul?** (test d'hypothèses).
:::

Toute la statistique inférentielle répond à trois questions sur le paramètre inconnu $\theta$. L'exemple fil rouge vient du TD n°2 : la durée de vie d'une batterie suit une loi normale d'écart-type $\sigma = 40$ h ; sur $n = 64$ batteries, la moyenne observée est $\bar x = 850$ h.

| Question | Outil | Réponse sur l'exemple |
| Combien vaut $\mu$ ? | Estimation ponctuelle (ch. 3) | $\hat\mu = \bar x = 850$ h |
| Entre quoi et quoi ? | Intervalle de confiance (ch. 4) | $\mu \in [840,2 ; 859,8]$ avec 95 % de confiance |
| Le fabricant annonce 860 h : a-t-il raison ? | Test d'hypothèse (ch. 5) | Non au risque 5 % : 860 est en dehors de l'intervalle |

@fig batteries | Déplace l'annonce du fabricant : le verdict change exactement quand elle sort de l'intervalle.

:::retenir L'ingrédient commun
Les trois réponses utilisent la même chose : **la loi de** $\bar X$. Ici

$$\bar X \sim \mathcal N\!\left(\mu, \frac{\sigma^2}{n}\right) \quad\text{avec}\quad \frac{\sigma}{\sqrt n} = \frac{40}{8} = 5$$
:::

### Et en IA / Data Science ?

- **Entraîner un modèle**, c'est estimer des paramètres à partir de données : c'est l'estimation (ch. 3). La régression linéaire utilise les moindres carrés, la régression logistique le maximum de vraisemblance.
- **Annoncer une précision** (« 92 % d'exactitude ± 2 % ») demande un intervalle de confiance (ch. 4).
- **Un A/B test** (la version B d'un site fait-elle mieux que A ?) est un test d'hypothèse (ch. 5).

:::quiz
? « La version B du site convertit-elle mieux que la version A ? » Quel outil ?
( ) Estimation ponctuelle
( ) Intervalle de confiance
(x) Test d'hypothèse
> On doit décider oui ou non à partir des données : c'est un test.
? Pour les batteries, combien vaut l'écart-type de $\bar X$ ?
= 5 ~0.001 $\sigma/\sqrt n$
> $\sigma/\sqrt n = 40/\sqrt{64} = 40/8 = 5$ h.
:::

## 0.3 Les notations

:::darija
$\mu$, $\sigma^2$, $p$ dyal **la population**: ma kan3rfouhomch. $\bar x$, $s^2$, $F$ dyal **l'échantillon**: kan7sbouhom. L'7erf l'kbir ($\bar X$) houwa 9bel ma nhezzou l'échantillon, l'7erf sghir ($\bar x$) houwa r9m li l9ina.
:::

| Notation | Signification |
| $X_1, \dots, X_n$ | l'échantillon **avant** le tirage (variables aléatoires) |
| $x_1, \dots, x_n$ | les valeurs observées **après** le tirage (des nombres) |
| $\mu, \sigma^2, p, \lambda, \theta$ | paramètres inconnus de la population |
| $\bar X = \frac1n \sum X_i$ | moyenne de l'échantillon |
| $S_n^2 = \frac1n \sum (X_i - \bar X)^2$ | variance de l'échantillon **biaisée** (divisée par $n$) |
| $S^{*2} = \frac1{n-1} \sum (X_i - \bar X)^2$ | variance **corrigée**, sans biais (divisée par $n-1$) |
| $F$ ou $\hat p$ | fréquence observée (proportion dans l'échantillon) |
| $z_q,\ t_{\nu;q},\ \chi^2_{\nu;q}$ | quantiles d'ordre $q$ des lois $\mathcal N(0 ; 1)$, Student $t(\nu)$, khi-deux $\chi^2(\nu)$ |

:::piege Le même objet a plusieurs noms dans les supports
Les supports du cours n'utilisent pas tous la même lettre pour la variance d'échantillon. Regarde toujours **par quoi on divise** : par $n$ (biaisée) ou par $n-1$ (corrigée).

| Support | divisée par $n$ (biaisée) | divisée par $n-1$ (corrigée) |
| Cours « Estimation ponctuelle » | $S^{*2}$ | $S^2$ |
| Cours « Intervalles de confiance » | $S^2$ | $\hat S^2$ |
| TD n°1, TD n°2 et cette application | $S_n^2$ | $S_n^{*2}$ (ou $S_{n-1}^2$) |
:::

:::retenir La relation à connaître
$$S^{*2} = \frac{n}{n-1}\, S_n^2$$
:::

:::quiz
? Dans les TD, la variance corrigée $S^{*2}$ est divisée par…
( ) $n$
(x) $n-1$
( ) $n+1$
> Corrigée = divisée par $n-1$ = sans biais.
? $n = 5$ et $S_n^2 = 8$. Que vaut $S^{*2}$ ?
= 10 ~0.001 $S^{*2}$
> $S^{*2} = \frac{5}{4} \times 8 = 10$.
:::
