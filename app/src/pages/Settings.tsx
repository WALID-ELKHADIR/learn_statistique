import { useRef, useState } from 'react'
import { PageHead } from '../components/Layout'
import { Seg } from '../components/viz/plot'
import { useStore, type Theme } from '../store/useStore'

export default function Settings() {
  const profile = useStore((s) => s.profile)
  const setProfile = useStore((s) => s.setProfile)
  const theme = useStore((s) => s.theme)
  const setTheme = useStore((s) => s.setTheme)
  const openAccess = useStore((s) => s.openAccess)
  const setOpenAccess = useStore((s) => s.setOpenAccess)
  const resetAll = useStore((s) => s.resetAll)
  const importState = useStore((s) => s.importState)
  const [confirmReset, setConfirmReset] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const file = useRef<HTMLInputElement>(null)

  const exportData = () => {
    const raw = localStorage.getItem('learnstatistique-v1') ?? '{}'
    const blob = new Blob([raw], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `learnstatistique-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div className="page-narrow">
      <PageHead title="Paramètres" />
      <div className="stack" style={{ gap: 16 }}>
        <section className="card stack">
          <h3 style={{ margin: 0 }}>Profil</h3>
          <label className="stack" style={{ gap: 4 }}>
            <span className="small">Prénom</span>
            <input className="input" value={profile.name} onChange={(e) => setProfile({ name: e.target.value })} />
          </label>
          <div className="stack" style={{ gap: 4 }}>
            <span className="small">Thème</span>
            <Seg<Theme> label="Thème" value={theme} onChange={setTheme} options={[{ id: 'system', label: 'Système' }, { id: 'light', label: 'Clair' }, { id: 'dark', label: 'Sombre' }]} />
          </div>
          <label className="row">
            <input type="checkbox" checked={profile.showDarija} onChange={(e) => setProfile({ showDarija: e.target.checked })} />
            <span>Afficher les explications en darija</span>
          </label>
        </section>

        <section className="card stack">
          <h3 style={{ margin: 0 }}>Mode examen</h3>
          <p className="small muted" style={{ margin: 0 }}>
            Ouvre tous les chapitres, leçons, évaluations et TD sans attendre les prérequis — utile à l’approche d’un examen. Les statuts « terminé » et « maîtrisé » restent calculés strictement sur vos résultats.
          </p>
          <label className="row">
            <input type="checkbox" checked={openAccess} onChange={(e) => setOpenAccess(e.target.checked)} />
            <span>{openAccess ? 'Activé : tout le contenu est accessible' : 'Désactivé : progression stricte A → B → C'}</span>
          </label>
        </section>

        <section className="card stack">
          <h3 style={{ margin: 0 }}>Données</h3>
          <p className="small muted" style={{ margin: 0 }}>Votre progression est enregistrée uniquement dans ce navigateur. Exportez-la pour la sauvegarder ou la transférer sur un autre appareil.</p>
          <div className="row">
            <button className="btn btn-ghost" type="button" onClick={exportData}>
              Exporter ma progression
            </button>
            <button className="btn btn-ghost" type="button" onClick={() => file.current?.click()}>
              Importer une sauvegarde
            </button>
            <input
              ref={file}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={async (e) => {
                const f = e.target.files?.[0]
                if (!f) return
                const ok = importState(await f.text())
                setMsg(ok ? 'Sauvegarde importée.' : 'Fichier non reconnu : aucune donnée modifiée.')
                e.target.value = ''
              }}
            />
          </div>
          {msg && (
            <p className="small" role="status" style={{ margin: 0 }}>
              {msg}
            </p>
          )}
        </section>

        <section className="card stack" style={{ borderColor: 'var(--coral)' }}>
          <h3 style={{ margin: 0 }}>Réinitialiser</h3>
          <p className="small muted" style={{ margin: 0 }}>Efface toute la progression, les réponses, la révision et les succès. Action irréversible (exportez d’abord si besoin).</p>
          {!confirmReset ? (
            <button className="btn btn-ghost" type="button" style={{ alignSelf: 'flex-start', color: 'var(--coral)', borderColor: 'var(--coral)' }} onClick={() => setConfirmReset(true)}>
              Réinitialiser ma progression
            </button>
          ) : (
            <div className="row">
              <span className="small">Confirmer l’effacement définitif ?</span>
              <button className="btn" type="button" style={{ background: 'var(--coral)' }} onClick={() => resetAll()}>
                Oui, tout effacer
              </button>
              <button className="btn btn-ghost" type="button" onClick={() => setConfirmReset(false)}>
                Annuler
              </button>
            </div>
          )}
        </section>

        <p className="tiny muted">LearnStatistique · fonctionne hors ligne, sans compte ni service externe. Contenu basé sur les documents du module M116 (Pr. A. Qaffou).</p>
      </div>
    </div>
  )
}
