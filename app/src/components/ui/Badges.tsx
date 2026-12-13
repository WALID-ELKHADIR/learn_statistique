import { documentById } from '../../content/documents'
import type { Origin, SourceRef } from '../../content/types'
import { statusLabel } from '../../engine/learning/progress'
import type { Status } from '../../engine/learning/types'
import { Icon } from './Icon'

export function OriginBadge({ origin, short }: { origin: Origin; short?: boolean }) {
  return origin === 'official' ? (
    <span className="badge badge-official" title="Contenu issu des documents du Pr. Qaffou">
      {short ? 'Officiel' : 'Cours officiel'}
    </span>
  ) : (
    <span className="badge badge-supp" title="Contenu créé pour aider à comprendre le cours ; ne figure pas dans les documents du professeur">
      {short ? 'Complément' : 'Complément (non officiel)'}
    </span>
  )
}

export function SourceLabel({ source }: { source?: SourceRef }) {
  if (!source) return null
  const doc = documentById[source.docId]
  return (
    <span className="tiny muted" style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
      <Icon name="source" width={14} height={14} />
      {doc ? doc.title : source.docId}, {source.location}
    </span>
  )
}

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`status status-${status}`}>{statusLabel[status]}</span>
}

export function Progress({ value, tone, label }: { value: number; tone?: 'saffron' | 'teal'; label?: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100)
  return (
    <div className={`progress ${tone ?? ''}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <span style={{ width: `${pct}%` }} />
    </div>
  )
}

export const pct = (x: number) => `${Math.round(x * 100)} %`
