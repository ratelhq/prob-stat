import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Lightbulb } from 'lucide-react'
import { useId, useState } from 'react'

export type ExerciseData = {
  n: number
  level: 'Facile' | 'Moyen' | 'Difficile'
  title: string
  statement: React.ReactNode
  hint?: React.ReactNode
  /** The written answer, as a series of Step blocks. */
  answer: React.ReactNode
  /** The line the exercise ends on. */
  result: React.ReactNode
}

/**
 * One numbered step of an answer: the numeral is its own mark in the margin,
 * the label names what the step settles, the text is the reasoning.
 */
export function Step({ n, label, children }: { n: number; label: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 grid grid-cols-[1.35rem_1fr] gap-x-4 first:mt-0 md:grid-cols-[2rem_1fr] md:gap-x-5">
      <span className="step-num">{n}</span>
      <div className="min-w-0">
        <p className="step-label m-0">{label}</p>
        <div className="course mt-1.5 text-[1rem] [&>p]:my-2 [&>p:first-child]:mt-0">{children}</div>
      </div>
    </div>
  )
}

/** A remark beside the reasoning: the trap, a control, a reminder. */
export function Note({ children }: { children: React.ReactNode }) {
  return <div className="course mt-6 border-l border-line pl-4 text-[0.95rem] text-soft">{children}</div>
}

export function Exercise({ data }: { data: ExerciseData }) {
  const [open, setOpen] = useState(false)
  const [hint, setHint] = useState(false)
  const id = useId()

  return (
    <article className="border-t border-line py-9 first:border-t-0 first:pt-0">
      <header className="flex items-baseline gap-4 md:gap-5">
        <span className="font-serif text-[2rem] leading-[0.85] tabular-nums text-accent md:text-[2.5rem]">
          {String(data.n).padStart(2, '0')}
        </span>
        <div className="min-w-0">
          <span className="eyebrow">{data.level}</span>
          <h3 className="mt-1 font-serif text-[1.18rem] leading-snug md:text-[1.3rem]">{data.title}</h3>
        </div>
      </header>

      <div className="course mt-5 text-[1.02rem] md:pl-16">{data.statement}</div>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 md:pl-16">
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
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-[0.82rem] text-ink transition-colors hover:border-accent hover:text-accent"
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
            <div className="course mt-4 border-l border-line pl-4 text-[0.98rem] text-soft md:ml-16">{data.hint}</div>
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
            <div className="mt-7 border-t border-line pt-6 md:pl-16">
              {data.answer}

              <div className="mt-8 flex items-baseline gap-3 border-t border-line pt-4">
                <span className="eyebrow shrink-0 text-accent">Réponse</span>
                <span className="font-serif text-[1.02rem] leading-snug md:text-[1.1rem]">{data.result}</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  )
}
