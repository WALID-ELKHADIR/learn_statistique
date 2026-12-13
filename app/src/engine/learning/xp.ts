/** Points d'expérience et niveaux. L'XP récompense la réussite, jamais le simple temps passé. */
export const XP = {
  correct: (difficulty: number) => 5 * difficulty,
  lessonCompleted: 50,
  lessonMastered: 30,
  assessmentPassed: 150,
  chapterMastered: 100,
  daily: 40,
  revisionCard: 4,
  professorExercise: 60,
}

/** niveau n atteint à 100·(n−1)² XP */
export function levelInfo(xp: number) {
  const level = Math.floor(Math.sqrt(xp / 100)) + 1
  const floor = 100 * (level - 1) ** 2
  const next = 100 * level ** 2
  return { level, xp, floor, next, progress: (xp - floor) / (next - floor) }
}

export const levelTitle = (level: number) =>
  level >= 12 ? 'Statisticien·ne confirmé·e' : level >= 9 ? 'Inférence maîtrisée' : level >= 6 ? 'Estimateur aguerri' : level >= 4 ? 'Explorateur des lois' : level >= 2 ? 'Apprenti statisticien' : 'Débutant'
