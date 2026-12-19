import { MotionConfig } from 'motion/react'
import { lazy, Suspense, useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { useStore } from './store/useStore'
import Home from './pages/book/Home'

const Reader = lazy(() => import('./pages/book/Reader'))
const ChapterHome = lazy(() => import('./pages/book/ChapterHome'))
const ExamList = lazy(() => import('./pages/book/Exam').then((m) => ({ default: m.ExamList })))
const ExamPage = lazy(() => import('./pages/book/Exam').then((m) => ({ default: m.ExamPage })))
const Definitions = lazy(() => import('./pages/book/Definitions'))
const Formulaire = lazy(() => import('./pages/book/Formulaire'))
const Tables = lazy(() => import('./pages/book/Tables'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const MapPage = lazy(() => import('./pages/MapPage'))
const Chapters = lazy(() => import('./pages/Chapters'))
const ChapterPage = lazy(() => import('./pages/ChapterPage'))
const LessonPage = lazy(() => import('./pages/LessonPage'))
const AssessmentPage = lazy(() => import('./pages/AssessmentPage'))
const Practice = lazy(() => import('./pages/Practice'))
const PracticeRun = lazy(() => import('./pages/PracticeRun'))
const Professor = lazy(() => import('./pages/Professor'))
const ProfessorExercisePage = lazy(() => import('./pages/ProfessorExercisePage'))
const Lab = lazy(() => import('./pages/Lab'))
const Revision = lazy(() => import('./pages/Revision'))
const Weaknesses = lazy(() => import('./pages/Weaknesses'))
const Daily = lazy(() => import('./pages/Daily'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Achievements = lazy(() => import('./pages/Achievements'))
const DecisionAssistant = lazy(() => import('./pages/DecisionAssistant'))
const Sources = lazy(() => import('./pages/Sources'))
const Settings = lazy(() => import('./pages/Settings'))
const MenuPage = lazy(() => import('./pages/MenuPage'))

/** Applique le thème (clair / sombre / système). */
function useTheme() {
  const theme = useStore((s) => s.theme)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches)
      document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    }
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [theme])
}

/**
 * Temps d'activité : une minute est comptée seulement si l'onglet est visible et qu'il y a eu une interaction
 * dans la dernière minute. Ce temps est affiché à part : il n'est jamais utilisé comme mesure d'apprentissage.
 */
function useActivity() {
  const add = useStore((s) => s.addActivity)
  useEffect(() => {
    let last = Date.now()
    const mark = () => (last = Date.now())
    const evs = ['pointerdown', 'keydown', 'scroll', 'input'] as const
    evs.forEach((e) => window.addEventListener(e, mark, { passive: true }))
    const id = setInterval(() => {
      if (document.visibilityState === 'visible' && Date.now() - last < 60_000) add(1)
    }, 60_000)
    return () => {
      clearInterval(id)
      evs.forEach((e) => window.removeEventListener(e, mark))
    }
  }, [add])
}

export default function App() {
  useTheme()
  useActivity()
  return (
    <MotionConfig reducedMotion="user">
    <HashRouter>
      <Layout>
        <Suspense fallback={<p className="muted">Chargement…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cours/:n" element={<ChapterHome />} />
            <Route path="/cours/:n/:id" element={<Reader />} />
            <Route path="/examens" element={<ExamList />} />
            <Route path="/examen/:id" element={<ExamPage />} />
            <Route path="/definitions" element={<Definitions />} />
            <Route path="/formulaire" element={<Formulaire />} />
            <Route path="/tables" element={<Tables />} />
            <Route path="/parcours" element={<Dashboard />} />
            <Route path="/carte" element={<MapPage />} />
            <Route path="/chapitres" element={<Chapters />} />
            <Route path="/chapitre/:id" element={<ChapterPage />} />
            <Route path="/lecon/:id" element={<LessonPage />} />
            <Route path="/evaluation/:id" element={<AssessmentPage />} />
            <Route path="/entrainement" element={<Practice />} />
            <Route path="/entrainement/:kind/:id" element={<PracticeRun />} />
            <Route path="/professeur" element={<Professor />} />
            <Route path="/professeur/:id" element={<ProfessorExercisePage />} />
            <Route path="/labo" element={<Lab />} />
            <Route path="/labo/:viz" element={<Lab />} />
            <Route path="/revision" element={<Revision />} />
            <Route path="/faiblesses" element={<Weaknesses />} />
            <Route path="/defi" element={<Daily />} />
            <Route path="/progression" element={<Analytics />} />
            <Route path="/succes" element={<Achievements />} />
            <Route path="/quel-test" element={<DecisionAssistant />} />
            <Route path="/sources" element={<Sources />} />
            <Route path="/parametres" element={<Settings />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </HashRouter>
    </MotionConfig>
  )
}
