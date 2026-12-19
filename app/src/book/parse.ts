/**
 * Petit format texte du cours (src/book/content/*.md) :
 *   ## 1.1 Titre                         une section
 *   :::idee|darija|retenir|methode|exemple|piege|examen|source|quiz Titre … :::
 *   --                                   sépare deux étapes d'un exemple
 *   @fig nom | légende                   figure interactive du cours
 *   @viz id {props} | légende            figure du laboratoire
 *   ?[pts] question / (x) bon choix / ( ) mauvais choix / = valeur ~tolérance libellé / > correction
 */
export type BlockKind = 'idee' | 'darija' | 'retenir' | 'methode' | 'exemple' | 'piege' | 'examen' | 'source'

export interface NumField {
  value: number
  tol: number
  label: string
}

export interface Question {
  id: string
  text: string
  points?: number
  choices?: { text: string; correct: boolean }[]
  fields?: NumField[]
  answer: string
}

export type Block =
  | { t: 'md'; md: string }
  | { t: 'box'; kind: BlockKind; title?: string; md: string; steps: string[] }
  | { t: 'fig'; id: string; caption: string }
  | { t: 'viz'; id: string; props: Record<string, unknown>; caption: string }
  | { t: 'quiz'; questions: Question[] }

export interface Section {
  id: string
  /** numéro affiché : 3.5 */
  num: string
  chapter: number
  title: string
  blocks: Block[]
}

const KINDS = new Set<string>(['idee', 'darija', 'retenir', 'methode', 'exemple', 'piege', 'examen', 'source'])

export function parseQuestions(src: string, prefix: string): Question[] {
  const out: Question[] = []
  let cur: Question | null = null
  let mode: 'text' | 'answer' = 'text'
  for (const line of src.split('\n')) {
    const q = /^\?(?:\[([\d.]+)\])?\s+(.*)$/.exec(line)
    if (q) {
      cur = { id: `${prefix}-${out.length + 1}`, text: q[2], answer: '', points: q[1] ? Number(q[1]) : undefined }
      out.push(cur)
      mode = 'text'
      continue
    }
    if (!cur) {
      if (line.trim()) throw new Error(`${prefix} : ligne hors question « ${line} »`)
      continue
    }
    const choice = /^\((x| )\)\s+(.*)$/.exec(line)
    if (choice && mode === 'text') {
      ;(cur.choices ??= []).push({ text: choice[2], correct: choice[1] === 'x' })
      continue
    }
    const num = /^=\s+(-?[\d.]+)\s+~([\d.]+)\s+(.*)$/.exec(line)
    if (num && mode === 'text') {
      ;(cur.fields ??= []).push({ value: Number(num[1]), tol: Number(num[2]), label: num[3] })
      continue
    }
    if (line.startsWith('> ') && mode === 'text') {
      mode = 'answer'
      cur.answer = line.slice(2)
      continue
    }
    if (mode === 'answer') cur.answer += '\n' + line
    else if (line.trim()) cur.text += '\n' + line
  }
  for (const item of out) {
    item.answer = item.answer.trim()
    if (!item.answer) throw new Error(`${item.id} : correction manquante`)
    if (item.choices && item.choices.filter((c) => c.correct).length !== 1) throw new Error(`${item.id} : il faut exactement un bon choix`)
  }
  return out
}

export function parseBlocks(src: string, prefix: string): Block[] {
  const blocks: Block[] = []
  const lines = src.split('\n')
  let md: string[] = []
  const flush = () => {
    const text = md.join('\n').trim()
    if (text) blocks.push({ t: 'md', md: text })
    md = []
  }
  for (let i = 0; i < lines.length; i++) {
    const open = /^:::(\w+)\s*(.*)$/.exec(lines[i])
    if (open) {
      flush()
      const end = lines.indexOf(':::', i + 1)
      if (end < 0) throw new Error(`${prefix} : bloc « ${open[1]} » non fermé`)
      const body = lines.slice(i + 1, end).join('\n')
      if (open[1] === 'quiz') blocks.push({ t: 'quiz', questions: parseQuestions(body, prefix) })
      else if (KINDS.has(open[1]))
        blocks.push({ t: 'box', kind: open[1] as BlockKind, title: open[2] || undefined, md: body.trim(), steps: body.split('\n--\n').map((s) => s.trim()) })
      else throw new Error(`${prefix} : bloc inconnu « ${open[1]} »`)
      i = end
      continue
    }
    const fig = /^@fig (\w+) \| (.*)$/.exec(lines[i])
    if (fig) {
      flush()
      blocks.push({ t: 'fig', id: fig[1], caption: fig[2] })
      continue
    }
    const viz = /^@viz ([\w-]+)\s*(\{.*\})? \| (.*)$/.exec(lines[i])
    if (viz) {
      flush()
      blocks.push({ t: 'viz', id: viz[1], props: viz[2] ? JSON.parse(viz[2]) : {}, caption: viz[3] })
      continue
    }
    md.push(lines[i])
  }
  flush()
  return blocks
}

export function parseChapter(src: string, chapter: number): Section[] {
  return src
    .replace(/\r/g, '')
    .split(/^## /m)
    .slice(1)
    .map((part) => {
      const nl = part.indexOf('\n')
      const [num, ...title] = part.slice(0, nl).trim().split(' ')
      const id = num.replace('.', '-')
      return { id, num, chapter, title: title.join(' '), blocks: parseBlocks(part.slice(nl + 1), id) }
    })
}

export interface ExamExercise {
  title: string
  statement: string
  questions: Question[]
}
export interface Exam {
  id: string
  title: string
  chapter: number
  minutes: number
  /** total du barème ; sans barème, chaque question vaut 1 point */
  total: number
  exercises: ExamExercise[]
}

export function parseExams(src: string): Exam[] {
  return src
    .replace(/\r/g, '')
    .split(/^# /m)
    .slice(1)
    .map((part) => {
      const nl = part.indexOf('\n')
      const [id, title, chapter, minutes] = part.slice(0, nl).split('|').map((s) => s.trim())
      const exercises = part
        .slice(nl)
        .split(/^## /m)
        .slice(1)
        .map((ex, i) => {
          const n = ex.indexOf('\n')
          const body = ex.slice(n + 1)
          const first = body.search(/^\?/m)
          return { title: ex.slice(0, n).trim(), statement: body.slice(0, first).trim(), questions: parseQuestions(body.slice(first), `${id}-${i + 1}`) }
        })
      const total = exercises.flatMap((e) => e.questions).reduce((s, q) => s + (q.points ?? 1), 0)
      return { id, title, chapter: Number(chapter), minutes: Number(minutes), total, exercises }
    })
}

export interface FormulaGroup {
  chapter: number
  title: string
  items: { name: string; tex: string }[]
}

export function parseFormulas(src: string): FormulaGroup[] {
  return src
    .replace(/\r/g, '')
    .split(/^# /m)
    .slice(1)
    .map((part) => {
      const [head, ...lines] = part.trim().split('\n')
      const [chapter, title] = head.split(' | ')
      return {
        chapter: Number(chapter),
        title,
        items: lines.filter(Boolean).map((l) => {
          const [name, tex] = l.split(' :: ')
          return { name, tex }
        }),
      }
    })
}
