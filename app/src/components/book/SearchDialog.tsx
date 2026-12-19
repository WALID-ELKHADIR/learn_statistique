/** Recherche (Ctrl K) dans tout le cours. */
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { search } from '../../book/search'
import { Inline } from './Md'

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const nav = useNavigate()
  const hits = search(q)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) {
      setQ('')
      setI(0)
      d.showModal()
    } else if (!open && d.open) d.close()
  }, [open])
  const go = (n: number) => {
    if (!hits[n]) return
    nav(hits[n].to)
    onClose()
  }
  return (
    <dialog ref={ref} className="search" aria-label="Rechercher dans le cours" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div>
        <input
          type="search"
          role="combobox"
          aria-expanded={hits.length > 0}
          aria-controls="search-hits"
          aria-activedescendant={hits[i] ? `hit-${i}` : undefined}
          aria-label="Rechercher"
          placeholder="Biais, Student, khi-deux, p-value…"
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setI(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') setI(Math.min(hits.length - 1, i + 1))
            else if (e.key === 'ArrowUp') setI(Math.max(0, i - 1))
            else if (e.key === 'Enter') go(i)
            else return
            e.preventDefault()
          }}
        />
        <ul id="search-hits" role="listbox" aria-label="Résultats">
          {hits.map((h, n) => (
            <li key={`${h.kind}|${h.title}|${h.to}|${n}`} id={`hit-${n}`} role="option" aria-selected={n === i} onMouseMove={() => setI(n)} onClick={() => go(n)}>
              <span className="search-kind">{h.kind}</span>
              <span>
                <b>
                  <Inline md={h.title} />
                </b>
                <small>{h.md ? <Inline md={h.md} /> : h.text}</small>
              </span>
            </li>
          ))}
        </ul>
        {q && !hits.length && <p className="muted">Rien pour « {q} ». Essaie un seul mot, par exemple « variance ».</p>}
      </div>
    </dialog>
  )
}
