/** Correction des réponses : la bonne réponse est toujours vérifiée avant les pièges. */
import type { Exercise } from '../../content/types'

export interface Grade {
  correct: boolean
  /** feedback spécifique (piège reconnu, option choisie) */
  feedback?: string
  errorTags: string[]
  /** réponse illisible : on ne compte pas la tentative */
  invalid?: boolean
}

/** Lit un nombre écrit à la française ou à l'anglaise : « 3,14 », « 3.14 », « 1 288 », « 62 % », « 1/4 ». */
export function parseNumber(raw: string): number | null {
  let s = raw.trim().replace(/[\s  ]/g, '').replace(/−/g, '-')
  if (!s) return null
  const pct = s.endsWith('%')
  if (pct) s = s.slice(0, -1)
  const frac = s.match(/^(-?\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)$/)
  let v: number
  if (frac) v = Number(frac[1].replace(',', '.')) / Number(frac[2].replace(',', '.'))
  else {
    if ((s.match(/,/g) ?? []).length > 1) return null
    v = Number(s.replace(',', '.'))
  }
  if (!Number.isFinite(v)) return null
  return pct ? v / 100 : v
}

export function gradeNumeric(ex: Exercise, raw: string): Grade {
  const a = ex.answer!
  const v = parseNumber(raw)
  if (v === null) return { correct: false, invalid: true, errorTags: [], feedback: 'Réponse non reconnue : écrivez un nombre (ex. 0,375 ou 3/8).' }
  if (Math.abs(v - a.value) <= a.tolerance) return { correct: true, errorTags: [] }
  // pourcentage saisi au lieu d'une proportion (62 pour 0,62) : on l'accepte si clairement équivalent
  if (a.value > 0 && a.value < 1 && Math.abs(v / 100 - a.value) <= a.tolerance && !raw.includes('%'))
    return { correct: true, errorTags: [], feedback: 'Accepté : pensez à écrire les proportions sous forme décimale (0,62) ou avec le signe %.' }
  for (const t of a.traps ?? []) {
    if (Math.abs(v - t.value) <= (t.tolerance ?? a.tolerance)) return { correct: false, feedback: t.feedback, errorTags: [t.errorTag] }
  }
  return { correct: false, errorTags: ex.errorTag ? [ex.errorTag] : [] }
}

export function gradeChoice(ex: Exercise, selected: string[]): Grade {
  const opts = ex.options ?? []
  const good = new Set(opts.filter((o) => o.correct).map((o) => o.id))
  const sel = new Set(selected)
  const correct = good.size === sel.size && [...good].every((id) => sel.has(id))
  if (correct) return { correct, errorTags: [] }
  const wrong = opts.filter((o) => sel.has(o.id) && !o.correct)
  const missed = opts.filter((o) => o.correct && !sel.has(o.id))
  const tags = wrong.map((o) => o.errorTag).filter((t): t is string => !!t)
  const fb = wrong.map((o) => o.feedback).filter(Boolean)
  if (ex.type === 'multi' && missed.length && !wrong.length) fb.push(`Il manque ${missed.length} bonne${missed.length > 1 ? 's' : ''} réponse${missed.length > 1 ? 's' : ''}.`)
  return { correct, errorTags: tags.length ? tags : ex.errorTag ? [ex.errorTag] : [], feedback: fb.join(' ') || undefined }
}

export function gradeComplete(ex: Exercise, answers: Record<string, string>): Grade & { perBlank: Record<string, boolean> } {
  const perBlank: Record<string, boolean> = {}
  for (const b of ex.blanks ?? []) perBlank[b.id] = answers[b.id] === b.answer
  const correct = Object.values(perBlank).every(Boolean)
  const n = Object.values(perBlank).filter((x) => !x).length
  return { correct, perBlank, errorTags: correct ? [] : ex.errorTag ? [ex.errorTag] : [], feedback: correct ? undefined : `${n} case${n > 1 ? 's' : ''} incorrecte${n > 1 ? 's' : ''}.` }
}

/** Formate un nombre pour l'affichage (virgule décimale). */
export const frNum = (x: number, d = 4) => Number(x.toFixed(d)).toLocaleString('fr-FR', { maximumFractionDigits: d })
