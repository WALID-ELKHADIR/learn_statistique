import { useEffect, type ReactNode } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { dueCards } from '../engine/learning/srs'
import { levelInfo } from '../engine/learning/xp'
import { useStore } from '../store/useStore'
import { Progress } from './ui/Badges'
import { Icon } from './ui/Icon'

export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="var(--majorelle)" />
      <path d="M8 46c8 0 10-28 24-28s16 28 24 28" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M22 52h20" stroke="var(--saffron)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

const groups: { label: string; items: { to: string; label: string; icon: string; end?: boolean }[] }[] = [
  {
    label: 'Apprendre',
    items: [
      { to: '/', label: 'Accueil', icon: 'home', end: true },
      { to: '/carte', label: 'Carte du parcours', icon: 'map' },
      { to: '/chapitres', label: 'Chapitres', icon: 'book' },
      { to: '/labo', label: 'Laboratoire visuel', icon: 'lab' },
    ],
  },
  {
    label: 'S’entraîner',
    items: [
      { to: '/professeur', label: 'Exercices du professeur', icon: 'scroll' },
      { to: '/entrainement', label: 'Entraînement', icon: 'pencil' },
      { to: '/defi', label: 'Défi du jour', icon: 'flame' },
      { to: '/revision', label: 'Révision', icon: 'cards' },
      { to: '/faiblesses', label: 'Mes faiblesses', icon: 'target' },
    ],
  },
  {
    label: 'Suivre',
    items: [
      { to: '/progression', label: 'Progression', icon: 'chart' },
      { to: '/succes', label: 'Succès', icon: 'trophy' },
    ],
  },
  {
    label: 'Outils',
    items: [
      { to: '/quel-test', label: 'Quel test utiliser ?', icon: 'compass' },
      { to: '/sources', label: 'Sources et audit', icon: 'source' },
      { to: '/parametres', label: 'Paramètres', icon: 'settings' },
    ],
  },
]

export const allNavGroups = groups

function Toasts() {
  const toasts = useStore((s) => s.toasts)
  const dismiss = useStore((s) => s.dismissToast)
  useEffect(() => {
    if (!toasts.length) return
    const t = setTimeout(() => dismiss(toasts[0].id), toasts[0].kind === 'achievement' ? 6000 : 3200)
    return () => clearTimeout(t)
  }, [toasts, dismiss])
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.kind}`}>
          <Icon name={t.kind === 'achievement' ? 'trophy' : t.kind === 'xp' ? 'star' : 'info'} width={20} height={20} style={{ flex: 'none', marginTop: 2 }} />
          <div>
            <div style={{ fontWeight: 700 }}>{t.title}</div>
            {t.body && <div className="small" style={{ opacity: 0.85 }}>{t.body}</div>}
          </div>
          <button type="button" aria-label="Fermer" onClick={() => dismiss(t.id)}>
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const xp = useStore((s) => s.xpLog.reduce((a, e) => a + e.amount, 0))
  const srs = useStore((s) => s.srs)
  const name = useStore((s) => s.profile.name)
  const due = dueCards(srs, Date.now()).length
  const lv = levelInfo(xp)
  const loc = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [loc.pathname])

  return (
    <div className="app">
      <a href="#contenu" className="sr-only">
        Aller au contenu
      </a>
      <aside className="sidebar" aria-label="Navigation principale">
        <Link to="/" className="brand">
          <BrandMark />
          LearnStatistique
        </Link>
        {groups.map((g) => (
          <nav key={g.label} aria-label={g.label}>
            <div className="nav-group">{g.label}</div>
            {g.items.map((it) => (
              <NavLink key={it.to} to={it.to} end={it.end} className="nav-link">
                <Icon name={it.icon} />
                {it.label}
                {it.to === '/revision' && due > 0 && <span className="nav-badge" aria-label={`${due} révisions dues`}>{due}</span>}
              </NavLink>
            ))}
          </nav>
        ))}
        <div className="sidebar-foot">
          <Link to="/succes" style={{ color: 'inherit', textDecoration: 'none' }}>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
              <span className="small" style={{ fontWeight: 700 }}>
                {name ? `${name} · ` : ''}Niveau {lv.level}
              </span>
              <span className="tiny muted">{xp} XP</span>
            </div>
            <Progress value={lv.progress} tone="saffron" label={`Progression vers le niveau ${lv.level + 1}`} />
          </Link>
        </div>
      </aside>
      <main id="contenu" className="main">
        {children}
      </main>
      <nav className="bottom-nav" aria-label="Navigation mobile">
        <NavLink to="/" end>
          <Icon name="home" />
          Accueil
        </NavLink>
        <NavLink to="/carte">
          <Icon name="map" />
          Carte
        </NavLink>
        <NavLink to="/professeur">
          <Icon name="scroll" />
          TD
        </NavLink>
        <NavLink to="/revision">
          <Icon name="cards" />
          Révision{due > 0 ? ` (${due})` : ''}
        </NavLink>
        <NavLink to="/menu">
          <Icon name="bars" />
          Plus
        </NavLink>
      </nav>
      <Toasts />
    </div>
  )
}

export function PageHead({ title, children, crumbs }: { title: ReactNode; children?: ReactNode; crumbs?: { to: string; label: string }[] }) {
  return (
    <header className="page-head">
      {crumbs && (
        <div className="crumbs">
          {crumbs.map((c, i) => (
            <span key={c.to}>
              {i > 0 && ' / '}
              <Link to={c.to}>{c.label}</Link>
            </span>
          ))}
        </div>
      )}
      <h1>{title}</h1>
      {children}
    </header>
  )
}
