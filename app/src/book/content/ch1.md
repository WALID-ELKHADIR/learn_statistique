## 1.1 Vocabulaire et types de variables

:::idee Pourquoi ce chapitre ?
Avant de généraliser (inférence), il faut savoir **décrire** ce qu'on a observé. Ce chapitre donne le vocabulaire et les deux nombres qui reviendront partout : la moyenne et la variance. Aux chapitres 3 à 5, la moyenne d'échantillon $\bar x$ et la variance $s^2$ deviennent des estimateurs.
:::

:::darija
La variable hiya l'7aja li kan9elbou 3liha 3end kol wa7ed. Ila l'jwab **kelma** (filière, loun), hiya qualitative. Ila l'jwab **r9m**, hiya quantitative: discrète ila kat3eddha (3adad l'khout), continue ila kat9issha (toul, wzen).
:::

:::retenir Les définitions
- **Population** : ensemble des individus étudiés. **Individu** (unité statistique) : un élément de la population.
- **Échantillon** : partie de la population prélevée.
- **Caractère** (variable statistique) : ce qu'on observe sur chaque individu.
- **Recensement** : on étudie tous les individus (exhaustif). **Sondage** : on n'étudie qu'un échantillon (non exhaustif).
- **Série statistique** : données brutes $x_1, \dots, x_n$. **Distribution** : données regroupées par modalités, valeurs ou classes.
:::

| Type | Sous-type | Exemples |
| **Qualitative** (modalités) | nominale (sans ordre) | couleur des yeux, nationalité, code postal |
| | ordinale (avec ordre) | mention, niveau d'étude, satisfaction |
| | dichotomique (2 modalités) | oui / non, succès / échec |
| **Quantitative** (valeurs) | discrète (valeurs isolées) | nombre d'enfants, nombre de pannes |
| | continue (intervalle, classes) | taille, poids, temps, durée |

