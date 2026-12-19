# Audit du curriculum — LearnStatistique

Module M116 « Statistique inférentielle et analyse de données » (Pr. A. Qaffou, EST Béni Mellal, Bachelor IIASD).
Les documents du professeur sont la **source de vérité**. Cet audit résume ce qu'ils contiennent, comment ils ont été transformés, et les points relevés.

## 1. Documents analysés

| Id | Document | Type | Taille | Utilisé pour |
|----|----------|------|--------|--------------|
| `cours-stat-desc` | Statistique descriptive | cours | 65 diapos | Étape A (A1–A4) |
| `cours-va` | Variables aléatoires et lois de probabilités | cours | 56 diapos | Étape B (B3–B6) |
| `cours-ep` | Inférence statistique — Estimation ponctuelle | cours | 62 diapos | C1, C2 |
| `cours-ic` | Estimation par intervalles de confiance | cours | 37 diapos | C3 |
| `td1-ep` | TD N°1 : Estimation ponctuelle (corrigé) | TD | 9 exercices | Recueil, C2 |
| `td2-ic` | TD N°2 : Estimation par intervalles de confiance | TD | 8 exercices | Recueil, C3 |

## 2. Architecture retenue

- **Étape A — Statistique descriptive (prérequis)** : A1 Introduction · A2 Tableaux · A3 Graphiques · A4 Indicateurs (officiels) · A5 Dispersion (complément).
- **Étape B — Probabilités (prérequis)** : B1 Événements et B2 Conditionnelle (compléments : absents du cours VA) · B3–B6 (officiels).
- **Étape C — Inférence (cours officiel)** : C1 Distributions d'échantillonnage · C2 Estimation ponctuelle · C3 Intervalles de confiance (officiels) · C4 Tests d'hypothèses · C5 Tests avancés (compléments, **en attente des documents officiels**).

Bilan : 16 chapitres, 39 leçons dont 33 officielles, 52 notions, 87 générateurs d'exercices, 17 exercices de TD reproduits.

## 3. Conflit de notation (important)

| Document | Variance corrigée (÷ n−1) | Variance biaisée (÷ n) |
|----------|---------------------------|------------------------|
| TD 1 et TD 2 — **notation de l'application** | S*² (ou S²ₙ*) | S²ₙ |
| Cours d'estimation ponctuelle | S² | S*² |
| Cours d'intervalles de confiance | Ŝ² = n S²/(n−1) | S² |

L'application suit la notation des TD (ce que l'étudiant rencontre en examen) et affiche ce tableau dans les leçons concernées et dans « Sources et audit ».

## 4. Coquilles et points relevés

| Document | Endroit | Constat | Traitement |
|----------|---------|---------|------------|
| Stat. descriptive | diapo 15 | 19,00 rangé dans [16;19[ | distribution officielle (5,2,7,3,3) conservée, note affichée |
| Stat. descriptive | diapo 39 | mode donné « T » alors que S a le plus grand effectif (14) | signalé |
| Stat. descriptive | diapo 41 | mode 17,66 (troncature de 17,666…) | valeur exacte et arrondi expliqués |
| Variables aléatoires | diapo 47 | phrase de la loi uniforme recopiée pour l'exponentielle | signalé |
| VA / TD 1 Ex 3 | — | loi géométrique : rang du 1er succès (cours) vs nombre d'échecs (TD) | les deux conventions signalées |
| Estimation ponctuelle | diapo 40 | « minimise la vraisemblance » → **maximise** | corrigé et signalé |
| Estimation ponctuelle | diapos 11, 21, 33, 49-51, 56 | formules partiellement illisibles à l'extraction | reconstruites et vérifiées |
| Estimation ponctuelle | — | TCL utilisé mais non énoncé | présenté comme complément |
| Intervalles de confiance | diapo 14 | borne 9,767 au lieu de **9,671** | corrigé et signalé |
| Intervalles de confiance | diapo 29 | formule de taille relative illisible | reconstruite : n ≥ z²σ²/(C²µ²) |
| TD 1 | Ex 3 et Ex 5 | signe ≠ perdu à l'extraction | rétabli (le texte conclut « biaisé ») |
| TD 1 | Ex 7 | information de Fisher écrite 1/(2(σ²)⁴) | valeur correcte 1/(2σ⁴), cohérente avec BCR = 2σ⁴/n |
| TD 1 | introduction | annonce des tests, mais aucun exercice de test | noté |

Toutes les valeurs numériques citées (quantiles, IC du TD 2, exemples du cours) sont recalculées par le moteur statistique et vérifiées par les tests automatisés (`src/engine/stats/stats.test.ts`).

## 5. Contenu complémentaire (badge « Complément »)

Explications intuitives en darija, exemples supplémentaires, visualisations, exercices générés, chapitres A5, B1, B2, C4, C5, boîte à moustaches, assistant « Quel test utiliser ? » (partie tests). Ce contenu aide à comprendre le cours ; il ne le remplace pas et ne prétend pas en faire partie.

## 6. Le cours de révision (`app/src/book/`)

Depuis décembre 2026, la page d'accueil est un cours court en 6 chapitres, tiré d'un résumé de révision du module et recoupé avec les documents ci-dessus. Le résumé lui-même n'est pas dans le dépôt.

| Chapitre | Sections | Documents du professeur |
|----------|----------|-------------------------|
| 0 Introduction | 3 | aucun (mise en contexte) |
| 1 Statistique descriptive | 6 | `cours-stat-desc` |
| 2 Variables aléatoires et lois | 7 | `cours-va` |
| 3 Estimation ponctuelle | 9 | `cours-ep`, `td1-ep` |
| 4 Intervalles de confiance | 9 | `cours-ic`, `td2-ic` |
| 5 Tests d'hypothèses | 11 | **aucun pour l'instant**, signalé en 5.1 |

La notation est celle des TD (section 3). Les examens sont des sujets d'entraînement, pas des sujets officiels. Leurs réponses chiffrées et les tables sont recalculées par le moteur statistique dans `src/book/book.test.ts`.
