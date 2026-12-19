# LearnStatistique

Cours interactif pour réviser le module **M116 — Statistique inférentielle et analyse de données** (Pr. A. Qaffou, EST Béni Mellal, Bachelor IIASD).
Construit à partir des cours et TD du professeur (`professeur_cours/`, `professeur_exercices/`), qui restent la référence, et d'un résumé de révision du module.

## Lancer

```
cd app
npm install
npm run dev        # http://localhost:5173
npm test           # tests du moteur statistique, du moteur d'apprentissage, du contenu et de l'interface
npm run build      # version statique dans app/dist
```

Fonctionne entièrement en local : aucun compte, aucune API externe, progression dans le `localStorage` du navigateur (export / import depuis Paramètres).

## Contenu

**Le cours (page d'accueil)** : 6 chapitres, 45 sections courtes, de l'introduction aux tests d'hypothèses.

- Chaque section : l'idée (en français, puis en darija), « À retenir » en français (avec un mode **Réciter** qui masque les réponses), méthode, exemple corrigé étape par étape, figure interactive, piège d'examen, quiz.
- **Définitions d'examen** : 72 définitions à réciter en cartes, par séries de 12. Celles qu'on ne sait pas reviennent en premier.
- **Examens** : 5 mini-examens et un examen blanc sur 20, avec chrono et corrigés, ou à son rythme.
- **Formulaire**, **tables** (normale, Student, khi-deux, Fisher) calculées et lisibles case par case, **recherche** (Ctrl K).

**Le parcours détaillé (menu « Plus »)** : 39 leçons, 87 générateurs d'exercices, 17 exercices des TD résolus pas à pas, laboratoire visuel, révision espacée, faiblesses, défi du jour, assistant « Quel test utiliser ? ».

Dans le parcours détaillé, le contenu **officiel** et le **complément** sont distingués par un badge. Le chapitre 5 (tests) n'a pas encore de document officiel du professeur : la section 5.1 le signale. Audit : `docs/AUDIT_CURRICULUM.md`.

### Modifier le cours

Le cours est écrit en Markdown dans `app/src/book/content/`. `npm test` vérifie que chaque section s'affiche, que les formules sont valides et que les réponses chiffrées des examens correspondent au moteur statistique.

## Choix techniques

| Choix | Pourquoi |
|-------|----------|
| Vite + React + TypeScript strict | application locale rapide, typage du modèle de contenu |
| Cours en Markdown (`src/book/content`) | facile à relire et à corriger, vérifié par les tests |
| Parcours détaillé en TypeScript (`src/content`) | vérifié à la compilation et par les tests d'intégrité ; séparé de la logique |
| jStat + moteur maison (`src/engine/stats`) | quantiles et lois fiables, formules du cours testées |
| Moteur d'apprentissage pur (`src/engine/learning`) | règles de maîtrise, SRS, faiblesses, XP testables sans interface |
| zustand + persist | état simple, sauvegarde locale |
| motion | transitions courtes, coupées si le système demande moins d'animations |
| KaTeX | notation mathématique fidèle |
| SVG maison pour les visualisations, Recharts pour les statistiques | contrôle total et légèreté |
| HashRouter | `dist/` fonctionne sur n'importe quel serveur statique |

## Structure

```
app/src/
  book/           le cours : contenu Markdown, lecture du contenu, recherche, tables (+ tests)
  book.css        styles du cours
  content/        documents, curriculum, notions, leçons, générateurs, TD, erreurs types
  engine/stats/   statistique descriptive, lois, intervalles, tests (+ tests)
  engine/learning progression, correction, SRS, faiblesses, XP, succès, défi (+ tests)
  store/          état persistant
  components/     UI, lecteur d'exercices, visualisations, leçons
  components/book figures interactives, quiz, blocs du cours, recherche
  pages/book      accueil, lecteur, examens, définitions, formulaire, tables
  pages/          écrans du parcours détaillé
docs/             audit du curriculum, procédure d'import de documents
```