:::piege
Un nombre qui sert de **code** (code postal, numéro d'étudiant) est une variable qualitative nominale : faire sa moyenne n'a aucun sens. Un **rang** (1er, 2e…) est ordinal.
:::

:::quiz
? Quel est le type de la variable « nombre de messages reçus par jour » ?
( ) Qualitative ordinale
(x) Quantitative discrète
( ) Quantitative continue
> On compte des messages : des valeurs isolées 0, 1, 2…
? Quel est le type de la variable « groupe sanguin » ?
(x) Qualitative nominale
( ) Qualitative ordinale
( ) Quantitative discrète
> A, B, AB, O sont des modalités sans ordre.
? Un sondage est une méthode exhaustive.
( ) Vrai
(x) Faux
> C'est le recensement qui est exhaustif.
:::

## 1.2 Tableaux statistiques

:::darija
**L'effectif** houwa ch7al mn merra tl3at l'valeur. **La fréquence** hiya l'effectif m9soum 3la l'total. **Cumulée** ya3ni katjme3 mn lfo9 l te7t, o khassek twsel dima l 1 f l'akher.
:::

Pour chaque modalité ou classe $i$ (il y en a $k$), on calcule :

:::retenir Effectifs et fréquences
- **Effectif** $n_i$ ; **fréquence** $f_i = \dfrac{n_i}{n}$ ; contrôles : $\sum n_i = n$ et $\sum f_i = 1$.
- **Effectifs cumulés croissants** $N_i^+ = n_1 + \dots + n_i$ : se lit « au plus » (ou « moins de » la borne supérieure, pour des classes).
- **Effectifs cumulés décroissants** $N_i^- = n_i + \dots + n_k = n - N_{i-1}^+$ : se lit « au moins ».
- **Fréquences cumulées** $F_i^+$ et $F_i^-$, avec la relation $F_i^+ + F_{i+1}^- = 1$.
:::

:::exemple Temps de réponse d'une API, en ms
On a mesuré le temps de réponse de $n = 20$ requêtes.

| Classe | $n_i$ | $N_i^+$ | $N_i^-$ | $f_i$ | $F_i^+$ | centre $c_i$ |
| [100 ; 150[ | 4 | 4 | 20 | 0,20 | 0,20 | 125 |
| [150 ; 200[ | 7 | 11 | 16 | 0,35 | 0,55 | 175 |
| [200 ; 250[ | 4 | 15 | 9 | 0,20 | 0,75 | 225 |
| [250 ; 300[ | 3 | 18 | 5 | 0,15 | 0,90 | 275 |
| [300 ; 350[ | 2 | 20 | 2 | 0,10 | 1 | 325 |
--
**Lire** $N_2^+ = 11$ : 11 requêtes ont mis **moins de** 200 ms.
--
**Lire** $F_4^- = 0,15 + 0,10 = 0,25$ : 25 % des requêtes ont mis **au moins** 250 ms.
:::

:::piege
- Pas de cumulés pour une variable nominale (il n'y a pas d'ordre).
- Classe $[a ; b[$ : une valeur égale à $b$ va dans la classe **suivante**.
- Variable discrète : « au plus 2 » veut dire $\le 2$, mais « moins de 2 » veut dire $\le 1$.
:::

:::quiz
? Avec le tableau de l'API, que signifie $N_3^+ = 15$ ?
(x) 15 requêtes ont mis moins de 250 ms
( ) 15 requêtes ont mis au moins 200 ms
( ) 15 requêtes ont mis entre 200 et 250 ms
> $N^+$ se lit « moins de la borne supérieure » : ici 250 ms.
? Quelle proportion des requêtes a mis au moins 200 ms ?
= 0.45 ~0.001 $F_3^-$
> $F_3^- = 0,20 + 0,15 + 0,10 = 0,45$, soit 45 %.
? Combien vaut $F_2^+ + F_3^-$ ?
= 1 ~0.001 somme
> $0,55 + 0,45 = 1$ : c'est la relation de contrôle $F_i^+ + F_{i+1}^- = 1$.
:::

## 1.3 Représentations graphiques

:::darija
F l'histogramme, li kay7seb hiya **la surface** dyal l'moustatil, machi ghir t-toul. Ila kant chi classe 3rida 3la lokhrin, khassek t9sem l'effectif 3la l'3erd 9bel ma trsem.
:::

| Type de variable | Effectifs ou fréquences | Cumulés |
| Qualitative | bâtons, barres, diagramme circulaire ($\alpha_i = f_i \times 360°$) | aucun (sauf ordinale : bâtons) |
| Quantitative discrète | diagramme en bâtons (bâtons séparés) | courbe en escalier |
| Quantitative continue | histogramme (rectangles collés) | courbe continue (segments) |

:::retenir Histogramme à amplitudes inégales
L'œil compare des **surfaces**. Si les classes n'ont pas la même amplitude $a_i$, on corrige la hauteur avec l'amplitude de référence $a_0$ (la plus petite amplitude commune) :

$$n_i^c = n_i \times \frac{a_0}{a_i} \qquad \left(\text{ou } f_i^c = f_i \times \frac{a_0}{a_i}\right)$$

La **courbe cumulative continue** relie les points (borne supérieure, $F_i^+$), en partant de (première borne, 0).
:::

@viz histogram {"classes":[{"a":0,"b":10,"n":8},{"a":10,"b":20,"n":14},{"a":20,"b":30,"n":10},{"a":30,"b":50,"n":8}],"showCorrection":true} | Durée de trajet de 40 étudiants (exercice du mini-examen) : la dernière classe est deux fois plus large.

:::quiz
? Quel graphique pour la variable « taille des étudiants, en classes » ?
( ) Diagramme en bâtons
(x) Histogramme
( ) Diagramme circulaire
> Variable quantitative continue regroupée en classes : histogramme, rectangles collés.
? Deux classes $[0 ; 10[$ et $[10 ; 30[$ ont chacune 10 individus. Avec $a_0 = 10$, quelle est la hauteur corrigée du rectangle de $[10 ; 30[$ ?
= 5 ~0.001 $n^c$
> $10 \times \frac{10}{20} = 5$ : classe deux fois plus large, rectangle deux fois moins haut.
:::

## 1.4 Mode, moyenne, médiane, quartiles

:::darija
**Le mode**: li kayt3awed ktr. **La médiane**: li f l'west mn be3d ma tretteb kolchi. **La moyenne**: l'mizan. Ila dkhel wa7ed ghani bezzaf l l'9ism, la moyenne dyal l'flous kattle3, walakin la médiane ma kat7essch bih.
:::

:::retenir Le mode
Valeur (ou modalité) **la plus fréquente**. Pour des classes, la classe modale est celle de plus grand effectif (après correction si les amplitudes diffèrent), et le cours donne :

$$M_o = x_i + a_i\, \frac{n_i - n_{i-1}}{(n_i - n_{i-1}) + (n_i - n_{i+1})}$$

où $[x_i ; x_{i+1}[$ est la classe modale, $a_i$ son amplitude, $n_{i-1}$ et $n_{i+1}$ les effectifs des classes voisines.
:::

:::retenir La moyenne
- Série : $\bar x = \dfrac1n \sum x_i$
- Distribution : $\bar x = \dfrac1n \sum n_i x_i$
- Classes ($c_i$ = centre) : $\bar x = \dfrac1n \sum n_i c_i$
:::

@fig balance | Tire le dernier point vers la droite : la moyenne le suit, la médiane ne bouge pas.

:::retenir La médiane
Valeur qui partage l'effectif **en deux moitiés**.

- Série : on range par ordre croissant. Si $n$ est impair, $M_e = x_{((n+1)/2)}$. Si $n = 2k$ est pair, $M_e = \dfrac{x_{(k)} + x_{(k+1)}}2$.
- Classes : on repère la classe où $F^+$ passe 0,5, puis on interpole : $M_e = x_i + a_i\, \dfrac{0,5 - F(x_i)}{F(x_{i+1}) - F(x_i)}$
:::

:::retenir Les quartiles
$Q_1$, $Q_2 = M_e$ et $Q_3$ partagent l'effectif **en quatre**. Pour des classes, même interpolation avec 0,25 ou 0,75 :

$$Q_p = x_i + a_i\, \frac{p - F(x_i)}{F(x_{i+1}) - F(x_i)}$$

Pour une série rangée, le cours distingue quatre cas selon le reste de $n$ divisé par 4 :

| $n$ | $Q_1$ | $Q_2$ | $Q_3$ |
| $4p$ | $\frac{x_{(p)}+x_{(p+1)}}2$ | $\frac{x_{(2p)}+x_{(2p+1)}}2$ | $\frac{x_{(3p)}+x_{(3p+1)}}2$ |
| $4p+1$ | $\frac{x_{(p)}+x_{(p+1)}}2$ | $x_{(2p+1)}$ | $\frac{x_{(3p+1)}+x_{(3p+2)}}2$ |
| $4p+2$ | $x_{(p+1)}$ | $\frac{x_{(2p+1)}+x_{(2p+2)}}2$ | $x_{(3p+2)}$ |
| $4p+3$ | $x_{(p+1)}$ | $x_{(2p+2)}$ | $x_{(3p+3)}$ |
:::

:::exemple Indicateurs de position de l'API
**Mode.** Classe modale $[150 ; 200[$ ($n_i = 7$, voisines 4 et 4) :

$$M_o = 150 + 50 \times \frac{7-4}{(7-4)+(7-4)} = 175 \text{ ms}$$
--
**Moyenne.** $\sum n_i c_i = 4 \times 125 + 7 \times 175 + 4 \times 225 + 3 \times 275 + 2 \times 325 = 4100$, donc $\bar x = 4100/20 = 205$ ms.
--
**Médiane.** 0,5 est entre $F = 0,20$ et $F = 0,55$ : classe $[150 ; 200[$.

$$M_e = 150 + 50 \times \frac{0,5 - 0,20}{0,55 - 0,20} \approx 192,86 \text{ ms}$$
--
**Quartiles.** $Q_1 = 150 + 50 \times \dfrac{0,25 - 0,20}{0,35} \approx 157,14$ ms. Pour $Q_3$, 0,75 tombe exactement sur $F(250)$, donc $Q_3 = 250$ ms.
:::

@viz cumulative-curve {"kind":"continuous","classes":[{"a":100,"b":150,"n":4},{"a":150,"b":200,"n":7},{"a":200,"b":250,"n":4},{"a":250,"b":300,"n":3},{"a":300,"b":350,"n":2}],"showQuantiles":true} | La médiane se lit sur la courbe cumulative : on part de 0,5 à gauche, on rejoint la courbe, on descend.

:::piege
La moyenne est **sensible aux valeurs extrêmes** ; la médiane et le mode ne le sont pas. Pour des classes, la moyenne se calcule avec les **centres** $c_i$, jamais avec les bornes.
:::

:::quiz
? Série : 2, 2, 3, 8, 10. Calcule la moyenne, la médiane et le mode.
= 5 ~0.001 moyenne
= 3 ~0.001 médiane
= 2 ~0.001 mode
> $\bar x = 25/5 = 5$ ; la 3e valeur rangée est 3 ; la valeur la plus fréquente est 2.
? On remplace 10 par 100. Lequel des trois indicateurs change ?
(x) La moyenne
( ) La médiane
( ) Le mode
> Seule la moyenne change : elle passe à $115/5 = 23$.
:::

## 1.5 Indicateurs de dispersion

:::darija
Jouj d l'a9sam 3ndhom moyenne 10. F lwl kolchi jab bin 9 o 11, f tani kayn li jab 2 o kayn li jab 18. La moyenne we7da, walakin l'7ala machi we7da. **La variance** hiya li katferre9 binathom, o **l'écart-type** (racine dyalha) kayrje3 l nefs l'unité.
:::

:::retenir Les formules
- **Étendue** : $x_{max} - x_{min}$. **Intervalle interquartile** : $IIQ = Q_3 - Q_1$ (insensible aux extrêmes).
- **Variance** (descriptive, divisée par $n$) : $V(x) = \dfrac1n \sum n_i (x_i - \bar x)^2 = \dfrac1n \sum n_i x_i^2 - \bar x^2$
- **Écart-type** : $\sigma = \sqrt{V(x)}$, dans la même unité que les données.
- **Coefficient de variation** : $CV = \sigma/\bar x$, sans unité, pour comparer des séries.
- **Écart absolu moyen** : $\dfrac1n \sum n_i\, \lvert x_i - \bar x\rvert$
:::

:::exemple Dispersion de l'API
$\sum n_i c_i^2 = 4 \times 125^2 + 7 \times 175^2 + 4 \times 225^2 + 3 \times 275^2 + 2 \times 325^2 = 917\,500$
--
$V = \dfrac{917\,500}{20} - 205^2 = 45\,875 - 42\,025 = 3850$
--
$\sigma = \sqrt{3850} \approx 62,05$ ms ; $CV = 62,05/205 \approx 30,3\ \%$
--
$IIQ = 250 - 157,14 = 92,86$ ms : la moitié centrale des requêtes tient dans un intervalle de 93 ms environ.
:::

@viz dispersion-compare | Compare les séries : c'est la variance qui mesure l'étalement autour de la moyenne.

:::piege
Ici la variance est divisée par $n$ : c'est la variance **descriptive**. Au chapitre 3, pour **estimer** la variance d'une population, on divisera par $n-1$.
:::

:::quiz
? Série 4, 6, 8 : calcule la variance (divisée par $n$), l'écart-type et le CV (en %).
= 2.667 ~0.01 $V$
= 1.633 ~0.01 $\sigma$
= 27.2 ~0.2 $CV$ (%)
> $V = \frac{16+36+64}3 - 36 = 2,67$ ; $\sigma = 1,63$ ; $CV = 1,63/6 \approx 27,2\ \%$.
? Si on multiplie toutes les valeurs par 2 et qu'on ajoute 3, la variance est…
( ) multipliée par 2
(x) multipliée par 4
( ) multipliée par 4, plus 3
( ) inchangée
> Le +3 décale tout sans changer la dispersion ; le 2 sort au carré.
:::

## 1.6 Comment ça tombe à l'examen

:::examen Les questions types
- « Donner le type de chaque variable » ; « construire le tableau des effectifs, fréquences et cumulés ».
- « Interpréter $N_3^+$ » ou « quelle proportion a au moins… ? » : une phrase avec **au plus / au moins**.
- « Calculer la moyenne, la médiane, le mode, les quartiles, la variance, l'écart-type, le CV » à partir de données groupées en classes.
- « Tracer l'histogramme » : vérifier d'abord si les amplitudes sont égales.
:::

:::methode Données en classes
1. Compléter le tableau : $n_i$, $f_i$, $F_i^+$, centres $c_i$, $n_i c_i$, $n_i c_i^2$.
2. Moyenne $= \sum n_i c_i / n$ ; variance $= \sum n_i c_i^2/n - \bar x^2$.
3. Médiane et quartiles : repérer la classe avec $F^+$, puis interpoler.
4. Mode : classe modale, puis formule avec les effectifs voisins.
5. Conclure par une phrase dans l'unité des données.
:::

:::retenir Fiche résumé du chapitre 1
- $f_i = n_i/n$ ; $N_i^+$ = **au plus** ; $N_i^-$ = **au moins** ; $F_i^+ + F_{i+1}^- = 1$
- Histogramme : $n_i^c = n_i\, a_0/a_i$ si les amplitudes diffèrent.
- $\bar x = \frac1n \sum n_i c_i$ ; $V = \frac1n \sum n_i c_i^2 - \bar x^2$ ; $\sigma = \sqrt V$ ; $CV = \sigma/\bar x$
- Médiane et quartiles en classes : $Q_p = x_i + a_i\, \dfrac{p - F(x_i)}{F(x_{i+1}) - F(x_i)}$
- Mode en classes : $M_o = x_i + a_i\, \dfrac{n_i - n_{i-1}}{(n_i - n_{i-1}) + (n_i - n_{i+1})}$
- Pièges : code = **nominal** ; pas de cumulés en nominal ; **centres** pour la moyenne ; ici la variance est divisée par $n$.
:::
