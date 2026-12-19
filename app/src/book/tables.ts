/** Tables statistiques calculées par le moteur (mêmes ordres que les tables du cours). */
import { chiSquare, fisher, normal, student } from '../engine/stats/distributions'

export type TableId = 'normale' | 'student' | 'khi2' | 'fisher'
export interface StatTable {
  id: TableId
  label: string
  corner: string
  rows: { label: string; v: number }[]
  cols: { label: string; v: number }[]
  digits: number
  cell: (row: number, col: number) => number
  /** phrase de lecture, en texte + maths */
  read: (row: number, col: number, value: string) => string
  start: [number, number]
}

const n = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const fr = (x: number, d: number) => x.toFixed(d).replace('.', ',')
const lab = (xs: number[]) => xs.map((v) => ({ v, label: v === Infinity ? '∞' : v < 1 ? fr(v, Number.isInteger(+(v * 100).toFixed(6)) ? 2 : 3) : String(v) }))
const pc = (p: number) => String(+(p * 100).toFixed(1)).replace('.', ',')

export const tables: StatTable[] = [
  {
    id: 'normale',
    label: 'Normale',
    corner: 'z',
    rows: n(0, 30).map((i) => ({ v: i / 10, label: fr(i / 10, 1) })),
    cols: n(0, 9).map((i) => ({ v: i / 100, label: fr(i / 100, 2) })),
    digits: 4,
    cell: (r, c) => normal.cdf(r + c),
    read: (r, c, v) => `$\\Phi(${fr(r + c, 2)}) = P(Z \\le ${fr(r + c, 2)}) = ${v}$. On additionne la ligne et la colonne pour obtenir $z$.`,
    start: [19, 6],
  },
  {
    id: 'student',
    label: 'Student',
    corner: 'ν',
    rows: lab([...n(1, 30), 40, 60, 120, Infinity]),
    cols: lab([0.9, 0.95, 0.975, 0.99, 0.995]),
    digits: 3,
    cell: (r, c) => (r === Infinity ? normal.inv(c) : student.inv(c, r)),
    read: (r, c, v) => `$t_{${r === Infinity ? '\\infty' : r};${String(c)}} = ${v}$ : ${pc(c)} % de la surface est à gauche de cette valeur. ${c > 0.9 ? `Elle sert pour un intervalle bilatéral à ${pc(2 * c - 1)} %.` : ''}`,
    start: [8, 2],
  },
  {
    id: 'khi2',
    label: 'Khi-deux',
    corner: 'ν',
    rows: lab([...n(1, 30), 40, 50, 60]),
    cols: lab([0.005, 0.01, 0.025, 0.05, 0.95, 0.975, 0.99, 0.995]),
    digits: 3,
    cell: (r, c) => chiSquare.inv(c, r),
    read: (r, c, v) => `$\\chi^2_{${r};${String(c)}} = ${v}$ : ${pc(c)} % de la surface est à gauche de cette valeur.`,
    start: [8, 5],
  },
  {
    id: 'fisher',
    label: 'Fisher (0,95)',
    corner: 'ν₂ \\ ν₁',
    rows: lab([...n(1, 20), 24, 30, 40, 60, 120]),
    cols: lab([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 24, 30]),
    digits: 2,
    cell: (r, c) => fisher.inv(0.95, c, r),
    read: (r, c, v) => `$F_{${c}\\,;\\,${r}\\,;\\,0.95} = ${v}$ : ${c} degrés de liberté au numérateur (colonne), ${r} au dénominateur (ligne).`,
    start: [9, 4],
  },
]

export const tableById = (id: string) => tables.find((t) => t.id === id) ?? tables[0]
export const cellText = (t: StatTable, r: number, c: number) => fr(t.cell(t.rows[r].v, t.cols[c].v), t.digits)
