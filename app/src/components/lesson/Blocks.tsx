import type { Block } from '../../content/types'
import { useStore } from '../../store/useStore'
import { ExerciseView, type ExerciseResult } from '../exercise/ExerciseView'
import { OriginBadge, SourceLabel } from '../ui/Badges'
import { Icon } from '../ui/Icon'
import { Rich, Tex } from '../ui/Rich'
import { Viz } from '../viz/Viz'

export function BlockView({ block, onCheck }: { block: Block; onCheck?: (r: ExerciseResult) => void }) {
  const showDarija = useStore((s) => s.profile.showDarija)
  switch (block.kind) {
    case 'text':
      return <Rich md={block.md} className="block" />
    case 'darija':
      if (!showDarija) return null
      return (
        <div className="darija block" lang="ary-Latn">
          <div className="darija-label">
            <Icon name="chat" width={15} height={15} /> B darija
          </div>
          <Rich md={block.md} />
        </div>
      )
    case 'definition':
      return (
        <div className="definition block">
          <div className="definition-head">
            <h4>{block.term}</h4>
            <OriginBadge origin={block.origin} short />
            <span className="spacer" />
            <SourceLabel source={block.source} />
          </div>
          <div className="definition-body">
            <Rich md={block.md} />
          </div>
        </div>
      )
    case 'formula':
      return (
        <div className="formula-card block">
          <div className="row">
            <h3 style={{ margin: 0 }}>{block.title}</h3>
            <OriginBadge origin={block.origin} short />
            <span className="spacer" />
            <SourceLabel source={block.source} />
          </div>
          <div className="formula-main">
            <Tex display>{block.latex}</Tex>
          </div>
          <dl className="kv">
            <dt>Ce qu’elle calcule</dt>
            <dd>
              <Rich md={block.calculates} />
            </dd>
            <dt>Symboles</dt>
            <dd>
              <dl className="symbols" style={{ margin: 0 }}>
                {block.symbols.map((s, i) => (
                  <div key={i} style={{ display: 'contents' }}>
                    <dt>
                      <Tex>{s.sym}</Tex>
                    </dt>
                    <dd>
                      <Rich md={s.meaning} inline />
                    </dd>
                  </div>
                ))}
              </dl>
            </dd>
            <dt>Quand l’utiliser</dt>
            <dd>
              <Rich md={block.when} />
            </dd>
            {block.assumptions && (
              <>
                <dt>Hypothèses</dt>
                <dd>
                  <Rich md={block.assumptions} />
                </dd>
              </>
            )}
            {block.interpretation && (
              <>
                <dt>Interprétation</dt>
                <dd>
                  <Rich md={block.interpretation} />
                </dd>
              </>
            )}
          </dl>
        </div>
      )
    case 'example':
      return (
        <div className="example block">
          <div className="row" style={{ marginBottom: 6 }}>
            <h3 style={{ margin: 0 }}>{block.title}</h3>
            <OriginBadge origin={block.origin} short />
            <span className="spacer" />
            <SourceLabel source={block.source} />
          </div>
          <Rich md={block.statement} />
          <ol>
            {block.steps.map((s, i) => (
              <li key={i}>
                <Rich md={s} />
              </li>
            ))}
          </ol>
          <div className="result">
            <Rich md={block.result} />
          </div>
        </div>
      )
    case 'viz':
      return (
        <div className="block">
          <Viz spec={block.viz} />
        </div>
      )
    case 'table':
      return (
        <div className="block">
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  {block.headers.map((h, i) => (
                    <th key={i}>
                      <Rich md={h} inline />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j}>
                        <Rich md={String(c)} inline />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <div className="caption">
              <Rich md={block.caption} />
            </div>
          )}
        </div>
      )
    case 'mistakes':
      return (
        <div className="mistakes block">
          {block.items.map((m, i) => (
            <div key={i} className="mistake">
              <div className="wrong">
                <span className="tag" style={{ color: 'var(--coral)' }}>
                  Erreur fréquente
                </span>
                <Rich md={m.wrong} />
              </div>
              <div className="right">
                <span className="tag" style={{ color: 'var(--teal)' }}>
                  Ce qu’il faut faire
                </span>
                <Rich md={m.right} />
              </div>
            </div>
          ))}
        </div>
      )
    case 'note':
      return (
        <div className={`note note-${block.tone} block`}>
          <Icon name={block.tone === 'warning' ? 'warning' : block.tone === 'source' ? 'source' : 'info'} />
          <Rich md={block.md} />
        </div>
      )
    case 'check':
      return (
        <div className="block">
          <ExerciseView ex={block.exercise} mode="learn" context="check" onDone={(r) => onCheck?.(r)} doneLabel="Valider" />
        </div>
      )
  }
}
