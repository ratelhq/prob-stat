import { Link } from 'react-router-dom'
import { exerciseSets } from '../data/course'

export function Exercices() {
  return (
    <div className="mx-auto w-full max-w-page px-5 md:px-8">
      <header className="max-w-prose border-b border-line pb-10 pt-12 md:pt-16">
        <p className="eyebrow m-0">Exercices</p>
        <h1 className="mt-3 font-serif text-[1.72rem] leading-[1.16] tracking-tight md:text-[2.5rem]">
          Les séries d’exercices
        </h1>
        <p className="course mt-5 text-soft">
          Les exercices viennent des séries de TD et des exercices de fin de chapitre du cours. Chaque réponse est
          écrite comme sur une copie : ce qu’on choisit, pourquoi, le calcul, puis le résultat.
        </p>
      </header>

      <section className="py-10">
        <ol className="m-0 list-none border-t border-line p-0">
          {exerciseSets.map((s) => (
            <li key={s.title} className="m-0 p-0">
              <div className="grid grid-cols-1 items-baseline gap-x-6 gap-y-1 border-b border-line py-5 md:grid-cols-[1fr_auto]">
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    {s.state === 'live' && s.href ? (
                      <Link to={s.href} className="font-serif text-[1.1rem] leading-snug no-underline hover:text-accent">
                        {s.title}
                      </Link>
                    ) : (
                      <span className="font-serif text-[1.1rem] leading-snug text-faint">{s.title}</span>
                    )}
                    {s.state === 'live' ? (
                      <span className="eyebrow text-accent">en ligne</span>
                    ) : (
                      <span className="eyebrow">en préparation</span>
                    )}
                  </div>
                  <p className={`m-0 mt-1.5 max-w-prose text-[0.88rem] leading-relaxed ${s.state === 'live' ? 'text-soft' : 'text-faint'}`}>
                    {s.detail}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-6 max-w-prose text-[0.82rem] leading-relaxed text-faint">
          Pour l’instant, seuls les exercices de la section 1.1 sont corrigés sur le site. Les autres séries sont
          listées ici pour que l’ensemble soit visible, et seront publiées une par une, avec leurs corrigés.
        </p>
      </section>
    </div>
  )
}
