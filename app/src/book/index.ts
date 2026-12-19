/** Le cours de révision : chapitres, sections, examens et formulaire, issus du résumé M116. */
import defsSrc from './content/definitions.md?raw'
import ch0 from './content/ch0.md?raw'
import ch1 from './content/ch1.md?raw'
import ch2 from './content/ch2.md?raw'
import ch3 from './content/ch3.md?raw'
import ch4 from './content/ch4.md?raw'
import ch5 from './content/ch5.md?raw'
import examsSrc from './content/exams.md?raw'
import formulaSrc from './content/formulaire.md?raw'
import { parseChapter, parseExams, parseFormulas, type Section } from './parse'

export interface BookChapter {
  n: number
  title: string
  /** la question à laquelle répond le chapitre */
  question: string
  color: string
  sections: Section[]
  examId?: string
  /** chapitres du parcours détaillé, pour l'entraînement */
  practice: string[]
  /** TD du professeur associé */
  td?: string
}

const make = (n: number, src: string, rest: Omit<BookChapter, 'n' | 'sections'>): BookChapter => ({ n, sections: parseChapter(src, n), ...rest })

export const chapters: BookChapter[] = [
  make(0, ch0, { title: 'Introduction', question: 'C’est quoi la statistique, et pourquoi ?', color: 'var(--c0)', practice: [] }),
  make(1, ch1, { title: 'Statistique descriptive', question: 'Comment résumer des données observées ?', color: 'var(--c1)', examId: 'mini-1', practice: ['A1', 'A2', 'A3', 'A4', 'A5'] }),
  make(2, ch2, { title: 'Variables aléatoires et lois', question: 'Comment mesurer le hasard ?', color: 'var(--c2)', examId: 'mini-2', practice: ['B3', 'B4', 'B5', 'B6'] }),
  make(3, ch3, { title: 'Estimation ponctuelle', question: 'Quelle valeur donner au paramètre inconnu ?', color: 'var(--c3)', examId: 'mini-3', practice: ['C1', 'C2'], td: 'TD n°1' }),
  make(4, ch4, { title: 'Intervalles de confiance', question: 'Entre quoi et quoi se trouve le paramètre ?', color: 'var(--c4)', examId: 'mini-4', practice: ['C3'], td: 'TD n°2' }),
  make(5, ch5, { title: 'Tests d’hypothèses', question: 'L’affirmation tient-elle face aux données ?', color: 'var(--c5)', examId: 'mini-5', practice: ['C4', 'C5'] }),
]

export const sections: Section[] = chapters.flatMap((c) => c.sections)
export const sectionById = (id: string) => sections.find((s) => s.id === id)
export const sectionPath = (s: Section) => `/cours/${s.chapter}/${s.id}`

export const exams = parseExams(examsSrc)
export const examById = (id: string) => exams.find((e) => e.id === id)

export const formulas = parseFormulas(formulaSrc)

export interface Definition {
  id: string
  term: string
  md: string
  section: Section
}

/** Définitions à savoir rédiger le jour de l'examen. */
export const definitions: Definition[] = defsSrc
  .replace(/\r/g, '')
  .split(/^# /m)
  .slice(1)
  .flatMap((part) => {
    const [id, ...lines] = part.trim().split('\n')
    const section = sectionById(id)
    if (!section) throw new Error(`définitions : section ${id} inconnue`)
    return lines.map((l) => {
      const [term, md] = l.split(' :: ')
      return { id: `${id}:${term}`, term, md, section }
    })
  })
