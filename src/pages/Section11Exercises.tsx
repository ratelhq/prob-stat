import { ExerciseList, Note, type ExerciseData } from '../components/Exercise'
import { Formula } from '../lib/math'

const statement = (
  <p className="m-0">
    Une urne contient 9 boules indiscernables au toucher : 4 rouges, 3 bleues et 2 noires. On tire simultanément 3
    boules.
  </p>
)

/* The answers follow the teacher's own correction, and the rule the site keeps
   everywhere: prose is prose, every formula stands alone in its own block, and
   the answer ends on its own line before the sentence that names it. Not one
   symbol inside a sentence. */

export const exercises: ExerciseData[] = [
  {
    n: 1,

    chapter: 1,


    section: '1.1',
    level: 'Facile',
    title: 'Combien de tirages différents peut‑on obtenir ?',
    find: String.raw`\text{nombre de tirages} = \;?`,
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
          Un tirage, c’est une poignée de trois boules prises dans l’urne. Les trois boules sont saisies en même temps,
          donc l’ordre dans lequel elles sortent ne compte pas : les mêmes trois boules, quelle que soit la façon de
          les nommer, forment un seul et même tirage. Une boule tirée n’est pas remise dans l’urne, donc un tirage ne
          contient jamais deux fois la même boule.
        </p>
        <p>
          Compter les tirages possibles revient donc à compter les façons de choisir trois boules parmi les neuf, sans
          ordre et sans répétition : le nombre de combinaisons de trois boules parmi neuf.
        </p>
        <Formula kind="def">{String.raw`C_9^3`}</Formula>
        <p>Il s’agit de calculer ce nombre. Or,</p>
        <Formula>
          {String.raw`\begin{aligned} C_9^3 &= \frac{9!}{3!\,6!} \\[6pt] &= \frac{9 \times 8 \times 7}{3 \times 2 \times 1} \\[6pt] &= \frac{504}{6} \\[6pt] &= 84. \end{aligned}`}
        </Formula>
      </>
    ),
    result: { value: String.raw`84`, sentence: "Il y a donc 84 tirages différents possibles." },
  },
  {
    n: 2,

    chapter: 1,


    section: '1.1',
    level: 'Moyen',
    title: 'Combien de tirages avec exactement deux rouges ?',
    find: String.raw`\text{nombre de tirages à deux rouges} = \;?`,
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
          Un tirage qui contient exactement deux boules rouges est fait de deux parties : deux boules rouges prises
          parmi les quatre de l’urne, et une troisième boule prise parmi celles qui ne sont pas rouges, c’est-à-dire
          parmi les cinq autres.
        </p>
        <p>
          Ces deux choix se font l’un indépendamment de l’autre. Pour chaque paire de rouges, la troisième boule peut
          être n’importe laquelle des cinq non rouges : le nombre de tirages est donc le produit des deux nombres de
          choix.
        </p>
        <Formula kind="def">{String.raw`C_4^2 \times C_5^1`}</Formula>
        <p>Il s’agit de calculer ce produit. Or,</p>
        <Formula>
          {String.raw`\begin{aligned} C_4^2 \times C_5^1 &= \frac{4 \times 3}{2 \times 1} \times 5 \\[6pt] &= 6 \times 5 \\[6pt] &= 30. \end{aligned}`}
        </Formula>
        <Note>
          <p className="m-0">
            <strong>Attention.</strong> La troisième boule ne se choisit pas parmi les sept boules qui restent après
            les deux rouges, mais parmi les cinq qui ne sont pas rouges. Compter à partir des sept ferait entrer dans
            le total des tirages à trois boules rouges, qui ne conviennent pas ici.
          </p>
        </Note>
      </>
    ),
    result: { value: String.raw`30`, sentence: "Trente tirages contiennent donc exactement deux boules rouges." },
  },
  {
    n: 3,

    chapter: 1,


    section: '1.1',
    level: 'Difficile',
    title: 'Combien de tirages avec au moins deux bleues ?',
    find: String.raw`\text{nombre de tirages à deux bleues ou plus} = \;?`,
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
          Un tirage contient au moins deux boules bleues s’il en contient exactement deux, ou exactement trois. Ces
          deux situations ne peuvent pas se produire dans le même tirage : elles sont incompatibles. Leur nombre de
          tirages s’ajoute donc.
        </p>
        <p>
          Dans le premier cas, on prend deux bleues parmi les trois de l’urne et la troisième boule parmi les six qui
          ne sont pas bleues, c’est-à-dire les quatre rouges et les deux noires. Dans le second cas, on prend les trois
          bleues, et rien d’autre.
        </p>
        <Formula kind="def">{String.raw`C_3^2 \times C_6^1 + C_3^3`}</Formula>
        <p>Il s’agit de calculer cette somme. Or,</p>
        <Formula>
          {String.raw`\begin{aligned} C_3^2 \times C_6^1 + C_3^3 &= 3 \times 6 + 1 \\[6pt] &= 18 + 1 \\[6pt] &= 19. \end{aligned}`}
        </Formula>
        <Note>
          <p className="m-0">
            <strong>Contrôle.</strong> Les tirages qui contiennent au plus une bleue se comptent de la même façon : on
            prend zéro bleue ou une seule, et on complète avec les six boules non bleues.
          </p>
          <Formula>
            {String.raw`\begin{aligned} C_6^3 + C_3^1 \times C_6^2 &= 20 + 3 \times 15 \\[6pt] &= 20 + 45 \\[6pt] &= 65 \end{aligned}`}
          </Formula>
          <p className="m-0">Et les deux ensembles réunis doivent redonner tous les tirages :</p>
          <Formula>{String.raw`65 + 19 = 84.`}</Formula>
          <p className="m-0">On retrouve bien le total de l’exercice 1.</p>
        </Note>
      </>
    ),
    result: { value: String.raw`19`, sentence: "Dix-neuf tirages contiennent au moins deux boules bleues." },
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
      <ExerciseList items={exercises} />
    </div>
  )
}
