import { Exercise, Note, type ExerciseData } from '../components/Exercise'
import { Formula, M } from '../lib/math'

const statement = (
  <p className="m-0">
    Une urne contient 9 boules indiscernables au toucher : 4 rouges, 3 bleues et 2 noires. On tire simultanément 3
    boules.
  </p>
)

/* The answers follow the teacher's own correction: the objects are named first,
   the reasoning is written in prose with the numbers inside the sentence, the
   calculation is a chain of equalities aligned on the equals sign, and it ends
   on the numeric result. */

export const exercises: ExerciseData[] = [
  {
    n: 1,
    level: 'Facile',
    title: 'Combien de tirages différents peut-on obtenir ?',
    statement,
    hint: (
      <p className="m-0">
        Deux tirages qui contiennent les mêmes boules sont-ils un seul tirage ou deux ? Et peut-on tirer deux fois la
        même boule ?
      </p>
    ),
    answer: (
      <>
        <p>
          Soit <M>{'\\Omega'}</M> l’ensemble des tirages de trois boules parmi les neuf de l’urne, et{' '}
          <M>{'\\mathrm{card}(\\Omega)'}</M> son nombre d’éléments. Les trois boules sont tirées simultanément, donc
          l’ordre du tirage n’intervient pas : <M>{'\\{R_1, R_2, B_1\\}'}</M> et <M>{'\\{B_1, R_1, R_2\\}'}</M> sont le
          même tirage. Une boule tirée n’est pas remise, donc les trois boules d’un tirage sont distinctes.
        </p>
        <p>
          Un tirage est donc une combinaison de 3 boules parmi 9, et le nombre de tirages possibles est{' '}
          <M>{'\\mathrm{card}(\\Omega) = C_9^3'}</M>.
        </p>
        <p>Il s’agit de calculer <M>{'C_9^3'}</M>. Or,</p>
        <Formula>
          {'\\begin{aligned} C_9^3 &= \\frac{9!}{3!\\,6!} \\\\[2pt] &= \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} \\\\[2pt] &= \\frac{504}{6} \\\\[2pt] &= 84. \\end{aligned}'}
        </Formula>
      </>
    ),
    result: '84 tirages différents.',
  },
  {
    n: 2,
    level: 'Moyen',
    title: 'Combien de tirages contiennent exactement deux boules rouges ?',
    statement,
    hint: (
      <p className="m-0">
        Un tirage de ce type contient deux rouges et une boule qui n’est pas rouge. Combien y a-t-il de boules non
        rouges dans l’urne ?
      </p>
    ),
    answer: (
      <>
        <p>
          Soit <M>{'A'}</M> l’événement « le tirage contient exactement deux boules rouges ». Un tirage de{' '}
          <M>{'A'}</M> est formé de deux boules rouges choisies parmi les quatre de l’urne, et d’une troisième boule
          choisie parmi les cinq boules qui ne sont pas rouges.
        </p>
        <p>
          Ces deux choix sont indépendants l’un de l’autre, donc le nombre de tirages de <M>{'A'}</M> est le produit
          des deux nombres de choix : <M>{'\\mathrm{card}(A) = C_4^2 \\times C_5^1'}</M>.
        </p>
        <p>Il s’agit de calculer <M>{'\\mathrm{card}(A)'}</M>. Or,</p>
        <Formula>
          {'\\begin{aligned} \\mathrm{card}(A) &= C_4^2 \\times C_5^1 \\\\[2pt] &= 6 \\times 5 \\\\[2pt] &= 30. \\end{aligned}'}
        </Formula>
        <Note>
          <p className="m-0">
            <strong>Attention.</strong> La troisième boule ne se choisit pas parmi les sept boules restantes, mais
            parmi les cinq qui ne sont pas rouges : écrire <M>{'C_4^2 \\times C_7^1'}</M> compterait des tirages à trois
            boules rouges, qui ne conviennent pas.
          </p>
        </Note>
      </>
    ),
    result: '30 tirages.',
  },
  {
    n: 3,
    level: 'Difficile',
    title: 'Combien de tirages contiennent au moins deux boules bleues ?',
    statement,
    hint: (
      <p className="m-0">
        «&nbsp;Au moins deux&nbsp;» veut dire deux, ou trois. Est-ce que ces deux situations peuvent arriver en même
        temps dans le même tirage ?
      </p>
    ),
    answer: (
      <>
        <p>
          Soit <M>{'B'}</M> l’événement « le tirage contient au moins deux boules bleues ». Un tirage contient au moins
          deux bleues s’il en contient exactement deux, ou exactement trois. Ces deux cas ne peuvent pas se produire
          dans le même tirage : ils sont incompatibles.
        </p>
        <p>
          Le nombre de tirages de <M>{'B'}</M> est donc la somme des nombres de tirages de chacun des deux cas, soit{' '}
          <M>{'\\mathrm{card}(B) = C_3^2 \\times C_6^1 + C_3^3'}</M>, où les six boules qui ne sont pas bleues sont les
          quatre rouges et les deux noires.
        </p>
        <p>Il s’agit de calculer <M>{'\\mathrm{card}(B)'}</M>. Or,</p>
        <Formula>
          {'\\begin{aligned} \\mathrm{card}(B) &= C_3^2 \\times C_6^1 + C_3^3 \\\\[2pt] &= 3 \\times 6 + 1 \\\\[2pt] &= 18 + 1 \\\\[2pt] &= 19. \\end{aligned}'}
        </Formula>
        <Note>
          <p className="m-0">
            <strong>Contrôle.</strong> Les tirages avec au plus une bleue valent{' '}
            <M>{'C_6^3 + C_3^1 \\times C_6^2 = 20 + 45 = 65'}</M>, et <M>{'65 + 19 = 84'}</M> : on retrouve le nombre
            total de tirages de l’exercice 1.
          </p>
        </Note>
      </>
    ),
    result: '19 tirages.',
  },
]

export function Exercises() {
  return (
    <div>
      <div className="course mb-7 text-[1rem]">
        <p className="mt-0">
          Ces trois exercices sont les questions 1, 3 et 4 de l’exercice qui clôt la section 1.1 du cours. Même urne
          pour les trois&nbsp;: 9 boules, 4 rouges, 3 bleues, 2 noires, trois boules tirées simultanément. Ils vont du
          plus simple au plus difficile&nbsp;: compter tous les tirages, puis imposer une condition sur les couleurs,
          puis compter «&nbsp;au moins&nbsp;».
        </p>
      </div>
      {exercises.map((e) => (
        <Exercise key={e.n} data={e} />
      ))}
    </div>
  )
}
