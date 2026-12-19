/** Définitions d'examen : liste à lire, ou paquet de cartes à réciter. */
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { chapters, definitions, sectionPath, type Definition } from '../../book'
import { norm } from '../../book/search'
import { Inline, Md } from '../../components/book/Md'
import { PageHead } from '../../components/Layout'
import { Seg } from '../../components/viz/plot'
import { useStore } from '../../store/useStore'

/** une série courte se termine : on revient plus volontiers */
const SERIES = 12

/** à revoir d'abord, puis jamais vues, puis sues ; ordre figé au début de la série */
function buildDeck(pool: Definition[], known: Record<string, boolean>) {
  const rank = (d: Definition) => (known[d.id] === false ? 0 : known[d.id] === undefined ? 1 : 2)
  return pool
    .map((d) => ({ d, r: rank(d), k: Math.random() }))
    .filter((x, _, all) => x.r < 2 || all.every((y) => y.r === 2))
    .sort((a, b) => a.r - b.r || a.k - b.k)
    .slice(0, SERIES)
    .map((x) => x.d)
}

function Recite({ pool }: { pool: Definition[] }) {
  const known = useStore((s) => s.book.known)
  const update = useStore((s) => s.updateBook)
  const [deck, setDeck] = useState(() => buildDeck(pool, known))
  const [i, setI] = useState(0)
  const [open, setOpen] = useState(false)
  const [ok, setOk] = useState(0)
  const d = deck[i]
  const answer = (yes: boolean) => {
    update((b) => ({ known: { ...b.known, [d.id]: yes } }))
    if (yes) setOk(ok + 1)
    setOpen(false)
    setI(i + 1)
  }
  if (!d)
    return (
      <div className="def-card def-end">
        <h2>
          {ok} sur {deck.length} sues
        </h2>
        <p>{ok === deck.length ? 'Toute la série est sue.' : 'Les définitions à revoir passeront en premier à la prochaine série.'}</p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setDeck(buildDeck(pool, known))
            setI(0)
            setOk(0)
          }}
        >
          Nouvelle série
        </button>
      </div>
    )
  return (
    <>
      <p className="small muted" style={{ textAlign: 'center' }}>
        Carte {i + 1} sur {deck.length}
      </p>
      <motion.div key={d.id} className="def-card" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
        <h2>
          <Inline md={d.term} />
        </h2>
        {open ? (
          <>
            <div className="def-answer">
              <Md md={d.md} />
            </div>
            <div className="row def-actions">
              <button type="button" className="btn btn-ghost" onClick={() => answer(false)}>
                À revoir
              </button>
              <button type="button" className="btn" autoFocus onClick={() => answer(true)}>
                Je la savais
              </button>
            </div>
            <Link to={sectionPath(d.section)} className="small">
              Revoir {d.section.num} {d.section.title}
            </Link>
          </>
        ) : (
          <>
            <p className="muted">Écris la définition ou dis-la à voix haute, puis compare.</p>
            <button type="button" className="btn" autoFocus={i > 0} onClick={() => setOpen(true)}>
              Voir la définition
            </button>
          </>
        )}
      </motion.div>
    </>
  )
}

export default function Definitions() {
  const [params, setParams] = useSearchParams()
  const ch = params.get('ch') ?? ''
  const mode = params.get('mode') === 'lire' ? 'lire' : 'reciter'
  const [q, setQ] = useState('')
  const known = useStore((s) => s.book.known)
  const set = (k: string, v: string) =>
    setParams(
      (p) => {
        if (v) p.set(k, v)
        else p.delete(k)
        return p
      },
      { replace: true },
    )
  const inChapter = definitions.filter((d) => !ch || String(d.section.chapter) === ch)
  const found = inChapter.filter((d) => norm(`${d.term} ${d.md}`).includes(norm(q)))
  return (
    <div className="page-narrow">
      <PageHead title="Définitions d’examen">
        <p>
          {definitions.length} définitions, avec la formulation à écrire sur la copie. Tu en sais {definitions.filter((d) => known[d.id]).length}.
        </p>
      </PageHead>
      <div className="def-tools">
        <Seg
          label="Mode"
          value={mode}
          options={[
            { id: 'reciter', label: 'Réciter' },
            { id: 'lire', label: 'Lire' },
          ]}
          onChange={(v) => set('mode', v === 'lire' ? v : '')}
        />
        <select className="input" aria-label="Chapitre" value={ch} onChange={(e) => set('ch', e.target.value)}>
          <option value="">Tous les chapitres</option>
          {chapters.slice(1).map((c) => (
            <option key={c.n} value={c.n}>
              {c.n}. {c.title}
            </option>
          ))}
        </select>
        {mode === 'lire' && <input className="input" type="search" placeholder="Chercher un terme" aria-label="Chercher un terme" value={q} onChange={(e) => setQ(e.target.value)} />}
      </div>
      {mode === 'reciter' ? (
        <Recite key={ch} pool={inChapter} />
      ) : found.length ? (
        <dl className="def-list">
          {found.map((d) => (
            <div key={d.id} style={{ '--ch': chapters[d.section.chapter].color } as React.CSSProperties}>
              <dt>
                <Inline md={d.term} />
                <Link to={sectionPath(d.section)} aria-label={`Section ${d.section.num}`}>
                  {d.section.num}
                </Link>
              </dt>
              <dd>
                <Md md={d.md} />
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p>Aucune définition ne contient « {q} ». Essaie un mot plus court ou tous les chapitres.</p>
      )}
    </div>
  )
}
