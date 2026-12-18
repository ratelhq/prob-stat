import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { chapters, totalSections, writtenSections, exerciseSets, exams } from '../data/course'
import { Mark } from '../components/Marks'

const fade = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
}

export function Home() {
  return (
    <div className="mx-auto w-full max-w-page px-6 md:px-8">
      <section className="grid gap-12 border-b border-line pb-14 pt-1 md:pb-20 md:pt-4 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
        <div>
          <motion.div {...fade} transition={{ duration: 0.4 }} className="flex items-start gap-3">
            <span className="top-mark">
              <Mark size={22} />
            </span>
            <span>
              <span className="top-name block">Probabilités et Statistique inférentielle</span>
              <span className="mt-1 block font-sans text-[0.72rem] leading-tight text-faint">
                Master BD2C — FS Aïn Chock
              </span>
            </span>
          </motion.div>

          <motion.p {...fade} transition={{ duration: 0.4, delay: 0.02 }} className="eyebrow m-0 mt-6">
            Cours et exercices · du début à l’examen
          </motion.p>

          <motion.h1
            {...fade}
            transition={{ duration: 0.45, delay: 0.04 }}
            className="mt-5 font-serif text-[1.42rem] leading-none tracking-[-0.02em] md:text-[2.6rem]"
          >
            Comprendre les probabilités et la statistique, une notion après l’autre.
          </motion.h1>

          <motion.div {...fade} transition={{ duration: 0.45, delay: 0.08 }} className="mt-6 max-w-prose">
            <p className="course text-soft">
              Chaque notion part de zéro : l’idée en mots simples, avant toute formule. La formule vient ensuite, avec
              chaque symbole expliqué. Puis un exemple rédigé, et des exercices du plus simple au plus difficile, avec
              la réponse écrite pas à pas. À la fin du parcours, les sujets d’examen et leurs corrigés.
            </p>
          </motion.div>
        </div>

        <motion.div
          {...fade}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="self-end border-t border-line pt-4 lg:mb-1"
        >
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-serif text-[1.6rem] leading-none">
              {writtenSections}
              <span className="text-[0.95rem] text-faint"> / {totalSections}</span>
            </span>
            <span className="eyebrow text-right">sections rédigées</span>
          </div>
          <div className="mt-3 h-px w-full bg-line">
            <div
              className="h-px bg-line"
              style={{ width: `${Math.max(2, (writtenSections / totalSections) * 100)}%` }}
            />
          </div>
          <p className="mt-3 text-[0.78rem] leading-relaxed text-faint">Le site s’écrit section par section.</p>
        </motion.div>
      </section>

      <section className="py-14 md:py-20">
        <div className="flex items-baseline justify-between">
          <h2 className="m-0 font-serif text-[1.35rem] md:text-[1.5rem]">Les quatre chapitres</h2>
          <span className="eyebrow hidden md:block">Dans l’ordre du cours</span>
        </div>

        <div className="mt-6 border-t border-line">
          {chapters.map((c, i) => {
            const done = c.sections.filter((s) => s.status === 'written').length
            return (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.05 * i }}
              >
                <Link
                  to={`/chapitre/${c.slug}`}
                  className="group grid grid-cols-[2rem_1fr] items-baseline gap-x-4 gap-y-1 border-b border-line py-6 no-underline md:grid-cols-[3rem_1fr_9rem] md:py-7"
                >
                  <span className="font-serif text-[0.95rem] text-soft">{c.n}</span>
                  <span className="font-serif text-[1.22rem] leading-snug transition-colors group-hover:underline md:text-[1.45rem]">
                    {c.title}
                  </span>
                  <span className="col-start-2 mt-1 text-[0.78rem] text-faint md:col-start-3 md:mt-0 md:text-right">
                    {done > 0 ? `${done} / ${c.sections.length} rédigée` : `${c.sections.length} sections`}
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section className="grid gap-10 border-t border-line py-14 md:grid-cols-2 md:gap-16 md:py-20">
        <div>
          <h2 className="m-0 font-serif text-[1.35rem] md:text-[1.5rem]">Exercices</h2>
          <p className="course mt-3 text-[1rem] text-soft">
            {exerciseSets.length} séries : les exercices de fin de chapitre du cours, les séries de TD, et les exercices
            de révision. Chaque réponse est rédigée étape par étape.
          </p>
          <Link
            to="/exercices"
            className="mt-5 inline-flex items-center gap-2 border-b border-line pb-1 text-[0.85rem] no-underline transition-colors hover:border-ink hover:text-ink"
          >
            Voir les séries
            <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div>
          <h2 className="m-0 font-serif text-[1.35rem] md:text-[1.5rem]">Examens</h2>
          <p className="course mt-3 text-[1rem] text-soft">
            {exams.length} sujets d’examen, avec le barème et le corrigé détaillé : sessions normales et de rattrapage.
          </p>
          <Link
            to="/examens"
            className="mt-5 inline-flex items-center gap-2 border-b border-line pb-1 text-[0.85rem] no-underline transition-colors hover:border-ink hover:text-ink"
          >
            Voir les sujets
            <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
