/** Recherche plein texte dans le cours, sans accents ni casse. */
import { definitions, exams, formulas, sectionPath, sections } from './index'

export const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/’/g, "'")
    .toLowerCase()

export interface Hit {
  kind: string
  title: string
  to: string
  text: string
  /** définition complète, affichée avec ses formules */
  md?: string
}

/** texte lisible : sans balises ni formules */
const plain = (md: string) =>
  md
    .replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, '…')
    .replace(/\*\*|^\||\|$|^#+ |^- /gm, '')
    .replace(/\s*\|\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .replace(/[(« ]*…(?:[\s…,;:.=()»-]*…)*[)»]*/g, ' … ')
    .replace(/\s+/g, ' ')
    .trim()

const entries: (Hit & { nt: string; nx: string })[] = [
  ...definitions.map((d) => ({ kind: 'Définition', title: d.term, to: sectionPath(d.section), text: plain(d.md), md: d.md })),
  ...sections.map((s) => ({
    kind: s.num,
    title: s.title,
    to: sectionPath(s),
    text: plain(s.blocks.map((b) => (b.t === 'md' || b.t === 'box' ? `${'title' in b && b.title ? `${b.title}. ` : ''}${b.md}` : '')).join('\n')),
  })),
  ...formulas.flatMap((g) => g.items.map((i) => ({ kind: 'Formule', title: i.name, to: '/formulaire', text: g.title }))),
  ...exams.map((e) => ({ kind: 'Examen', title: e.title, to: `/examen/${e.id}`, text: plain(e.exercises.map((x) => x.title + ' ' + x.statement).join(' ')) })),
].map((h) => ({ ...h, nt: norm(h.title), nx: norm(h.text) }))

export function search(query: string, limit = 9): Hit[] {
  const words = norm(query).split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return entries
    .map((e) => {
      let score = 0
      for (const w of words) {
        if (e.nt.startsWith(w)) score += 12
        else if (e.nt.includes(w)) score += 8
        else if (e.nx.includes(w)) score += 1
        else return { e, score: 0 }
      }
      return { e, score }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ e }) => {
      const at = e.nx.indexOf(words[0])
      const from = Math.max(0, at - 30)
      return { kind: e.kind, title: e.title, to: e.to, md: e.md, text: (from > 0 ? '…' : '') + e.text.slice(from, from + 110) }
    })
}
