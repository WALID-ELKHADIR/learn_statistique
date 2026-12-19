import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { chapters, sectionPath } from '../book'
import { useStore } from '../store/useStore'
import { SearchDialog } from './book/SearchDialog'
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

type NavItem = { to: string; label: string; icon: string; end?: boolean }
const train: NavItem[] = [
  { to: '/examens', label: 'Examens', icon: 'scroll' },
  { to: '/professeur', label: 'TD du professeur', icon: 'book' },
  { to: '/definitions', label: 'Définitions', icon: 'cards' },
]
const tools: NavItem[] = [
  { to: '/formulaire', label: 'Formulaire', icon: 'source' },
  { to: '/tables', label: 'Tables', icon: 'chart' },
  { to: '/labo', label: 'Laboratoire', icon: 'lab' },
  { to: '/quel-test', label: 'Quel test utiliser ?', icon: 'compass' },
]
const more: NavItem[] = [
  { to: '/parcours', label: 'Tableau de bord du parcours', icon: 'home' },
  { to: '/carte', label: 'Carte des 39 leçons', icon: 'map' },
  { to: '/chapitres', label: 'Leçons détaillées', icon: 'book' },
  { to: '/entrainement', label: 'Exercices à volonté', icon: 'pencil' },
  { to: '/revision', label: 'Révision espacée', icon: 'refresh' },
  { to: '/defi', label: 'Défi du jour', icon: 'flame' },
  { to: '/faiblesses', label: 'Mes faiblesses', icon: 'target' },
  { to: '/progression', label: 'Progression', icon: 'chart' },
  { to: '/succes', label: 'Succès', icon: 'trophy' },
  { to: '/sources', label: 'Sources et audit', icon: 'source' },
  { to: '/parametres', label: 'Paramètres', icon: 'settings' },
]

/** Toutes les pages, pour le menu complet (seule navigation complète sur mobile). */
export const allNavGroups: { label: string; items: NavItem[] }[] = [
  { label: 'S’entraîner', items: train },
  { label: 'Outils', items: tools },
  { label: 'Parcours détaillé et suivi', items: more },
]

function Course() {
  const done = useStore((s) => s.book.done)
  const { pathname } = useLocation()
  const here = /^\/cours\/(\d)/.exec(pathname)?.[1]
  return (
    <nav aria-label="Le cours">
      <div className="nav-group">Le cours</div>
      {chapters.map((c) => {
        const n = c.sections.filter((s) => done[s.id]).length
        return (
          <div key={c.n} style={{ '--ch': c.color } as CSSProperties}>
            <NavLink to={`/cours/${c.n}`} end className="nav-link nav-ch">
              <span className="nav-n" data-full={n === c.sections.length || undefined}>
                {c.n}
              </span>
              {c.title}
            </NavLink>
            {here === String(c.n) && (
              <ul className="nav-sections">
                {c.sections.map((s) => (
                  <li key={s.id}>
                    <NavLink to={sectionPath(s)} data-done={!!done[s.id] || undefined}>
                      {s.title}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </nav>
  )
}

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

function Links({ label, items }: { label: string; items: NavItem[] }) {
  return (
    <nav aria-label={label}>
      <div className="nav-group">{label}</div>
      {items.map((it) => (
        <NavLink key={it.to} to={it.to} end={it.end} className="nav-link">
          <Icon name={it.icon} />
          {it.label}
        </NavLink>
      ))}
    </nav>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const loc = useLocation()
  const [searching, setSearching] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [loc.pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearching((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="app">
      <a
        href="#contenu"
        className="sr-only skip"
        onClick={(e) => {
          // le routeur utilise le « # » : on déplace le focus sans changer d'adresse
          e.preventDefault()
          document.getElementById('contenu')?.focus()
        }}
      >
        Aller au contenu
      </a>
      <aside className="sidebar" aria-label="Navigation principale">
        <Link to="/" className="brand">
          <BrandMark />
          LearnStatistique
        </Link>
        <button type="button" className="nav-search" onClick={() => setSearching(true)}>
          Rechercher
          <kbd>Ctrl K</kbd>
        </button>
        <Course />
        <Links label="S’entraîner" items={train} />
        <Links label="Outils" items={tools} />
        <div className="sidebar-foot">
          <NavLink to="/menu" className="nav-link">
            <Icon name="bars" />
            Parcours détaillé et suivi
          </NavLink>
          <NavLink to="/parametres" className="nav-link">
            <Icon name="settings" />
            Paramètres
          </NavLink>
        </div>
      </aside>
      <main id="contenu" className="main" tabIndex={-1}>
        {children}
      </main>
      <nav className="bottom-nav" aria-label="Navigation mobile">
        <NavLink to="/" className={() => (loc.pathname === '/' || loc.pathname.startsWith('/cours') ? 'active' : '')}>
          <Icon name="book" />
          Cours
        </NavLink>
        <NavLink to="/examens" className={() => (loc.pathname.startsWith('/examen') ? 'active' : '')}>
          <Icon name="scroll" />
          Examens
        </NavLink>
        <NavLink to="/definitions">
          <Icon name="cards" />
          Définitions
        </NavLink>
        <button type="button" onClick={() => setSearching(true)}>
          <Icon name="search" />
          Chercher
        </button>
        <NavLink to="/menu">
          <Icon name="menu" />
          Plus
        </NavLink>
      </nav>
      <SearchDialog open={searching} onClose={() => setSearching(false)} />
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
