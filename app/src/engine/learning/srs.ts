/** Révision espacée — système de Leitner à 6 boîtes. */
import type { SrsCard } from './types'

export const DAY = 86_400_000
/** intervalle (jours) avant la prochaine révision, selon la boîte */
export const INTERVALS = [0, 1, 3, 7, 14, 30, 60]
export const MAX_BOX = 6

export const newCard = (conceptId: string, now: number): SrsCard => ({ conceptId, box: 1, due: now + INTERVALS[1] * DAY, reviews: 0, lapses: 0 })

/** Réponse à une carte : juste → boîte suivante ; faux → retour en boîte 1, à revoir dès aujourd'hui. */
export function reviewCard(card: SrsCard, correct: boolean, now: number): SrsCard {
  if (correct) {
    const box = Math.min(MAX_BOX, card.box + 1)
    return { ...card, box, due: now + INTERVALS[box] * DAY, reviews: card.reviews + 1, lastReview: now }
  }
  return { ...card, box: 1, due: now, reviews: card.reviews + 1, lapses: card.lapses + 1, lastReview: now }
}

/** Erreur constatée hors révision : la carte redevient due immédiatement (sans perdre plus d'une boîte). */
export function penalize(card: SrsCard, now: number): SrsCard {
  return { ...card, box: Math.max(1, card.box - 1), due: Math.min(card.due, now) }
}

export const dueCards = (cards: Record<string, SrsCard>, now: number) =>
  Object.values(cards)
    .filter((c) => c.due <= now)
    .sort((a, b) => a.box - b.box || a.due - b.due)

export function nextDueDate(cards: Record<string, SrsCard>, now: number): number | null {
  const future = Object.values(cards).filter((c) => c.due > now).map((c) => c.due)
  return future.length ? Math.min(...future) : null
}
