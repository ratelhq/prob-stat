import { AnimatePresence, motion } from 'framer-motion'
import { useId, useState } from 'react'

export type ExerciseData = {
  n: number
  level: 'Facile' | 'Moyen' | 'Difficile'
  title: string
  statement: React.ReactNode
  hint?: React.ReactNode
  answer: React.ReactNode
}

/**
 * One exercise: the statement, a hint on demand, and the full answer behind a
 * toggle. The answer is written out step by step, the way it would be on the
 * exam paper.
 */
export function Exercise({ data }: { data: ExerciseData }) {
  const [open, setOpen] = useState(false)
  const [hint, setHint] = useState(false)
  const id = useId()

  return (
    <article className="border-t border-line py-8 first:border-t-0 first:pt-0">
      <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-serif text-[0.95rem] text-accent">Exercice {data.n}</span>
        <span className="eyebrow">{data.level}</span>
      </header>

      <h3 className="mt-1 font-serif text-[1.2rem] leading-snug">{data.title}</h3>
      <div className="course mt-3 text-[1rem]">{data.statement}</div>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        {data.hint ? (
          <button
            type="button"
            onClick={() => setHint((v) => !v)}
            className="text-[0.82rem] text-soft underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            aria-expanded={hint}
          >
            {hint ? 'Masquer l’indice' : 'Un indice'}
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-[0.82rem] text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <span>{open ? 'Masquer la réponse' : 'Voir la réponse'}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} aria-hidden="true">
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
              <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </motion.span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {data.hint && hint ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="course mt-3 border-l border-line pl-4 text-[0.98rem] text-soft">{data.hint}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="course mt-5 border-l border-accent/40 pl-4 text-[1rem] md:pl-6">{data.answer}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  )
}
