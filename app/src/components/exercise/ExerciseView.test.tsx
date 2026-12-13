// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Exercise } from '../../content/types'
import { useStore } from '../../store/useStore'
import { ExerciseView } from './ExerciseView'

afterEach(cleanup)

const qcm: Exercise = {
  id: 'test-qcm',
  type: 'qcm',
  origin: 'supplementary',
  concepts: ['variance'],
  difficulty: 1,
  prompt: 'Quel dénominateur pour la variance corrigée ?',
  options: [
    { id: 'a', text: 'n − 1', correct: true },
    { id: 'b', text: 'n', correct: false, feedback: 'C’est la variance biaisée.', errorTag: 'variance-n-vs-n1' },
  ],
  solution: 'SOLUTION-SECRETE',
}

const num: Exercise = {
  id: 'test-num',
  type: 'numeric',
  origin: 'supplementary',
  concepts: ['variance'],
  difficulty: 2,
  prompt: 'Calculez.',
  answer: { value: 2.5, tolerance: 0.01, traps: [{ value: 2, errorTag: 'variance-n-vs-n1', feedback: 'PIEGE-N' }] },
  solution: 'RAISONNEMENT',
}

const renderEx = (ex: Exercise, mode: 'learn' | 'exam' = 'learn', onDone = vi.fn()) =>
  render(
    <MemoryRouter>
      <ExerciseView ex={ex} mode={mode} context="practice" onDone={onDone} />
    </MemoryRouter>,
  )

describe('lecteur d’exercice', () => {
  it('ne montre jamais la solution avant une tentative', () => {
    renderEx(qcm)
    expect(screen.queryByText('SOLUTION-SECRETE')).toBeNull()
    fireEvent.click(screen.getByText('Vérifier'))
    // sans réponse choisie : avertissement, toujours pas de solution
    expect(screen.getByRole('alert')).toBeTruthy()
    expect(screen.queryByText('SOLUTION-SECRETE')).toBeNull()
  })

  it('corrige, affiche le feedback du piège et enregistre l’erreur', () => {
    useStore.getState().resetAll()
    renderEx(qcm)
    fireEvent.click(screen.getByText('n'))
    fireEvent.click(screen.getByText('Vérifier'))
    expect(screen.getByText('Pas tout à fait.')).toBeTruthy()
    expect(screen.getByText('SOLUTION-SECRETE')).toBeTruthy()
    const at = useStore.getState().attempts
    expect(at).toHaveLength(1)
    expect(at[0].correct).toBe(false)
    expect(at[0].errorTags).toEqual(['variance-n-vs-n1'])
  })

  it('reconnaît un piège numérique et accepte la virgule', () => {
    renderEx(num)
    const input = screen.getByLabelText('Votre réponse numérique')
    fireEvent.change(input, { target: { value: '2' } })
    fireEvent.click(screen.getByText('Vérifier'))
    expect(screen.getByText('PIEGE-N')).toBeTruthy()
    cleanup()
    renderEx(num)
    fireEvent.change(screen.getByLabelText('Votre réponse numérique'), { target: { value: '2,5' } })
    fireEvent.click(screen.getByText('Vérifier'))
    expect(screen.getByText('Correct.')).toBeTruthy()
  })

  it('en mode examen, aucune correction n’est affichée', () => {
    const onDone = vi.fn()
    renderEx(qcm, 'exam', onDone)
    fireEvent.click(screen.getByText('n'))
    fireEvent.click(screen.getByText('Valider la réponse'))
    expect(onDone).toHaveBeenCalledWith(expect.objectContaining({ correct: false }))
    expect(screen.queryByText('SOLUTION-SECRETE')).toBeNull()
    expect(screen.queryByText('Pas tout à fait.')).toBeNull()
  })
})
