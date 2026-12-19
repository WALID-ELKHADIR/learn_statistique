/** Les encadrés du cours. Chaque type a son geste : réciter, dérouler, manipuler, répondre. */
import { useRef, useState, type MouseEvent } from 'react'
import type { Block } from '../../book/parse'
import type { VizSpec } from '../../content/types'
import { Icon } from '../ui/Icon'
import { Viz } from '../viz/Viz'
import { Figure } from './figures'
import { Inline, Md } from './Md'
import { Quiz, Reveal } from './Quiz'

type Box = Extract<Block, { t: 'box' }>

function Head({ icon, kind, title, children }: { icon: string; kind: string; title?: string; children?: React.ReactNode }) {
  return (
    <header className="bk-head">
      <Icon name={icon} width={20} height={20} />
      <h2>
        <span className="bk-kind">{kind}</span>
        {title && <span className="bk-title">{title}</span>}
      </h2>
      {children}
    </header>
  )
}

const LINES = 'li, p, td'

/** « À retenir » : en mode réciter, formules et mots clés sont masqués ; un clic (ou le bouton) dévoile une ligne. */
function Retenir({ b }: { b: Box }) {
  const [recite, setRecite] = useState(false)
  const body = useRef<HTMLDivElement>(null)
  const reveal = (e: MouseEvent) => {
    if (recite) (e.target as HTMLElement).closest(LINES)?.toggleAttribute('data-shown')
  }
  const revealNext = () => {
    const hidden = [...body.current!.querySelectorAll(LINES)].find((el) => !el.hasAttribute('data-shown') && el.querySelector('strong, .katex'))
    hidden?.setAttribute('data-shown', '')
  }
  return (
    <section className="bk-retenir" data-recite={recite || undefined}>
      <Head icon="book" kind="À retenir" title={b.title}>
        <button type="button" className="bk-tool" aria-pressed={recite} onClick={() => setRecite(!recite)}>
          <Icon name="eye" width={17} height={17} />
          {recite ? 'Tout montrer' : 'Réciter'}
        </button>
      </Head>
      {recite && (
        <div className="bk-recite">
          <span>Récite, puis touche une ligne pour vérifier.</span>
          <button type="button" className="btn btn-quiet btn-sm" onClick={revealNext}>
            Dévoiler la suivante
          </button>
        </div>
      )}
      {/* la clé remonte le bloc : toutes les lignes sont de nouveau masquées */}
      <div key={String(recite)} ref={body} className="bk-body" onClick={reveal}>
        <Md md={b.md} />
      </div>
    </section>
  )
}

/** Exemple corrigé : on cherche l'étape suivante avant de la dévoiler. */
function Exemple({ b }: { b: Box }) {
  const [n, setN] = useState(1)
  const total = b.steps.length
  return (
    <section className="bk-exemple">
      <Head icon="pencil" kind="Exemple corrigé" title={b.title} />
      <div className="bk-body">
        <Md md={b.steps[0]} />
        {b.steps.slice(1).map((s, i) => (
          <Reveal key={i} show={n > i + 1}>
            <div className="bk-step">
              <Md md={s} />
            </div>
          </Reveal>
        ))}
      </div>
      {total > 1 && (
        <footer>
          {n < total ? (
            <>
              <button type="button" className="btn btn-sm" onClick={() => setN(n + 1)}>
                Étape suivante
              </button>
              <button type="button" className="btn btn-quiet btn-sm" onClick={() => setN(total)}>
                Tout afficher
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => setN(1)}>
              <Icon name="refresh" width={16} height={16} /> Refaire
            </button>
          )}
          <span className="bk-dots" aria-label={`Étape ${n} sur ${total}`}>
            {b.steps.map((_, i) => (
              <i key={i} data-on={i < n || undefined} />
            ))}
          </span>
        </footer>
      )}
    </section>
  )
}

const simple: Record<string, [string, string]> = {
  idee: ['bulb', 'L’idée'],
  methode: ['target', 'Méthode'],
  piege: ['warning', 'Piège d’examen'],
  examen: ['scroll', 'Comme à l’examen'],
  source: ['info', 'Source'],
}

export function BookBlock({ b }: { b: Block }) {
  switch (b.t) {
    case 'md':
      return (
        <div className="bk-md">
          <Md md={b.md} />
        </div>
      )
    case 'quiz':
      return <Quiz questions={b.questions} />
    case 'fig':
    case 'viz':
      return (
        <figure className="bk-fig">
          {b.t === 'fig' ? (
            <Figure id={b.id} />
          ) : (
            <div className="viz">
              <Viz bare spec={{ id: b.id, props: b.props } as VizSpec} />
            </div>
          )}
          <figcaption>
            <Inline md={b.caption} />
          </figcaption>
        </figure>
      )
    case 'box': {
      if (b.kind === 'retenir') return <Retenir b={b} />
      if (b.kind === 'exemple') return <Exemple b={b} />
      if (b.kind === 'darija')
        return (
          <aside className="bk-darija" lang="ar-Latn">
            <b>B darija</b>
            <Md md={b.md} />
          </aside>
        )
      const [icon, kind] = simple[b.kind]
      return (
        <section className={`bk-${b.kind}`}>
          <Head icon={icon} kind={kind} title={b.title} />
          <div className="bk-body">
            <Md md={b.md} />
          </div>
        </section>
      )
    }
  }
}
