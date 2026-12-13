# Ajouter un nouveau document du professeur

Exemple : le professeur publie le cours « Tests d'hypothèses ». Aujourd'hui C4 et C5 sont des compléments marqués `pendingOfficialDocs`.

1. **Déposer** le PDF dans `professeur_cours/` (cours) ou `professeur_exercices/` (TD).
2. **Extraire le texte** et le relire en entier :
   ```
   pdftotext -layout -enc UTF-8 "professeur_cours/Tests.pdf" tests.txt
   ```
   Noter les formules illisibles, figures non extractibles, coquilles.
3. **Déclarer le document** dans `app/src/content/documents.ts` : `id`, `title`, `file`, `kind`, `pages`, `outline` (plan), `limitations` (points d'audit).
4. **Rattacher le chapitre** dans `app/src/content/curriculum.ts` : ajouter la source `{ docId, location }`, passer `origin` à `'official'`, retirer `pendingOfficialDocs`. Respecter l'ordre et les titres du document.
5. **Leçons** (`app/src/content/lessons/*.ts`, avec les helpers de `builders.ts`) : pour chaque définition/formule/exemple repris du document, `origin: 'official'` et `src('docId', 'diapo N')`. Garder la terminologie et la notation du professeur ; le complément reste `'supplementary'`.
6. **Exercices du TD** (`app/src/content/professor/`) : énoncé fidèle, une sous-question interactive par étape, `officialCorrection` (texte nettoyé) et `auditNotes` si nécessaire. Ajouter le tableau à `professor/index.ts`.
7. **Générateurs** (`app/src/content/exercises/`) pour l'entraînement, la validation et l'évaluation du chapitre.
8. **Vérifier** : `npm test` (intégrité : sources existantes, prérequis, générateurs valides et variés, une seule bonne réponse, pièges distincts de la réponse…), puis `npm run build`.
9. Mettre à jour `docs/AUDIT_CURRICULUM.md`.

La progression des étudiants n'est pas affectée : elle est stockée par identifiant de leçon et de chapitre.
