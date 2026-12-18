import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { SECTIONS } from '../lib/sections'

const LABELS = ['Accueil', 'Le cours', 'Exercices', 'Examens']

/** Previous and next at the foot of every page, his cards: two columns, a
    hairline above, the arrow and the label. The first page has only a next
    card, the last only a previous one. */
export function PageNav({ index }: { index: number }) {
  const navigate = useNavigate()
  const prev = index > 0 ? index - 1 : null
  const next = index < SECTIONS.length - 1 ? index + 1 : null

  return (
    <nav className="pn" aria-label="Pages voisines">
      {prev === null ? <span /> : (
        <motion.button
          type="button"
          className="pc pv"
          onClick={() => navigate(SECTIONS[prev].path)}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <small>Précédent</small>
          <span className="row">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
            <b>{LABELS[prev]}</b>
          </span>
        </motion.button>
      )}
      {next === null ? <span /> : (
        <motion.button
          type="button"
          className="pc nx"
          onClick={() => navigate(SECTIONS[next].path)}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          <small>Suivant</small>
          <span className="row">
            <b>{LABELS[next]}</b>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </motion.button>
      )}
    </nav>
  )
}
