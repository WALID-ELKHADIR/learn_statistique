import { useState } from 'react'
import { BrandMark } from '../components/Layout'
import { Seg } from '../components/viz/plot'
import { useStore, type Profile, type Theme } from '../store/useStore'

export default function Onboarding() {
  const setProfile = useStore((s) => s.setProfile)
  const setTheme = useStore((s) => s.setTheme)
  const setOpenAccess = useStore((s) => s.setOpenAccess)
  const theme = useStore((s) => s.theme)
  const [name, setName] = useState('')
  const [level, setLevel] = useState<Profile['level']>('moyen')
  const [examMode, setExamMode] = useState(false)

  return (
    <div className="main" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
      <div className="page-narrow" style={{ width: '100%' }}>
        <div className="row" style={{ gap: 12, marginBottom: 24 }}>
          <BrandMark />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 750, fontSize: '1.2rem' }}>LearnStatistique</span>
        </div>
        <h1>De la moyenne au test d’hypothèse, une étape à la fois.</h1>
        <p className="muted" style={{ fontSize: '1.1rem', maxWidth: '60ch' }}>
          Un parcours construit à partir des cours et TD du module M116 (Pr. A. Qaffou, EST Béni Mellal). Les explications intuitives sont en darija, les définitions en français, les formules en notation du cours.
        </p>

        <div className="card mt-lg stack" style={{ gap: 18 }}>
          <div className="stack" style={{ gap: 6 }}>
            <label htmlFor="ob-name" style={{ fontWeight: 700 }}>
              Votre prénom (facultatif)
            </label>
            <input id="ob-name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Prénom" autoComplete="given-name" />
          </div>
          <div className="stack" style={{ gap: 6 }}>
            <span style={{ fontWeight: 700 }}>Votre aisance actuelle en statistique</span>
            <Seg label="Niveau" value={level} onChange={setLevel} options={[{ id: 'debutant', label: 'Je débute' }, { id: 'moyen', label: 'J’ai des bases' }, { id: 'avance', label: 'À l’aise' }]} />
          </div>
          <div className="stack" style={{ gap: 6 }}>
            <span style={{ fontWeight: 700 }}>Thème</span>
            <Seg<Theme> label="Thème" value={theme} onChange={setTheme} options={[{ id: 'system', label: 'Système' }, { id: 'light', label: 'Clair' }, { id: 'dark', label: 'Sombre' }]} />
          </div>
          <div className="card-flat stack" style={{ gap: 8 }}>
            <b>Comment fonctionne le parcours</b>
            <ul style={{ margin: 0, paddingLeft: '1.2em' }}>
              <li>Trois étapes : A (statistique descriptive) et B (probabilités) sont les prérequis ; C est le cours officiel d’inférence.</li>
              <li>Une leçon est validée à 80 % ; un chapitre est terminé quand son évaluation atteint 80 %, maîtrisé à 90 %.</li>
              <li>Chaque nouvelle tentative utilise des questions différentes. La correction n’apparaît qu’après votre réponse.</li>
              <li>Le badge bleu « Officiel » signale le contenu des documents du professeur ; le badge safran « Complément » ce qui a été ajouté pour aider.</li>
            </ul>
          </div>
          <label className="row" style={{ alignItems: 'flex-start' }}>
            <input type="checkbox" checked={examMode} onChange={(e) => setExamMode(e.target.checked)} style={{ marginTop: 6 }} />
            <span>
              <b>Mode examen</b> : j’ai déjà les bases et je veux accéder tout de suite à tous les chapitres et TD. La maîtrise reste calculée normalement. Modifiable dans les paramètres.
            </span>
          </label>
          <div className="row">
            <button
              className="btn"
              type="button"
              onClick={() => {
                setOpenAccess(examMode)
                setProfile({ name: name.trim(), level, onboarded: true })
              }}
            >
              Commencer le parcours
            </button>
          </div>
        </div>
        <p className="tiny muted mt">Vos données restent dans ce navigateur (aucun compte, aucun envoi). Vous pouvez les exporter depuis les paramètres.</p>
      </div>
    </div>
  )
}
