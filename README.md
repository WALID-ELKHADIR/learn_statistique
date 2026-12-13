# LearnStatistique

Application d'apprentissage gamifiée pour le module **M116 — Statistique inférentielle et analyse de données** (Pr. A. Qaffou, EST Béni Mellal, Bachelor IIASD).
Construite à partir des cours et TD du professeur (`professeur_cours/`, `professeur_exercices/`), qui restent la référence.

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

- 3 étapes : A statistique descriptive, B probabilités (prérequis), C inférence (cours officiel) — 16 chapitres, 39 leçons.
- Chaque leçon : pourquoi → intuition (darija) → définition (français) → formules (chaque symbole expliqué) → exemple résolu → visualisation → interprétation → erreurs fréquentes → vérification → entraînement → validation (≥ 80 %).
- 87 générateurs d'exercices (11 types), 17 exercices des TD résolus pas à pas avec corrigé officiel.
- Laboratoire visuel : loi normale, lois χ²/Student/Fisher, TCL, intervalles de confiance, tests, biais, vraisemblance, descriptif.
- Révision espacée (Leitner), détection des faiblesses et des erreurs répétées, défi du jour, XP, niveaux, succès, tableau de progression.
- Assistant « Quel test statistique dois-je utiliser ? ».
- Contenu **officiel** (badge bleu) et **complément** (badge safran) toujours distingués. Audit : `docs/AUDIT_CURRICULUM.md`.

## Choix techniques

| Choix | Pourquoi |
|-------|----------|
| Vite + React + TypeScript strict | application locale rapide, typage du modèle de contenu |
| Contenu en TypeScript (`src/content`) | vérifié à la compilation et par les tests d'intégrité ; séparé de la logique |
| jStat + moteur maison (`src/engine/stats`) | quantiles et lois fiables, formules du cours testées |
| Moteur d'apprentissage pur (`src/engine/learning`) | règles de maîtrise, SRS, faiblesses, XP testables sans interface |
| zustand + persist | état simple, sauvegarde locale |
| KaTeX | notation mathématique fidèle |
| SVG maison pour les visualisations, Recharts pour les statistiques | contrôle total et légèreté |
| HashRouter | `dist/` fonctionne sur n'importe quel serveur statique |

## Structure

```
app/src/
  content/        documents, curriculum, notions, leçons, générateurs, TD, erreurs types
  engine/stats/   statistique descriptive, lois, intervalles, tests (+ tests)
  engine/learning progression, correction, SRS, faiblesses, XP, succès, défi (+ tests)
  store/          état persistant
  components/     UI, lecteur d'exercices, visualisations, leçons
  pages/          15 écrans
docs/             audit du curriculum, procédure d'import de documents
```
