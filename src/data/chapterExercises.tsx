import { Note } from '../components/Exercise'
import type { ExerciseData } from '../components/Exercise'
import { Formula } from '../lib/math'

/* The nine exercises of the chapter, transcribed from Cours ProbStat.pdf
   p. 21 à 23. The statements are the course's, with its own numbers; the hints
   and the answers are written here, in the method the corrected sheets use. */

const P = ({ children }: { children: React.ReactNode }) => <p>{children}</p>

export const chapterExercises: ExerciseData[] = [
  {
    n: 4,

    chapter: 1,


    section: '1.6',
    level: 'Facile',
    title: 'Six personnes sur un banc',
    statement: (
      <p className="m-0">
        Quatre garçons et deux filles s’assoient sur un banc. Combien y a-t-il de dispositions possibles ? Et combien
        si les filles veulent rester l’une à côté de l’autre ?
      </p>
    ),
    find: String.raw`\text{nombre de dispositions} = \;?`,
    hint: (
      <p className="m-0">
        Une disposition, c’est un ordre : six places, six personnes, chacune une fois. Pour la seconde question, deux
        personnes qui restent ensemble comptent comme un seul bloc.
      </p>
    ),
    answer: (
      <>
        <P>
          Asseoir six personnes sur six places, c’est ranger les six personnes dans un ordre : un arrangement sans
          répétition de tous les éléments, c’est-à-dire une permutation. Le nombre de dispositions est donc la factorielle
          de six.
        </P>
        <Formula>{String.raw`6! = 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 720.`}</Formula>
        <P>
          Si les deux filles restent côte à côte, on les attache : le bloc des deux filles et les quatre garçons font
          cinq objets à ranger, et le bloc lui-même peut se retourner de deux façons.
        </P>
        <Formula>{String.raw`5! \times 2! = 120 \times 2 = 240.`}</Formula>
      </>
    ),
    result: {
      value: String.raw`720 \quad \text{puis} \quad 240`,
      sentence: 'Il y a 720 dispositions possibles, et 240 si les deux filles restent l’une à côté de l’autre.',
    },
  },
  {
    n: 5,

    chapter: 1,


    section: '1.6',
    level: 'Moyen',
    title: 'Trois prélèvements dans le bassin',
    statement: (
      <p className="m-0">
        Un bassin contient trois truites (saumonée, commune, arc-en-ciel) et une carpe. On effectue au hasard trois
        prélèvements successifs sans remise. Calculer la probabilité que le premier prélèvement soit une carpe, puis
        celle que la truite arc-en-ciel soit prélevée juste après la carpe.
      </p>
    ),
    find: String.raw`P(K) = \;? \qquad P(M) = \;?`,
    hint: (
      <p className="m-0">
        Trois prélèvements successifs sans remise, c’est un arrangement de trois poissons parmi quatre. La carpe est un
        poisson parmi les quatre : elle a la même chance que les autres d’être tirée en premier.
      </p>
    ),
    answer: (
      <>
        <P>
          L’univers est l’ensemble des suites de trois poissons distincts pris parmi quatre, l’ordre comptant et sans
          remise.
        </P>
        <Formula>{String.raw`\operatorname{card}(\Omega) = A_4^3 = 4 \times 3 \times 2 = 24.`}</Formula>
        <P>
          Pour l’événement <em>K</em>, la carpe occupe la première place et les trois truites se répartissent dans les
          deux places restantes, dans n’importe quel ordre.
        </P>
        <Formula>{String.raw`\operatorname{card}(K) = 1 \times 3 \times 2 = 6, \qquad P(K) = \frac{6}{24} = \frac{1}{4}.`}</Formula>
        <P>
          Pour l’événement <em>M</em>, la carpe et la truite arc-en-ciel occupent deux places consécutives : la première
          et la deuxième, ou la deuxième et la troisième. Les deux autres truites se placent ensuite librement.
        </P>
        <Formula>{String.raw`\operatorname{card}(M) = 2 \times 2 \times 1 = 4, \qquad P(M) = \frac{4}{24} = \frac{1}{6}.`}</Formula>
      </>
    ),
    result: {
      value: String.raw`P(K) = \frac{1}{4}, \qquad P(M) = \frac{1}{6}`,
      sentence: 'La carpe sort en premier une fois sur quatre, et l’arc-en-ciel suit la carpe une fois sur six.',
    },
  },
  {
    n: 6,

    chapter: 1,


    section: '1.6',
    level: 'Difficile',
    title: 'Quatre jetons dans un sac',
    statement: (
      <p className="m-0">
        Un sac contient dix jetons indiscernables au toucher : trois jetons rouges marqués 7, quatre jetons blancs
        marqués 0, deux jetons blancs marqués 2 et un jeton rouge marqué 5. On tire simultanément quatre jetons.
        Calculer la probabilité que les quatre numéros soient identiques, puis que les jetons permettent d’écrire 2000.
      </p>
    ),
    find: String.raw`P(A) = \;? \qquad P(B) = \;?`,
    hint: (
      <p className="m-0">
        Le tirage est simultané : l’ordre ne compte pas, et l’univers est l’ensemble des paquets de quatre jetons. Quel
        numéro est écrit sur assez de jetons pour en avoir quatre ?
      </p>
    ),
    answer: (
      <>
        <P>
          On tire quatre jetons parmi dix, sans ordre et sans remise : l’univers est l’ensemble des combinaisons de
          quatre jetons parmi dix.
        </P>
        <Formula>{String.raw`\operatorname{card}(\Omega) = C_{10}^4 = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = 210.`}</Formula>
        <P>
          Pour que les quatre numéros soient identiques, il faut quatre jetons portant le même numéro. Seul le 0 est
          écrit sur quatre jetons : il n’y a donc qu’un seul tirage favorable.
        </P>
        <Formula>{String.raw`P(A) = \frac{1}{210}.`}</Formula>
        <P>
          Pour écrire 2000 avec les quatre jetons, il faut le jeton marqué 2 et trois jetons marqués 0. Le 2 est unique,
          les trois 0 se choisissent parmi les quatre.
        </P>
        <Formula>
          {String.raw`\operatorname{card}(B) = C_1^1 \times C_4^3 = 4, \qquad P(B) = \frac{4}{210} = \frac{2}{105}.`}
        </Formula>
      </>
    ),
    result: {
      value: String.raw`P(A) = \frac{1}{210}, \qquad P(B) = \frac{2}{105}`,
      sentence: 'Quatre numéros identiques est presque impossible, et former 2000 reste rare : deux tirages sur cent cinq.',
    },
  },
  {
    n: 7,

    chapter: 1,


    section: '1.6',
    level: 'Moyen',
    title: 'Trois pièces, deux événements',
    statement: (
      <p className="m-0">
        On jette trois pièces équilibrées. Soit <em>A</em> l’événement « on a obtenu au plus une fois pile » et{' '}
        <em>B</em> l’événement « on a obtenu au moins une fois pile et une fois face ». Les événements <em>A</em> et{' '}
        <em>B</em> sont-ils indépendants ?
      </p>
    ),
    find: String.raw`P(A \cap B) \;=\; P(A)\,P(B)\;?`,
    hint: (
      <p className="m-0">
        « Au plus une fois pile » veut dire zéro pile ou un seul. « Au moins une fois pile et une fois face » écarte
        seulement les deux lancers uniformes. Comparez ensuite le produit à l’intersection.
      </p>
    ),
    answer: (
      <>
        <P>
          Trois pièces donnent huit résultats équiprobables. L’événement <em>A</em> contient le résultat sans pile et
          les trois résultats avec un seul pile.
        </P>
        <Formula>{String.raw`P(A) = \frac{1 + 3}{8} = \frac{4}{8} = \frac{1}{2}.`}</Formula>
        <P>
          L’événement <em>B</em> écarte les deux résultats où les trois pièces sont identiques : il en reste six.
        </P>
        <Formula>{String.raw`P(B) = \frac{8 - 2}{8} = \frac{6}{8} = \frac{3}{4}.`}</Formula>
        <P>
          L’intersection garde les résultats de <em>A</em> qui contiennent aussi une face : les trois résultats avec un
          seul pile, mais pas celui sans pile.
        </P>
        <Formula>
          {String.raw`P(A \cap B) = \frac{3}{8} \qquad \text{et} \qquad P(A)\,P(B) = \frac{1}{2} \times \frac{3}{4} = \frac{3}{8}.`}
        </Formula>
      </>
    ),
    result: {
      value: String.raw`P(A \cap B) = P(A)\,P(B) = \frac{3}{8}`,
      sentence: 'Les deux événements sont donc indépendants sur trois pièces.',
    },
  },
  {
    n: 8,

    chapter: 1,


    section: '1.6',
    level: 'Difficile',
    title: 'Deux parties consécutives sur trois',
    statement: (
      <p className="m-0">
        Un père promet d’augmenter l’argent de poche de son fils s’il gagne au moins deux parties consécutives sur
        trois, en changeant d’adversaire à chaque partie. Le fils gagne une fois sur trois contre sa mère et cinq fois
        sur neuf contre son père. Doit-il commencer contre son père ou contre sa mère ?
      </p>
    ),
    find: String.raw`\text{quel adversaire en premier} \;?`,
    hint: (
      <p className="m-0">
        Il y a trois parties, donc deux ordres possibles : père, mère, père, ou mère, père, mère. Gagner au moins deux
        parties consécutives laisse trois suites gagnantes : les trois parties, ou les deux premières, ou les deux
        dernières.
      </p>
    ),
    answer: (
      <>
        <P>
          Notons <em>p</em> la probabilité de gagner la première et la troisième partie, et <em>q</em> celle de gagner
          celle du milieu. Les trois suites favorables sont : trois victoires, deux victoires puis une défaite, une
          défaite puis deux victoires.
        </P>
        <Formula>{String.raw`P = p\,q\,p + p\,q\,(1-p) + (1-p)\,q\,p = p\,q\,(2 - p).`}</Formula>
        <P>
          S’il commence contre sa mère, <em>p</em> vaut un tiers et <em>q</em> cinq neuvièmes.
        </P>
        <Formula>{String.raw`P = \frac{1}{3} \times \frac{5}{9} \times \left(2 - \frac{1}{3}\right) = \frac{5}{27} \times \frac{5}{3} = \frac{25}{81} \approx 0{,}309.`}</Formula>
        <P>
          S’il commence contre son père, les deux probabilités s’échangent.
        </P>
        <Formula>{String.raw`P = \frac{5}{9} \times \frac{1}{3} \times \left(2 - \frac{5}{9}\right) = \frac{5}{27} \times \frac{13}{9} = \frac{65}{243} \approx 0{,}267.`}</Formula>
        <Note>
          <p className="m-0">
            <strong>Pourquoi ce n’est pas symétrique.</strong> La formule <em>p q</em>(2 − <em>p</em>) n’est pas
            symétrique en <em>p</em> et <em>q</em> : la partie du milieu compte deux fois, mais la première et la
            dernière comptent aussi. Mieux vaut donc placer l’adversaire le plus faible au milieu, et garder le plus
            faible des deux en première et troisième position, c’est-à-dire commencer contre la mère.
          </p>
        </Note>
      </>
    ),
    result: {
      value: String.raw`\frac{25}{81} > \frac{65}{243}`,
      sentence: 'Il doit commencer contre sa mère : environ 0,309 contre 0,267 en commençant contre son père.',
    },
  },
  {
    n: 9,

    chapter: 1,


    section: '1.6',
    level: 'Facile',
    title: 'Trois As sans remise',
    statement: (
      <p className="m-0">
        Quelle est la probabilité de tirer successivement trois As d’un jeu ordinaire de 52 cartes, qui contient quatre
        As, si l’on ne remet pas à chaque fois la carte tirée ?
      </p>
    ),
    find: String.raw`P(A_1 \cap A_2 \cap A_3) = \;?`,
    hint: (
      <p className="m-0">
        Après chaque As tiré, il reste une carte de moins dans le jeu et un As de moins. La formule des probabilités
        composées multiplie les trois étapes.
      </p>
    ),
    answer: (
      <>
        <P>
          Le premier tirage donne un As avec quatre chances sur cinquante-deux. Sachant cela, il reste trois As parmi
          cinquante et une cartes, puis deux parmi cinquante.
        </P>
        <Formula>
          {String.raw`P = \frac{4}{52} \times \frac{3}{51} \times \frac{2}{50} = \frac{24}{132\,600} = \frac{1}{5525}.`}
        </Formula>
      </>
    ),
    result: {
      value: String.raw`P = \frac{1}{5525}`,
      sentence: 'Trois As de suite arrivent une fois sur 5 525.',
    },
  },
  {
    n: 10,

    chapter: 1,


    section: '1.6',
    level: 'Moyen',
    title: 'Fumeurs et maladie respiratoire',
    statement: (
      <p className="m-0">
        Dans une population, 40 % des personnes fument et 30 % sont atteintes d’une maladie respiratoire. Sachant que
        parmi les fumeurs 60 % sont atteints par cette maladie, calculer la probabilité qu’une personne malade soit un
        fumeur.
      </p>
    ),
    find: String.raw`P(F \mid M) = \;?`,
    hint: (
      <p className="m-0">
        On connaît la probabilité de la maladie sachant le tabagisme, et on cherche l’inverse : c’est exactement le
        renversement de la formule de Bayes.
      </p>
    ),
    answer: (
      <>
        <P>
          Notons <em>F</em> l’événement « être fumeur » et <em>M</em> l’événement « être malade ». La donnée est la
          probabilité de <em>M</em> sachant <em>F</em>, la question porte sur <em>F</em> sachant <em>M</em>. On écrit la
          formule de Bayes.
        </P>
        <Formula>{String.raw`P(F \mid M) = \frac{P(M \mid F)\,P(F)}{P(M)}.`}</Formula>
        <P>Les trois valeurs sont données par l’énoncé, il ne reste qu’à calculer.</P>
        <Formula>{String.raw`P(F \mid M) = \frac{0{,}6 \times 0{,}4}{0{,}3} = \frac{0{,}24}{0{,}3} = 0{,}8.`}</Formula>
      </>
    ),
    result: {
      value: String.raw`P(F \mid M) = 0{,}8`,
      sentence: 'Une personne malade est donc fumeuse dans 80 % des cas.',
    },
  },
  {
    n: 11,

    chapter: 1,


    section: '1.6',
    level: 'Moyen',
    title: 'Sexe et groupe sanguin',
    statement: (
      <p className="m-0">
        La probabilité d’être de sexe masculin est de 0,5. La probabilité qu’un individu de sexe masculin soit de groupe
        sanguin A est de 0,4. La probabilité d’être d’un autre groupe que A est de 0,6. Quelle est la probabilité
        d’être une femme de groupe A, et celle qu’un individu de groupe A soit de sexe masculin ?
      </p>
    ),
    find: String.raw`P(F \cap A) = \;? \qquad P(H \mid A) = \;?`,
    hint: (
      <p className="m-0">
        « Être d’un autre groupe que A » a une probabilité de 0,6, donc le groupe A a la probabilité complémentaire. On
        peut alors découper la population en hommes de groupe A et femmes de groupe A.
      </p>
    ),
    answer: (
      <>
        <P>
          La probabilité d’appartenir au groupe A est le complément de 0,6, soit 0,4. Cette probabilité se découpe entre
          les deux sexes : hommes de groupe A, puis femmes de groupe A.
        </P>
        <Formula>{String.raw`P(A) = 1 - 0{,}6 = 0{,}4, \qquad P(H \cap A) = 0{,}5 \times 0{,}4 = 0{,}2.`}</Formula>
        <Formula>{String.raw`P(F \cap A) = P(A) - P(H \cap A) = 0{,}4 - 0{,}2 = 0{,}2.`}</Formula>
        <P>
          La seconde question est une probabilité conditionnelle : on se restreint aux individus de groupe A, et on
          regarde la part des hommes.
        </P>
        <Formula>{String.raw`P(H \mid A) = \frac{P(H \cap A)}{P(A)} = \frac{0{,}2}{0{,}4} = \frac{1}{2}.`}</Formula>
      </>
    ),
    result: {
      value: String.raw`P(F \cap A) = 0{,}2, \qquad P(H \mid A) = \frac{1}{2}`,
      sentence: 'Une personne sur cinq est une femme de groupe A, et un individu de groupe A est un homme une fois sur deux.',
    },
  },
  {
    n: 12,

    chapter: 1,


    section: '1.6',
    level: 'Difficile',
    title: 'Un test de dépistage',
    statement: (
      <p className="m-0">
        Un test détecte une maladie M. La probabilité d’être en bonne santé et positif au test est de 0,05 ; celle
        d’être atteint et positif est de 0,15 ; celle d’être en bonne santé est de 0,5. Un individu est négatif au test :
        quelle est la probabilité qu’il soit en bonne santé ?
      </p>
    ),
    find: String.raw`P(S \mid N) = \;?`,
    hint: (
      <p className="m-0">
        Commencez par la probabilité d’être positif : elle est la somme des deux cas donnés. Le reste est négatif, et
        c’est ce total qui sert de nouveau univers.
      </p>
    ),
    answer: (
      <>
        <P>
          Notons <em>S</em> l’événement « être en bonne santé », <em>M</em> « être atteint » et <em>P</em> « être
          positif au test ». Les deux cas donnés découpent les positifs, et la probabilité d’être malade complète celle
          d’être en bonne santé.
        </P>
        <Formula>
          {String.raw`P(P) = 0{,}05 + 0{,}15 = 0{,}20, \qquad P(N) = 1 - 0{,}20 = 0{,}80,`}
        </Formula>

        <Formula>
          {String.raw`P(M) = 1 - 0{,}5 = 0{,}5.`}
        </Formula>
        <P>
          Un individu en bonne santé et négatif, c’est un individu en bonne santé qui n’est pas positif : on retire du
          total des bien portants ceux qui sont positifs.
        </P>
        <Formula>{String.raw`P(S \cap N) = 0{,}5 - 0{,}05 = 0{,}45.`}</Formula>
        <P>
          La probabilité demandée se calcule alors en se restreignant aux négatifs.
        </P>
        <Formula>{String.raw`P(S \mid N) = \frac{P(S \cap N)}{P(N)} = \frac{0{,}45}{0{,}80} = 0{,}5625.`}</Formula>
        <Note>
          <p className="m-0">
            <strong>Ce que dit le résultat.</strong> Parmi les personnes négatives, un peu plus de la moitié sont en
            bonne santé : le test manque donc beaucoup de malades, puisque 0,35 de la population est malade et négative.
          </p>
        </Note>
      </>
    ),
    result: {
      value: String.raw`P(S \mid N) = 0{,}5625`,
      sentence: 'Un individu négatif au test est en bonne santé dans 56,25 % des cas seulement.',
    },
  },
]
