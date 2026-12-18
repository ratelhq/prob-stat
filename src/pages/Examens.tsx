import { exams } from '../data/course'

export function Examens() {
  return (
    <div className="mx-auto w-full max-w-page px-5 md:px-8">
      <header className="max-w-prose border-b border-line pb-10 pt-12 md:pt-16">
        <p className="eyebrow m-0">Examens</p>
        <h1 className="mt-3 font-serif text-[1.72rem] leading-[1.16] tracking-tight md:text-[2.5rem]">
          Les sujets d’examen
        </h1>
        <p className="course mt-5 text-soft">
          Cinq sujets complets, avec le barème détaillé de chaque question et le corrigé. Ils suivent tous la même
          ossature : une ou deux questions de probabilité ou de statistique descriptive en ouverture, puis un exercice
          long de statistique bivariée ou d’estimation, puis des tests.
        </p>
      </header>

      <section className="py-10">
        <ol className="m-0 list-none border-t border-line p-0">
          {exams.map((e, i) => (
            <li key={e.title} className="m-0 p-0">
              <div className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 border-b border-line py-5">
                <span className="font-serif text-[0.95rem] text-faint">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <span className="font-serif text-[1.1rem] leading-snug text-faint">{e.title}</span>
                    <span className="eyebrow">en préparation</span>
                  </div>
                  <p className="m-0 mt-1.5 max-w-prose text-[0.88rem] leading-relaxed text-faint">{e.detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-6 max-w-prose text-[0.82rem] leading-relaxed text-faint">
          Les cinq sujets sont dans le support de cours. Ils seront mis en ligne ici un par un, énoncé puis corrigé,
          quand le cours qui les couvre sera rédigé.
        </p>
      </section>
    </div>
  )
}
