import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Lightbulb } from 'lucide-react'
import { useId, useState } from 'react'

export type ExerciseData = {
  n: number
  level: 'Facile' | 'Moyen' | 'Difficile'
  title: string
  statement: React.ReactNode
  hint?: React.ReactNode
  /** The written answer: prose, then blocks of mathematics, then the result. */
  answer: React.ReactNode
}

/** A remark beside the reasoning: the trap, a control, a reminder. */
export function Note({ children }: { children: React.ReactNode }) {
  return <div className="course mt-6 border-l border-line pl-4 text-[0.95rem] text-soft">{children}</div>
}

/**
 * The question is set on one line at phone width. Its size is derived from its
 * length so a long question shrinks instead of wrapping, with a floor that
 * keeps it readable and a ceiling that keeps it a headline on a wide screen.
 */
function titleSize(title: string) {
  const n = title.length
  return Math.max(13.5, Math.min(17, Math.round((760 / n) * 10) / 10))
}

export function Exercise({ data }: { data: ExerciseData }) {
  const [open, setOpen] = useState(false)
  const [hint, setHint] = useState(false)
  const id = useId()

  return (
    <article className="ex">
      {/* One unit: the number and the level ride a single rule above the
          question, the actions sit under the statement. The question is the
          only thing the eye has to find. */}
      <div className="flex items-center gap-3">
        <span className="ex-num">{String(data.n).padStart(2, '0')}</span>
        <span className="ex-level">{data.level}</span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>

      <h3
        className="ex-title -mx-2 mt-4 font-serif text-ink"
        style={{ '--ex-fs': `${titleSize(data.title)}px` } as React.CSSProperties}
      >
        {data.title}
      </h3>

      <div className="course ex-statement mt-3">{data.statement}</div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 md:justify-end">
        {data.hint ? (
          <button
            type="button"
            onClick={() => setHint((v) => !v)}
            className="inline-flex items-center gap-1.5 text-[0.82rem] text-soft underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            aria-expanded={hint}
          >
            <Lightbulb size={13} strokeWidth={1.6} aria-hidden="true" />
            {hint ? 'Masquer l’indice' : 'Un indice'}
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="inline-flex items-center gap-2 text-[0.82rem] text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          <span>{open ? 'Masquer la réponse' : 'Voir la réponse'}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} aria-hidden="true">
            <ChevronDown size={14} strokeWidth={1.6} />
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
            <div className="course mt-4 border-l border-line pl-4 text-[0.98rem] text-soft">{data.hint}</div>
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
            <div className="mt-7 border-t border-line pt-6">{data.answer}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  )
}
