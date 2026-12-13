import { PageHead } from '../components/Layout'
import { Progress } from '../components/ui/Badges'
import { Icon } from '../components/ui/Icon'
import { achievements } from '../engine/learning/achievements'
import { levelInfo, levelTitle } from '../engine/learning/xp'
import { useStore } from '../store/useStore'

export default function Achievements() {
  const earned = useStore((s) => s.achievements)
  const xpLog = useStore((s) => s.xpLog)
  const xp = xpLog.reduce((a, e) => a + e.amount, 0)
  const lv = levelInfo(xp)
  const n = achievements.filter((a) => earned[a.id]).length
  return (
    <div className="page">
      <PageHead title="Succès et niveaux">
        <p>Les points récompensent les réponses justes, les leçons validées et les chapitres terminés — jamais le temps passé.</p>
      </PageHead>
      <div className="hero">
        <div className="card">
          <div className="row" style={{ alignItems: 'baseline', gap: 14 }}>
            <span className="score-big" style={{ color: 'var(--saffron)' }}>{lv.level}</span>
            <div>
              <b>{levelTitle(lv.level)}</b>
              <div className="small muted">{xp} XP au total</div>
            </div>
          </div>
          <div className="mt">
            <Progress value={lv.progress} tone="saffron" label="Progression vers le niveau suivant" />
            <div className="tiny muted" style={{ marginTop: 4 }}>
              {lv.next - xp} XP avant le niveau {lv.level + 1}
            </div>
          </div>
        </div>
        <div className="card">
          <h3>Barème</h3>
          <table className="data small">
            <tbody>
              <tr><td>Bonne réponse (entraînement, défi)</td><td>5 × difficulté</td></tr>
              <tr><td>Leçon validée / à 90 %</td><td>50 / +30</td></tr>
              <tr><td>Évaluation de chapitre réussie</td><td>150</td></tr>
              <tr><td>Chapitre maîtrisé</td><td>100</td></tr>
              <tr><td>Exercice du professeur résolu</td><td>60</td></tr>
              <tr><td>Défi du jour / notion révisée</td><td>40 / 4</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <section className="section">
        <h2>
          Succès <span className="muted small">({n}/{achievements.length})</span>
        </h2>
        <div className="grid grid-3">
          {achievements.map((a) => {
            const ts = earned[a.id]
            return (
              <div key={a.id} className={`card achievement-tile ${ts ? '' : 'locked'}`}>
                <div className="medal">
                  <Icon name={a.icon} />
                </div>
                <div>
                  <b>{a.title}</b>
                  <div className="small muted">{a.description}</div>
                  {ts && <div className="tiny" style={{ color: 'var(--supp)', marginTop: 2 }}>Obtenu le {new Date(ts).toLocaleDateString('fr-FR')}</div>}
                </div>
              </div>
            )
          })}
        </div>
      </section>
      {xpLog.length > 0 && (
        <section className="section">
          <h2>Derniers points gagnés</h2>
          <div className="list">
            {[...xpLog].reverse().slice(0, 12).map((e, i) => (
              <div key={i} className="list-row small">
                <span style={{ width: 70, fontWeight: 700, color: 'var(--supp)' }}>+{e.amount}</span>
                <span style={{ flex: 1 }}>{e.reason}</span>
                <span className="muted">{new Date(e.ts).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
