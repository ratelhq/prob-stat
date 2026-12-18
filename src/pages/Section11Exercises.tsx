import { Exercise, Note, Step, type ExerciseData } from '../components/Exercise'
import { Formula, M } from '../lib/math'

const statement = (
  <p className="m-0">
    Une urne contient 9 boules indiscernables au toucher : 4 rouges, 3 bleues et 2 noires. On tire simultanément 3
    boules.
  </p>
)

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
        <Step n={1} label="L’ordre compte-t-il ?">
          <p>
            Non. Les trois boules sont tirées en même temps : le tirage <M>{'\\{R_1, R_2, B_1\\}'}</M> et le tirage{' '}
            <M>{'\\{B_1, R_1, R_2\\}'}</M> sont le même tirage, écrit dans un autre ordre.
          </p>
        </Step>
        <Step n={2} label="Peut-on répéter une boule ?">
          <p>
            Non. Une boule tirée est sortie de l’urne : les trois boules d’un tirage sont forcément distinctes.
          </p>
        </Step>
        <Step n={3} label="Quelle notion ?">
          <p>
            On choisit 3 boules parmi 9, sans ordre et sans répétition&nbsp;: c’est une combinaison,{' '}
            <M>{'C_9^3'}</M>.
          </p>
        </Step>
        <Step n={4} label="Le calcul">
          <Formula>{'C_9^3 = \\frac{9!}{3!\\,6!} = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = \\frac{504}{6} = 84'}</Formula>
        </Step>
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
        <Step n={1} label="Ce qu’on cherche">
          <p>
            Un tirage avec exactement deux rouges, c’est deux boules prises parmi les 4 rouges, et une boule prise parmi
            les boules qui ne sont pas rouges.
          </p>
        </Step>
        <Step n={2} label="Les deux rouges">
          <p>
            On choisit 2 boules parmi les 4 rouges, sans ordre&nbsp;:
          </p>
          <Formula>{'C_4^2 = \\frac{4 \\times 3}{2} = 6'}</Formula>
        </Step>
        <Step n={3} label="La troisième boule">
          <p>
            Elle doit être bleue ou noire&nbsp;: il y a <M>{'3 + 2 = 5'}</M> boules non rouges, donc{' '}
            <M>{'C_5^1 = 5'}</M> choix.
          </p>
        </Step>
        <Step n={4} label="Les deux choix se multiplient">
          <p>Le principe de multiplication relie les deux étapes&nbsp;:</p>
          <Formula>{'C_4^2 \\times C_5^1 = 6 \\times 5 = 30'}</Formula>
        </Step>
        <Note>
          <p className="m-0">
            <strong>Le piège.</strong> On n’écrit pas <M>{'C_4^2 \\times C_7^1'}</M>. La troisième boule ne peut pas être
            une des 4 rouges&nbsp;: il ne reste que 5 boules possibles, pas 7.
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
        <Step n={1} label="Découper « au moins deux »">
          <p>
            Un tirage contient au moins deux bleues s’il en contient exactement deux, ou exactement trois. Ces deux cas
            ne peuvent pas se produire dans le même tirage&nbsp;: ils sont incompatibles. On compte chaque cas, puis on
            additionne.
          </p>
        </Step>
        <Step n={2} label="Exactement deux bleues">
          <p>
            Deux boules parmi les 3 bleues, et la troisième parmi les 6 boules qui ne sont pas bleues (4 rouges + 2
            noires)&nbsp;:
          </p>
          <Formula>{'C_3^2 \\times C_6^1 = 3 \\times 6 = 18'}</Formula>
        </Step>
        <Step n={3} label="Exactement trois bleues">
          <p>
            Les trois bleues, et rien d’autre&nbsp;: <M>{'C_3^3 = 1'}</M>.
          </p>
        </Step>
        <Step n={4} label="Le total">
          <p>Les deux cas sont incompatibles, donc on additionne&nbsp;:</p>
          <Formula>{'18 + 1 = 19'}</Formula>
        </Step>
        <Note>
          <p className="m-0">
            <strong>Le piège.</strong> Écrire <M>{'C_3^2 \\times C_7^1 = 21'}</M> compte trois fois chaque tirage de
            trois bleues&nbsp;: une fois par choix des deux bleues mises dans la paire. Le découpage en deux cas séparés
            évite ce double comptage.
          </p>
        </Note>
        <Note>
          <p className="m-0">
            <strong>Contrôle.</strong> Les tirages avec au plus une bleue valent{' '}
            <M>{'C_6^3 + C_3^1 C_6^2 = 20 + 45 = 65'}</M>. Et <M>{'65 + 19 = 84'}</M>&nbsp;: on retrouve bien le nombre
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
