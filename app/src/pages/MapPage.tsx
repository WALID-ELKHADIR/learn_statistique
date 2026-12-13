/** Carte du parcours : un chemin sinueux sur papier millimétré, découpé en territoires. */
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { PageHead } from '../components/Layout'
import { StatusBadge } from '../components/ui/Badges'
import { chapters, territories, territoryById } from '../content/curriculum'
import { bestAssessment, chapterLockReasons, chapterStatus } from '../engine/learning/progress'
import type { Status } from '../engine/learning/types'
import { useLearning } from '../store/useStore'

function useNarrow() {
  const q = '(max-width: 700px)'
  const [narrow, setNarrow] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setNarrow(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return narrow
}

const statusFill: Record<Status, string> = {
  locked: 'var(--surface-2)',
  available: 'var(--surface)',
  'in-progress': 'var(--saffron-soft)',
  completed: 'var(--teal)',
  mastered: 'var(--plum)',
}

export default function MapPage() {
  const s = useLearning()
  const nav = useNavigate()
  const [hover, setHover] = useState<string | null>(null)
  const narrow = useNarrow()
  const W = narrow ? 460 : 1000
  const COLS = narrow ? 2 : 4
  const ROW_H = 200
  const PAD_X = narrow ? 115 : 120
  const rows = Math.ceil(chapters.length / COLS)
  const H = rows * ROW_H + 60
  const pos = chapters.map((c, i) => {
    const r = Math.floor(i / COLS)
    const k = i % COLS
    const col = r % 2 === 0 ? k : COLS - 1 - k
    return { c, x: PAD_X + (col * (W - 2 * PAD_X)) / (COLS - 1), y: 90 + r * ROW_H }
  })
  // chemin : segments droits sur une rangée, demi-boucles entre les rangées
  let d = `M${pos[0].x - 70},${pos[0].y}L${pos[0].x},${pos[0].y}`
  for (let i = 1; i < pos.length; i++) {
    const a = pos[i - 1]
    const b = pos[i]
    if (a.y === b.y) d += `L${b.x},${b.y}`
    else {
      const dir = a.x > W / 2 ? 1 : -1
      d += `C${a.x + dir * 110},${a.y} ${b.x + dir * 110},${b.y} ${b.x},${b.y}`
    }
  }
  const statuses = Object.fromEntries(chapters.map((c) => [c.id, chapterStatus(s, c.id)]))
  const lastDone = pos.reduce((acc, p, i) => (statuses[p.c.id] === 'completed' || statuses[p.c.id] === 'mastered' ? i : acc), -1)
  const hovered = hover ? chapters.find((c) => c.id === hover) : null

  return (
    <div className="page">
      <PageHead title="Carte du parcours">
        <p>Seize chapitres, six territoires. Un chapitre s’ouvre quand le précédent est terminé (évaluation ≥ 80 %). Cliquez sur une étape pour l’ouvrir.</p>
      </PageHead>
      <div className="map-wrap">
        <svg className="map-svg" viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Carte des chapitres">
          <defs>
            <pattern id="mapgrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="var(--grid)" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width={W} height={H} fill="url(#mapgrid)" />
          {/* zones des territoires */}
          {territories.map((t) => {
            const ps = pos.filter((p) => t.chapterIds.includes(p.c.id))
            const rowsY = [...new Set(ps.map((p) => p.y))]
            return (
              <g key={t.id}>
                {rowsY.map((ry, k) => {
                  const seg = ps.filter((p) => p.y === ry)
                  const x0 = Math.min(...seg.map((p) => p.x)) - 92
                  const x1 = Math.max(...seg.map((p) => p.x)) + 92
                  return (
                    <g key={ry}>
                      <rect x={x0} y={ry - 66} width={x1 - x0} height={150} rx={24} fill={t.color} opacity={0.08} />
                      {k === 0 && (
                        <text x={x1 > W * 0.85 && seg.length === 1 ? x1 - 14 : x0 + 16} y={ry - 46} textAnchor={x1 > W * 0.85 && seg.length === 1 ? 'end' : 'start'} style={{ fill: t.color, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>
                          {t.name}
                        </text>
                      )}
                    </g>
                  )
                })}
              </g>
            )
          })}
          <path d={d} fill="none" stroke="var(--line-strong)" strokeWidth={6} strokeLinecap="round" strokeDasharray="2 12" />
          {lastDone >= 0 && (
            <path d={d} fill="none" stroke="var(--teal)" strokeWidth={6} strokeLinecap="round" pathLength={pos.length - 1 + 0.6} strokeDasharray={`${lastDone + 0.6} 1000`} />
          )}
          {pos.map(({ c, x, y }) => {
            const st = statuses[c.id]
            const terr = territoryById[c.territoryId]
            const locked = st === 'locked'
            const best = bestAssessment(s, c.id)
            const filled = st === 'completed' || st === 'mastered'
            return (
              <g
                key={c.id}
                className={`map-node ${locked ? 'locked' : ''}`}
                tabIndex={0}
                role="link"
                aria-label={`${c.number} ${c.title} — ${st}`}
                onClick={() => nav(`/chapitre/${c.id}`)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && nav(`/chapitre/${c.id}`)}
                onMouseEnter={() => setHover(c.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(c.id)}
                onBlur={() => setHover(null)}
              >
                <circle className="ring" cx={x} cy={y} r={36} fill={statusFill[st]} stroke={locked ? 'var(--line-strong)' : terr.color} strokeWidth={3} strokeDasharray={c.origin === 'supplementary' ? '6 5' : undefined} />
                {st === 'in-progress' && <circle cx={x} cy={y} r={44} fill="none" stroke="var(--saffron)" strokeWidth={2} strokeDasharray="3 5" />}
                {locked ? (
                  <path transform={`translate(${x - 12},${y - 12})`} d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6v-9Zm6 4v2" fill="none" stroke="var(--muted)" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <text x={x} y={y + 6} textAnchor="middle" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 19, fill: filled ? '#fff' : 'var(--ink)' }}>
                    {c.number}
                  </text>
                )}
                <foreignObject x={x - 90} y={y + 42} width={180} height={60}>
                  <div style={{ textAlign: 'center', fontSize: 13, lineHeight: 1.25, color: locked ? 'var(--muted)' : 'var(--ink)' }}>
                    {c.title}
                    {best > 0 && <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-2)' }}>évaluation {Math.round(best * 100)} %</div>}
                  </div>
                </foreignObject>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="row mt" style={{ minHeight: 48 }}>
        {hovered ? (
          <div className="card-flat" style={{ flex: 1 }}>
            <div className="row">
              <b>
                {hovered.number} — {hovered.title}
              </b>
              <StatusBadge status={statuses[hovered.id]} />
            </div>
            {statuses[hovered.id] === 'locked' && <div className="small muted">{chapterLockReasons(s, hovered).slice(0, 2).join(' · ')}</div>}
          </div>
        ) : (
          <div className="legend" style={{ marginTop: 0 }}>
            {(['locked', 'available', 'in-progress', 'completed', 'mastered'] as Status[]).map((st) => (
              <StatusBadge key={st} status={st} />
            ))}
            <span className="small muted">Cercle en pointillés : chapitre complémentaire (hors documents officiels).</span>
          </div>
        )}
      </div>
    </div>
  )
}
