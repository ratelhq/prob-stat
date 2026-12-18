import { exams } from '../data/course'
import { ScreenHeader } from '../components/ScreenHeader'

/** Examens: the five sujets as numbered rows, in his language. */
export function Examens() {
  return (
    <main className="accueil a-page">
      <ScreenHeader>Examens</ScreenHeader>

      <h1 className="a-title-page">Les sujets d’examen</h1>
      <p className="a-sub">
        Cinq sujets complets, avec le barème détaillé de chaque question et le corrigé. Une ou deux questions en
        ouverture, puis un exercice long, puis des tests.
      </p>

      <ol className="a-list">
        {exams.map((exam, i) => (
          <li key={exam.title}>
            <div className="a-row a-examrow todo">
              <span className="a-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h2 className="a-title">{exam.title}</h2>
                <div className="a-foot">
                  <span>{exam.detail}</span>
                  <span className="a-status">en préparation</span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </main>
  )
}
