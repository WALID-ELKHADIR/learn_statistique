/** Lecteur du cours : une section par page, flèches du clavier, taille du texte, progression. */
import { motion, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { chapters, sectionById, sectionPath, sections } from '../../book'
import { BookBlock } from '../../components/book/Blocks'
import { Icon } from '../../components/ui/Icon'
import { useStore } from '../../store/useStore'

const typing = (el: EventTarget | null) => el instanceof HTMLElement && !!el.closest('input, textarea, select, dialog, [contenteditable]')

export default function Reader() {
  const { id = '' } = useParams()
  const section = sectionById(id)
  const nav = useNavigate()
  const { scrollYProgress } = useScroll()
  const done = useStore((s) => s.book.done)
  const size = useStore((s) => s.book.size)
  const update = useStore((s) => s.updateBook)
  const index = section ? sections.indexOf(section) : -1
  const prev = sections[index - 1]
  const next = sections[index + 1]

  // sens du glissement : on avance vers la droite, on revient vers la gauche
  const [trail, setTrail] = useState([index, index])
  if (trail[1] !== index) setTrail([trail[1], index])
  const dir = Math.sign(trail[1] - trail[0])
  useEffect(() => {
    if (section) update(() => ({ last: section.id }))
  }, [index, section, update])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || typing(e.target)) return
      if (e.key === 'ArrowRight' && next) nav(sectionPath(next))
      if (e.key === 'ArrowLeft' && prev) nav(sectionPath(prev))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, nav])

  if (!section) return <Navigate to="/" replace />
  const ch = chapters[section.chapter]
  const last = next?.chapter !== section.chapter
  const isDone = !!done[section.id]

  const finish = () => {
    update((b) => ({ done: { ...b.done, [section.id]: b.done[section.id] ?? Date.now() } }))
    nav(last ? `/cours/${ch.n}` : sectionPath(next))
  }

  return (
    <div className="reader" data-size={size} style={{ '--ch': ch.color } as React.CSSProperties}>
      <motion.div className="reader-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <div className="reader-bar">
        <Link to={`/cours/${ch.n}`} className="reader-chapter">
          <Icon name="arrowLeft" width={17} height={17} />
          {ch.n === 0 ? ch.title : `Chapitre ${ch.n}, ${ch.title}`}
        </Link>
        <div className="reader-size" role="group" aria-label="Taille du texte">
          <button type="button" disabled={size === 0} aria-label="Réduire le texte" onClick={() => update((b) => ({ size: Math.max(0, b.size - 1) as 0 | 1 | 2 }))}>
            A−
          </button>
          <button type="button" disabled={size === 2} aria-label="Agrandir le texte" onClick={() => update((b) => ({ size: Math.min(2, b.size + 1) as 0 | 1 | 2 }))}>
            A+
          </button>
        </div>
      </div>
      <nav className="reader-strip" aria-label="Sections du chapitre">
        {ch.sections.map((s) => (
          <Link key={s.id} to={sectionPath(s)} data-done={!!done[s.id] || undefined} aria-current={s === section ? 'page' : undefined} aria-label={`${s.num} ${s.title}`}>
            {s.num}
          </Link>
        ))}
      </nav>

      <motion.article key={section.id} initial={dir ? { opacity: 0, x: 28 * dir } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}>
        <h1>
          <span className="reader-num">{section.num}</span>
          {section.title}
        </h1>
        {section.blocks.map((b, i) => (
          <BookBlock key={i} b={b} />
        ))}
      </motion.article>

      <footer className="reader-foot">
        {prev ? (
          <Link to={sectionPath(prev)} className="btn btn-ghost">
            <Icon name="arrowLeft" width={18} height={18} />
            {prev.num}
            <span className="sr-only"> {prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        <button type="button" className="btn reader-next" onClick={finish}>
          <span>
            <small>{isDone ? 'Section déjà lue' : 'J’ai compris'}</small>
            {last ? 'Terminer le chapitre' : `${next.num} ${next.title}`}
          </span>
          <Icon name="arrowRight" width={20} height={20} />
        </button>
      </footer>
      <p className="reader-keys small muted">Les flèches ← et → du clavier tournent les pages.</p>
    </div>
  )
}
