## 5.1 L'idée : le procès

:::source D'où vient ce chapitre
Le professeur n'a pas encore publié de PDF pour ce chapitre. Il suit le cours standard et les tests annoncés dans l'introduction du TD n°1 (Student, proportion, khi-deux d'adéquation et d'indépendance), avec les mêmes notations que les chapitres 3 et 4. Si le professeur utilise d'autres notations ou une autre présentation, suis la sienne.
:::

Un fabricant affirme que ses batteries durent 860 h en moyenne. Notre échantillon donne 850 h. Est-ce que l'écart de 10 h vient du hasard de l'échantillon, ou est-ce que le fabricant exagère ? Un test d'hypothèse tranche cette question, **avec un risque d'erreur choisi à l'avance**.

:::idee Le tribunal
Au tribunal, l'accusé est présumé innocent. On ne le condamne que si les preuves sont fortes. Si les preuves sont faibles, on le relâche, **sans affirmer pour autant qu'il est innocent**.

| Au tribunal | En statistique |
| « il est innocent » (point de départ) | $H_0$ : hypothèse nulle |
| « il est coupable » (ce qu'on veut montrer) | $H_1$ : hypothèse alternative |
| les preuves | les données de l'échantillon |
| preuves fortes : on condamne | on rejette $H_0$ |
| preuves faibles : on relâche | on ne rejette pas $H_0$ |
:::

:::darija
$H_0$ b7al l'mottaham: **bari2 7tta ytbet l3eks**. Ila les données b3ad bezzaf 3la $H_0$, kanrefdouha. Ila la, ma kan9oulouch « $H_0$ s7i7a », kan9oulou « ma 3ndnach dalil kafi ».
:::

:::retenir Les définitions
- **Hypothèse nulle** $H_0$ : elle contient toujours l'**égalité** : $\mu = \mu_0$, $p = p_0$, $\sigma^2 = \sigma_0^2$
- **Statistique de test** : un calcul fait sur l'échantillon dont la loi est **connue si** $H_0$ **est vraie**
- **Région critique** (ou de rejet) : l'ensemble des valeurs de la statistique qui conduisent à **rejeter** $H_0$
- **Conclusion** : on écrit « on rejette $H_0$ » ou « on ne rejette pas $H_0$ », **jamais « on accepte »** $H_0$
:::

:::quiz
? « Le temps d'attente moyen a-t-il baissé par rapport à 30 minutes ? » Quelles hypothèses ?
( ) $H_0 : \mu = 30$ ; $H_1 : \mu \ne 30$
(x) $H_0 : \mu = 30$ ; $H_1 : \mu < 30$
( ) $H_0 : \mu < 30$ ; $H_1 : \mu = 30$
> « A baissé » : $H_1$ est unilatérale à gauche. $H_0$ porte toujours l'égalité.
? Pourquoi ne dit-on pas « on accepte $H_0$ » ?
(x) Ne pas trouver de preuve contre $H_0$ ne prouve pas qu'elle est vraie
( ) Parce que $H_0$ est toujours fausse
( ) Parce que $\alpha$ est trop petit
> Le risque $\beta$ de se tromper en ne rejetant pas est inconnu.
:::

## 5.2 Les deux erreurs

:::darija
**$\alpha$**: t7kem 3la wa7ed bari2 (trefd $H_0$ o hiya s7i7a). **$\beta$**: tkhelli l'mojrim ymchi (ma trefdch $H_0$ o hiya ghalta). **La puissance** $1-\beta$: ch7al mn merra katchedd l'mojrim.
:::

| | $H_0$ vraie | $H_0$ fausse |
| **On rejette** $H_0$ | erreur de 1re espèce, probabilité $\alpha$ | bonne décision |
| **On ne rejette pas** $H_0$ | bonne décision | erreur de 2e espèce, probabilité $\beta$ |

:::retenir Les définitions
- **Risque de première espèce** (ou **seuil**) : $\alpha = P(\text{rejeter } H_0 \mid H_0 \text{ vraie})$. On le fixe **à l'avance** (souvent 5 %).
- **Risque de deuxième espèce** : $\beta = P(\text{ne pas rejeter } H_0 \mid H_0 \text{ fausse})$
- **Puissance** $= 1 - \beta$ : la capacité du test à **détecter que** $H_0$ **est fausse**. Elle augmente quand $n$ augmente.
:::

@fig erreurs | Deux cloches : la réalité selon $H_0$, et une autre réalité possible. Déplace $n$ et $\alpha$ pour voir $\beta$ changer.

:::quiz
? Que signifie $\alpha = 5\ \%$ ?
( ) On a 5 % de chances que $H_0$ soit vraie
(x) On a 5 % de chances de rejeter $H_0$ alors qu'elle est vraie
( ) On a 5 % de chances de ne pas rejeter $H_0$ alors qu'elle est fausse
> C'est une probabilité calculée en supposant $H_0$ vraie. La troisième réponse décrit $\beta$.
? Si on augmente la taille de l'échantillon, la puissance du test…
(x) augmente
( ) diminue
( ) ne change pas
> Plus de données : on détecte mieux que $H_0$ est fausse.
:::

## 5.3 Bilatéral ou unilatéral ?

:::darija
9ra s-so2al mzyan. « Wach **tbeddel** ? » ya3ni bilatéral. « Wach **zad** ? » wlla « wach **n9es** ? » ya3ni unilatéral. Khtar $H_1$ mn l'klam dyal l'exercice, **9bel** ma tchouf les données.
:::

Le type de test dépend **uniquement de** $H_1$, donc des mots de l'énoncé.

:::retenir Les mots de l'énoncé
| Mots de l'énoncé | $H_1$ | Rejet de $H_0$ si (cas $\mathcal N(0 ; 1)$) |
| différent, modifié, déréglé, conforme ? | $\mu \ne \mu_0$ (bilatéral) | $\lvert Z\rvert > z_{1-\alpha/2}$ |
| supérieur, a augmenté, dépasse | $\mu > \mu_0$ (unilatéral à droite) | $Z > z_{1-\alpha}$ |
| inférieur, a diminué, moins de | $\mu < \mu_0$ (unilatéral à gauche) | $Z < -z_{1-\alpha}$ |
:::

@viz hypothesis-visualizer {"test":"z"} | La région colorée est la région critique : on rejette $H_0$ si la statistique y tombe.

:::retenir Valeurs critiques de la loi normale
| | Bilatéral | Unilatéral |
| $\alpha = 10\ \%$ | 1,645 | 1,282 |
| $\alpha = 5\ \%$ | **1,96** | **1,645** |
| $\alpha = 1\ \%$ | **2,576** | **2,326** |
:::

:::quiz
? Donne la valeur critique :
= 2.576 ~0.005 bilatéral, $\alpha = 1\ \%$, normale
= 1.645 ~0.005 unilatéral à droite, $\alpha = 5\ \%$, normale
= 2.262 ~0.005 bilatéral, $\alpha = 5\ \%$, Student, $n = 10$
> $z_{0,995} = 2,576$ ; $z_{0,95} = 1,645$ ; $t_{9;0,975} = 2,262$ (9 degrés de liberté).
? « La machine est-elle déréglée ? » Le test est…
(x) bilatéral
( ) unilatéral à droite
( ) unilatéral à gauche
> Déréglée dans un sens ou dans l'autre.
:::

## 5.4 La méthode en 5 étapes

:::darija
Dima nefs t-tri9: chno kan9oulou ($H_0$, $H_1$), b ach kan9issou (la statistique), fin l'7edd (la région critique), 7seb, o **kteb l'9arar f jomla**. Li ma kteb l'jomla kaydeyye3 n-no9at.
:::

:::methode À appliquer pour tous les tests
1. **Hypothèses** : écrire $H_0$ et $H_1$ ; dire si le test est bilatéral ou unilatéral.
2. **Statistique de test** : donner sa formule et sa loi sous $H_0$.
3. **Région critique** : lire la valeur critique dans la table avec $\alpha$.
4. **Calcul** : remplacer par les données (on met la valeur de $H_0$ à la place du paramètre).
5. **Décision et conclusion** : rejeter ou non $H_0$, puis une phrase dans le contexte, avec le seuil.
:::

:::retenir La boîte à outils : même statistique qu'au chapitre 4
| Test | Statistique sous $H_0$ | Loi |
| $\mu = \mu_0$, $\sigma$ connu | $Z = \dfrac{\bar X - \mu_0}{\sigma/\sqrt n}$ | $\mathcal N(0 ; 1)$ |
| $\mu = \mu_0$, $\sigma$ inconnu | $T = \dfrac{\bar X - \mu_0}{S^*/\sqrt n}$ | $t(n-1)$ ; $\approx \mathcal N(0 ; 1)$ si $n \ge 30$ |
| $p = p_0$ | $Z = \dfrac{F - p_0}{\sqrt{p_0(1-p_0)/n}}$ | $\mathcal N(0 ; 1)$ |
| $\sigma^2 = \sigma_0^2$ | $\chi^2 = \dfrac{(n-1)S^{*2}}{\sigma_0^2}$ | $\chi^2(n-1)$ |
:::

:::quiz
? $\sigma$ est inconnu et $n = 15$ (population normale). Quelle loi pour tester $\mu = \mu_0$ ?
( ) $\mathcal N(0 ; 1)$
(x) $t(14)$
( ) $t(15)$
( ) $\chi^2(14)$
> $\sigma$ inconnu, petit échantillon : Student à $n - 1 = 14$ degrés de liberté.
? À l'étape 4, par quoi remplace-t-on le paramètre testé ?
(x) Par sa valeur sous $H_0$
( ) Par son estimation sur l'échantillon
> On calcule « comme si $H_0$ était vraie ».
:::

## 5.5 Test sur une moyenne

:::darija
Ch7al b3id $\bar x$ 3la $\mu_0$, m9soum 3la l'erreur-type? Ila l'natija fatet l'7edd dyal la table, l'far9 kbir bezzaf bach ykoun ghir l'hasard.
:::

:::exemple Test de Student : la machine à 500 g
Une machine doit remplir des paquets de 500 g. Sur $n = 25$ paquets : $\bar x = 496$ g, $s^* = 10$ g. La machine est-elle déréglée ? ($\alpha = 5\ \%$, poids supposés normaux.)
--
**1. Hypothèses.** $H_0 : \mu = 500$ ; $H_1 : \mu \ne 500$ (bilatéral, « déréglée » dans un sens ou dans l'autre).
--
**2. Statistique.** $\sigma$ inconnu, $n < 30$ : $T = \dfrac{\bar X - 500}{S^*/\sqrt{25}} \sim t(24)$ sous $H_0$.
--
**3. Région critique.** $t_{24;0,975} = 2,064$ : on rejette $H_0$ si $\lvert T\rvert > 2,064$.
--
**4. Calcul.** $T = \dfrac{496 - 500}{10/5} = -2$
--
**5. Décision.** $\lvert -2\rvert = 2 < 2,064$ : on ne rejette pas $H_0$. Au seuil de 5 %, les données ne permettent pas de conclure que la machine est déréglée.
:::

:::piege Choisir la bonne loi change la conclusion
Avec les mêmes chiffres, si $\sigma = 10$ était **connu**, on utiliserait $Z$ et la valeur critique 1,96 : $\lvert Z\rvert = 2 > 1,96$, et on rejetterait $H_0$. Student est plus prudente quand $\sigma$ est estimé.
:::

:::exemple Le fil rouge : les batteries
$\sigma = 40$ connu, $n = 64$, $\bar x = 850$. Le fabricant annonce $\mu = 860$.

$H_0 : \mu = 860$ ; $H_1 : \mu \ne 860$.
--
$Z = \dfrac{850 - 860}{40/8} = -2$ ; $\lvert Z\rvert = 2 > 1,96$ : on rejette $H_0$ au seuil de 5 %.
--
L'annonce du fabricant n'est pas compatible avec les données.
:::

:::quiz
? $\sigma = 8$ connu, $n = 64$, $\bar x = 52$. Teste $H_0 : \mu = 50$ contre $H_1 : \mu \ne 50$. Calcule $Z$.
= 2 ~0.001 $Z$
> $Z = (52 - 50)/(8/8) = 2$.
? Que décides-tu au seuil de 5 % ?
(x) On rejette $H_0$
( ) On ne rejette pas $H_0$
> $2 > 1,96$ : on rejette $H_0$.
:::

## 5.6 Test sur une proportion

:::darija
F test, f l'erreur-type kandiro **$p_0$** machi $F$, 7it kan7sbou b7al ila $H_0$ s7i7a. F l'intervalle de confiance, l3eks: kankhdmou b $F$.
:::

:::exemple L'annonce de 40 %
Une entreprise affirme que 40 % de ses clients sont satisfaits. Sur 200 clients, 70 le sont. ($\alpha = 5\ \%$)

**1. Hypothèses.** $H_0 : p = 0,40$ ; $H_1 : p \ne 0,40$.
--
**2. Statistique.** $Z = \dfrac{F - 0,40}{\sqrt{0,40 \times 0,60/200}} \sim \mathcal N(0 ; 1)$ sous $H_0$ ; condition $np_0 = 80 \ge 5$.
--
**3. Région critique.** Rejet si $\lvert Z\rvert > 1,96$.
--
**4. Calcul.** $F = 70/200 = 0,35$ ; $\sqrt{0,0012} = 0,0346$ ; $Z = -0,05/0,0346 \approx -1,44$.
--
**5. Décision.** $\lvert Z\rvert < 1,96$ : on ne rejette pas $H_0$. L'écart entre 35 % et 40 % peut s'expliquer par le hasard.
:::

:::piege
Au dénominateur du **test**, on met $p_0$ (la valeur de $H_0$), pas $F$. C'est la différence avec l'**intervalle de confiance**, où l'on utilise $F$.
:::

:::quiz
? On lance une pièce 100 fois et on obtient 58 piles. Calcule $Z$ pour tester si la pièce est équilibrée.
= 1.6 ~0.01 $Z$
> $H_0 : p = 0,5$ ; $Z = 0,08/\sqrt{0,25/100} = 1,6$.
? Conclusion au seuil de 5 % ?
( ) La pièce est truquée
(x) On ne rejette pas $H_0$
( ) On accepte $H_0$ : la pièce est équilibrée
> $1,6 < 1,96$ : on ne rejette pas. La pièce **peut** être équilibrée, ce n'est pas prouvé.
:::

## 5.7 Test sur une variance

:::darija
Kan9arno $s^{*2}$ m3a $\sigma_0^2$. Ila kant ktr mnha bezzaf, $\chi^2$ kaykber o kanrefdou $H_0$. La table hiya khi-deux b $n-1$ degrés de liberté.
:::

:::exemple La régularité d'une machine
Une machine est jugée réglée si $\sigma^2 \le 4$. Sur $n = 20$ pièces, $s^{*2} = 6,5$. La variabilité a-t-elle augmenté ? ($\alpha = 5\ \%$)

**1. Hypothèses.** $H_0 : \sigma^2 = 4$ ; $H_1 : \sigma^2 > 4$ (unilatéral à droite).
--
**2. Statistique.** $\chi^2 = \dfrac{19\,S^{*2}}4 \sim \chi^2(19)$ sous $H_0$.
--
**3. Région critique.** $\chi^2_{19;0,95} = 30,144$ : rejet si $\chi^2 > 30,144$.
--
**4. Calcul.** $\chi^2 = 19 \times 6,5/4 = 30,875$.
--
**5. Décision.** $30,875 > 30,144$ : on rejette $H_0$ ; la variabilité a augmenté (seuil 5 %).
:::

:::quiz
? $H_0 : \sigma^2 = 9$, $n = 11$, $s^{*2} = 18$. Calcule la statistique de test.
= 20 ~0.001 $\chi^2$
> $(n-1)s^{*2}/\sigma_0^2 = 10 \times 18/9 = 20$.
? Test unilatéral à droite au seuil 5 %, avec $\chi^2_{10;0,95} = 18,307$. Décision ?
(x) On rejette $H_0$
( ) On ne rejette pas $H_0$
> $20 > 18,307$ : la variance a augmenté.
:::

## 5.8 Comparer deux populations

:::darija
Jouj groupes ma 3mmrhom ytle3 lihom nefs r9m bdebt. S-so2al houwa: wach l'far9 li chefna **kbir 3la dakchi li kaydir l'hasard**?
:::

:::retenir Les statistiques
| $H_0$ | Statistique sous $H_0$ | Loi |
| $\mu_1 = \mu_2$, $\sigma$ connus | $Z = \dfrac{\bar x_1 - \bar x_2}{\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}}$ | $\mathcal N(0 ; 1)$ |
| $\mu_1 = \mu_2$, $\sigma_1 = \sigma_2$ inconnus | $T = \dfrac{\bar x_1 - \bar x_2}{s_p\sqrt{1/n_1 + 1/n_2}}$ | $t(n_1+n_2-2)$ |
| $p_1 = p_2$, avec $F = \dfrac{n_1F_1 + n_2F_2}{n_1+n_2}$ | $Z = \dfrac{F_1 - F_2}{\sqrt{F(1-F)(1/n_1 + 1/n_2)}}$ | $\mathcal N(0 ; 1)$ |
| $\sigma_1^2 = \sigma_2^2$ | $F = s_1^{*2}/s_2^{*2}$ | $F(n_1-1, n_2-1)$ |
:::

:::retenir Le lien entre intervalle et test
Un test **bilatéral** au seuil $\alpha$ de $H_0 : \theta = \theta_0$ rejette $H_0$ si et seulement si $\theta_0$ **n'appartient pas à l'intervalle de confiance** de niveau $1-\alpha$.

- Batteries : $860 \notin [840,2 ; 859,8]$, donc on rejette $\mu = 860$.
- TD n°2, ex. 5 : $0 \notin [112 ; 1288]$, donc on rejette $\mu_A = \mu_B$.
- Pour une **proportion**, le lien est seulement approché : le test utilise $p_0$ au dénominateur, l'intervalle utilise $F$.
:::

@fig batteries | Le même curseur qu'au début : sortir de l'intervalle et rejeter, c'est la même chose.

:::quiz
? $IC_{95\%}(\mu) = [12 ; 18]$. Au seuil de 5 %, le test bilatéral de $H_0 : \mu = 20$…
(x) rejette $H_0$
( ) ne rejette pas $H_0$
> 20 est en dehors de l'intervalle.
:::

## 5.9 La p-value

:::darija
Ftared $H_0$ s7i7a. **La p-value** hiya la probabilité bach tchouf natija b7al dyalek wlla b3ed mnha. Sghira 3la $\alpha$: refd $H_0$. O redd l'bal: **machi** hiya la probabilité bli $H_0$ s7i7a.
:::

:::retenir Les définitions
- **p-value** : probabilité, **si** $H_0$ **est vraie**, d'obtenir une statistique **au moins aussi extrême** que celle observée.
- **Règle** : p-value $< \alpha$, on **rejette** $H_0$. Sinon, on ne rejette pas.
- Plus la p-value est petite, plus les données **contredisent** $H_0$.
:::

:::exemple Les p-values des exemples
**Machine à 500 g** : $P(\lvert t(24)\rvert > 2) \approx 0,057 > 0,05$, on ne rejette pas.
--
**Batteries** : $P(\lvert Z\rvert > 2) \approx 0,046 < 0,05$, on rejette.
--
**Proportion 40 %** : p-value $\approx 0,149$, on ne rejette pas. Les conclusions sont les mêmes qu'avec la région critique.
:::

:::quiz
? Un logiciel donne une p-value de 0,03. Que décides-tu ?
( ) Rejet à 5 % et à 1 %
(x) Rejet à 5 %, pas de rejet à 1 %
( ) Pas de rejet, ni à 5 % ni à 1 %
> $0,03 < 0,05$ mais $0,03 > 0,01$.
:::

## 5.10 Les tests du khi-deux

:::darija
Kan9arno **chno chefna** ($O_i$) m3a **chno kan khassna nchoufou** ila $H_0$ s7i7a ($E_i$). Ila l'far9 kbir, $\chi^2$ kaykber o kanrefdou. Ila 9rab, ma kanrefdouch.
:::

:::retenir Adéquation et indépendance
On compare des effectifs **observés** $O_i$ à des effectifs **théoriques** $E_i$ (ceux qu'on attendrait si $H_0$ était vraie) :

$$\chi^2 = \sum \frac{(O_i - E_i)^2}{E_i}$$

- On rejette $H_0$ si $\chi^2 > \chi^2_{\nu;\,1-\alpha}$ (toujours **unilatéral à droite**). Condition : $E_i \ge 5$.
- **Adéquation** ($H_0$ : les données suivent une loi donnée) : $\nu = k - 1 - r$, avec $k$ classes et $r$ paramètres estimés.
- **Indépendance** ($H_0$ : les deux variables sont indépendantes), tableau à $l$ lignes et $c$ colonnes : $E_{ij} = \dfrac{(\text{total ligne } i) \times (\text{total colonne } j)}n$ et $\nu = (l-1)(c-1)$
:::

:::exemple Adéquation : le dé est-il équilibré ?
120 lancers ; effectifs observés de 1 à 6 : 15, 22, 18, 25, 20, 20. Sous $H_0$, $E_i = 20$.
--
$$\chi^2 = \frac{25 + 4 + 4 + 25 + 0 + 0}{20} = 2,9$$

avec $\nu = 5$ et $\chi^2_{5;0,95} = 11,07$.
--
$2,9 < 11,07$ : on ne rejette pas $H_0$, rien n'indique que le dé est truqué.
:::

:::exemple Indépendance : genre et usage de l'IA
| | utilise l'IA | n'utilise pas | total |
| Hommes | 60 (52,5) | 40 (47,5) | 100 |
| Femmes | 45 (52,5) | 55 (47,5) | 100 |
| **Total** | 105 | 95 | 200 |

Entre parenthèses : $E_{ij}$, par exemple $100 \times 105/200 = 52,5$.
--
$$\chi^2 = \frac{7,5^2}{52,5} \times 2 + \frac{7,5^2}{47,5} \times 2 \approx 4,51$$

avec $\nu = (2-1)(2-1) = 1$ et $\chi^2_{1;0,95} = 3,841$.
--
$4,51 > 3,841$ : on rejette l'indépendance au seuil de 5 % : le genre et l'usage de l'IA sont liés. Le test montre un lien, pas une cause.
:::

@fig khi2 | Change les effectifs observés : les effectifs théoriques, le $\chi^2$ et la décision se recalculent.

:::quiz
? Combien de degrés de liberté pour un test d'indépendance sur un tableau à 3 lignes et 4 colonnes ?
= 6 ~0 $\nu$
> $(3-1)(4-1) = 6$.
? Dans un tableau, le total de la ligne 2 vaut 80, celui de la colonne 3 vaut 50, et $n = 200$. Que vaut $E_{23}$ ?
= 20 ~0.001 $E_{23}$
> $80 \times 50/200 = 20$.
:::

## 5.11 Comment ça tombe à l'examen

:::examen Les questions types
- « Formuler les hypothèses $H_0$ et $H_1$ » : les mots de l'énoncé décident du bilatéral ou de l'unilatéral.
- « Quel test utiliser ? Justifier » : paramètre, $\sigma$ connu ou non, taille $n$.
- « Tester au seuil de 5 % » : les 5 étapes, avec une conclusion rédigée.
- « Retrouver la conclusion à l'aide de l'intervalle de confiance » (lien IC et test).
- « Tester l'indépendance » ou « l'adéquation » : tableau des $E_{ij}$, puis $\chi^2$.
:::

:::retenir Fiche résumé du chapitre 5
- $H_0$ = **égalité** ; $H_1$ selon les mots : $\ne$ (bilatéral), $>$ ou $<$ (unilatéral)
- $\alpha$ = **rejeter à tort** ; $\beta$ = **ne pas rejeter à tort** ; puissance $= 1 - \beta$
- 5 étapes : **hypothèses, statistique et loi, région critique, calcul, décision et phrase**
- $Z = \dfrac{\bar X-\mu_0}{\sigma/\sqrt n}$ ; $T = \dfrac{\bar X-\mu_0}{S^*/\sqrt n} \sim t(n-1)$ ; $Z = \dfrac{F-p_0}{\sqrt{p_0(1-p_0)/n}}$ ; $\chi^2 = \dfrac{(n-1)S^{*2}}{\sigma_0^2}$
- Khi-deux : $\sum (O-E)^2/E$ ; adéquation $\nu = k-1-r$ ; indépendance $\nu = (l-1)(c-1)$, $E_{ij} = L_iC_j/n$
- p-value $< \alpha$ : **rejet**. Test bilatéral : rejeter équivaut à « $\theta_0$ hors de l'IC »
- Jamais « on accepte $H_0$ »
:::
