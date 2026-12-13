import { Link } from 'react-router-dom'
import { allNavGroups, PageHead } from '../components/Layout'
import { Icon } from '../components/ui/Icon'

export default function MenuPage() {
  return (
    <div className="page-narrow">
      <PageHead title="Toutes les sections" />
      {allNavGroups.map((g) => (
        <section key={g.label} style={{ marginBottom: 20 }}>
          <h3>{g.label}</h3>
          <div className="list">
            {g.items.map((it) => (
              <Link key={it.to} to={it.to} className="list-row">
                <Icon name={it.icon} width={20} height={20} style={{ color: 'var(--majorelle)' }} />
                {it.label}
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
