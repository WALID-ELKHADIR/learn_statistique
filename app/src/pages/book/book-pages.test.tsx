// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, expect, it } from 'vitest'
import { chapters, examById, sectionPath, sections } from '../../book'
import { useStore } from '../../store/useStore'
import ChapterHome from './ChapterHome'
import { ExamPage } from './Exam'
import Reader from './Reader'

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/cours/:n" element={<ChapterHome />} />
        <Route path="/cours/:n/:id" element={<Reader />} />
        <Route path="/examen/:id" element={<ExamPage />} />
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  window.scrollTo = () => {}
  useStore.getState().resetAll()
})
afterEach(cleanup)

it('affiche toutes les sections sans erreur de formule ni de figure', () => {
  for (const s of sections) {
    const { container, unmount } = open(sectionPath(s))
    expect(container.querySelector('h1')?.textContent).toContain(s.title)
    expect(container.querySelector('.katex-error'), s.id).toBeNull()
    expect(container.textContent, s.id).not.toMatch(/n’a pas pu s’afficher|Visualisation inconnue|\$/)
    unmount()
  }
}, 60_000)

it('« J’ai compris » marque la section lue et passe à la suivante', async () => {
  open('/cours/0/0-1')
  fireEvent.click(screen.getByRole('button', { name: /J’ai compris/ }))
  await waitFor(() => expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('0.2'))
  expect(useStore.getState().book.done['0-1']).toBeGreaterThan(0)
})

it('un quiz ne montre la correction qu’après une tentative', () => {
  const { container } = open('/cours/0/0-1')
  expect(container.querySelector('.bk-answer')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Une statistique calculée sur l\'échantillon' }))
  expect(container.querySelector('.bk-answer')?.textContent).toContain('Juste')
  expect(useStore.getState().book.quiz['0-1-1']).toBe(true)
})

it('la fiche résumé se récite', () => {
  const { container } = open('/cours/4')
  fireEvent.click(screen.getByRole('button', { name: /Réciter/ }))
  fireEvent.click(screen.getByRole('button', { name: 'Dévoiler la suivante' }))
  expect(container.querySelectorAll('.bk-retenir [data-shown]')).toHaveLength(1)
  expect(chapters[4].sections.length).toBe(9)
})

it('examen en conditions réelles : corrigé fermé, puis copie rendue et notée', () => {
  const { container } = open('/examen/blanc')
  fireEvent.click(screen.getByRole('button', { name: /Conditions d’examen/ }))
  expect(container.querySelector('.bk-answer')).toBeNull()
  expect(screen.queryByText('Voir la correction')).toBeNull()
  const c = container.querySelectorAll<HTMLInputElement>('.bk-field input')[0]
  fireEvent.change(c, { target: { value: '1/10' } })
  fireEvent.click(screen.getByRole('button', { name: 'Rendre la copie et voir le corrigé' }))
  const n = examById('blanc')!.exercises.flatMap((e) => e.questions).length
  expect(container.querySelectorAll('.bk-answer')).toHaveLength(n)
  expect(useStore.getState().book.runs.blanc.marks).toEqual({ 'blanc-1-1': 0.5 })
  expect(container.querySelector('.exam-score')?.textContent).toBe('0,5 / 20')
  for (const b of container.querySelectorAll('.exam-mark button:last-child')) fireEvent.click(b)
  expect(useStore.getState().book.best.blanc).toBe(20)
}, 30_000)

it('une ancienne sauvegarde sans cours s’importe correctement', () => {
  const ok = useStore.getState().importState(JSON.stringify({ state: { attempts: [], lessons: {}, xpLog: [] }, version: 1 }))
  expect(ok).toBe(true)
  expect(useStore.getState().book.done).toEqual({})
})
