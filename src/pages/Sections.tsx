import { Link } from 'react-router-dom'
import { ScreenHeader } from '../components/ScreenHeader'
import { PageHead } from '../components/PageHead'
import { Pager } from '../components/Pager'
import { PdfSource } from '../components/PdfSource'
import { VideoSource } from '../components/VideoSource'
import { Formula, M, Result } from '../lib/math'

/* The four sections that follow 1.1, written from the course itself
   (Cours ProbStat.pdf, p. 6 à 18) and from the slides that cover the same
   notions. Definitions and examples are the course's; the wording is ours. */

function Head({ num, title, lead }: { num: string; title: string; lead: React.ReactNode }) {
  return (
    <PageHead title={`${num} ${title}`} sub={lead} />
  )
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-14 font-serif text-[19px] font-medium leading-[1.25] md:mt-16 md:text-[24px]">{children}</h2>
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-10 font-serif text-[17px] font-medium leading-[1.3] md:text-[19px]">{children}</h3>
}

function Def({ children }: { children: React.ReactNode }) {
  return <div className="mt-5 border-l-2 border-ink pl-4 text-[0.98rem] leading-relaxed">{children}</div>
}

function Loi({ rows, head }: { head: [string, string]; rows: Array<[string, string]> }) {
  return (
    <table className="mt-4 w-full max-w-md border-collapse text-[0.95rem] tabular-nums">
      <thead>
        <tr>
          <th className="border border-line bg-[rgb(var(--tint))] px-3 py-2 text-left font-medium">{head[0]}</th>
          <th className="border border-line bg-[rgb(var(--tint))] px-3 py-2 text-left font-medium">{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([a, b]) => (
          <tr key={a}>
            <td className="border border-line px-3 py-2">{a}</td>
            <td className="border border-line px-3 py-2">{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Page({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-page px-6 md:px-8">
      <ScreenHeader>
        <nav className="a-crumb" aria-label="Fil d’Ariane">
          <Link to="/cours">Le cours</Link>
          <span aria-hidden="true">›</span>
          <Link to="/chapitre/1">Chapitre 1</Link>
        </nav>
      </ScreenHeader>
      <article className="course max-w-prose pt-5">{children}</article>
    </div>
  )
}

/* ------------------------------------------------------------------ 1.2 */

export function Section12() {
  return (
    <Page>
      <Head
        num="1.2"
        title="Notions de probabilités : vocabulaire"
        lead="Une expérience aléatoire ne se raconte pas avec des mots de tous les jours : elle se décrit avec un ensemble de résultats possibles et des sous-ensembles de cet ensemble. Cette page pose ce vocabulaire, celui que tout le chapitre utilise ensuite."
      />

      <H2>L’expérience, l’univers, l’événement</H2>

      <p>
        Une expérience aléatoire est une expérience dont on connaît tous les résultats possibles sans pouvoir dire
        lequel va se produire. Lancer un dé, tirer des boules dans une urne, interroger un patient au hasard : dans
        chaque cas on sait ce qui peut arriver, jamais ce qui arrivera.
      </p>

      <Def>
        <p className="m-0">
          L’ensemble de tous les résultats possibles s’appelle l’<strong>univers</strong> de l’expérience, et se note{' '}
          <M>{String.raw`\Omega`}</M>. Chacun de ses éléments est une <strong>éventualité</strong>. Un{' '}
          <strong>événement</strong> est une partie de l’univers : c’est un ensemble de résultats, pas un résultat.
        </p>
      </Def>

      <p>
        Trois événements ont un nom à part. L’univers entier, <M>{String.raw`\Omega`}</M>, est l’événement certain : il
        est toujours réalisé. L’ensemble vide, <M>{String.raw`\varnothing`}</M>, est l’événement impossible : il ne
        l’est jamais. Et un événement qui ne contient qu’un seul résultat s’appelle un événement élémentaire.
      </p>

      <p>
        Un événement est réalisé si et seulement si l’expérience donne l’un des résultats qui le composent. C’est la
        seule chose à retenir de cette page, et c’est ce qui permet de passer du langage courant au calcul : « obtenir
        un nombre pair » devient l’ensemble des faces paires.
      </p>

      <H2>Trois exemples du cours</H2>

      <H3>Deux boules tirées dans une urne</H3>

      <p>
        Une urne contient quatre boules rouges, deux bleues et une verte, soit sept boules. On en tire deux
        simultanément. Un résultat, c’est une paire de boules : l’ordre du tirage ne compte pas, et une même boule ne
        peut pas sortir deux fois. Le nombre de résultats possibles est donc le nombre de paires prises parmi sept.
      </p>

      <Formula>{String.raw`\operatorname{card}(\Omega) = C_7^2 = \frac{7 \times 6}{2 \times 1} = 21.`}</Formula>

      <H3>Deux lancers d’une pièce</H3>

      <p>
        On lance une pièce deux fois de suite. Chaque lancer donne pile ou face, et l’ordre compte : pile puis face
        n’est pas face puis pile.
      </p>

      <Formula>
        {String.raw`\Omega = \{(P,P),\ (F,P),\ (P,F),\ (F,F)\}, \qquad \operatorname{card}(\Omega) = 2^2 = 4.`}
      </Formula>

      <p>
        L’événement « obtenir pile une seule fois » est alors l’ensemble des deux résultats qui contiennent exactement
        un pile :
      </p>

      <Formula>{String.raw`A = \{(F,P),\ (P,F)\}.`}</Formula>

      <H3>Un seul lancer de dé</H3>

      <p>
        On lance un dé une fois. L’univers est l’ensemble des six faces, et l’événement « obtenir un nombre pair » en
        réunit trois :
      </p>

      <Formula>
        {String.raw`\Omega = \{1,2,3,4,5,6\}, \qquad \operatorname{card}(\Omega) = 6,`}
      </Formula>

      <Formula>
        {String.raw`B = \{2,4,6\}.`}
      </Formula>

      <p>
        Ces trois exemples ont la même structure : on écrit l’univers, on écrit l’événement comme une partie de
        l’univers, puis on compte. Tout le reste du chapitre n’est que ce geste, répété avec des outils de plus en plus
        précis.
      </p>

      <PdfSource name="Cours ProbStat.pdf" pages="p. 6 à 18" />
      <VideoSource num="1.2" />
      <Pager />
    </Page>
  )
}

/* ------------------------------------------------------------------ 1.3 */

export function Section13() {
  return (
    <Page>
      <Head
        num="1.3"
        title="Opérations sur les événements"
        lead="Les événements sont des ensembles, donc on peut les réunir, les croiser et les compléter. Ces trois opérations traduisent exactement trois mots du langage courant : « ou », « et », « ne pas »."
      />

      <H2>Union, intersection, complémentaire</H2>

      <Def>
        <p className="m-0">
          L’<strong>union</strong> de <M>{String.raw`A`}</M> et <M>{String.raw`B`}</M>, notée{' '}
          <M>{String.raw`A \cup B`}</M>, contient les résultats de <M>{String.raw`A`}</M> et ceux de{' '}
          <M>{String.raw`B`}</M>. L’<strong>intersection</strong>, notée <M>{String.raw`A \cap B`}</M>, ne contient que
          les résultats communs aux deux. Le <strong>complémentaire</strong> de <M>{String.raw`A`}</M>, noté{' '}
          <M>{String.raw`\overline{A}`}</M>, contient tout ce que <M>{String.raw`A`}</M> ne contient pas.
        </p>
      </Def>

      <Formula>{String.raw`\overline{A} = \Omega \setminus A.`}</Formula>

      <p>Chacune de ces opérations se lit dans la langue :</p>

      <ul className="mt-4 list-disc space-y-1 pl-5">
        <li>
          <M>{String.raw`A \cup B`}</M> est réalisé si et seulement si <M>{String.raw`A`}</M> ou{' '}
          <M>{String.raw`B`}</M> est réalisé ;
        </li>
        <li>
          <M>{String.raw`A \cap B`}</M> est réalisé si et seulement si <M>{String.raw`A`}</M> et{' '}
          <M>{String.raw`B`}</M> le sont ensemble ;
        </li>
        <li>
          <M>{String.raw`\overline{A}`}</M> est réalisé si et seulement si <M>{String.raw`A`}</M> ne l’est pas.
        </li>
      </ul>

      <H2>Un exemple sur un dé</H2>

      <p>
        On lance un dé une fois. Soit <M>{String.raw`A`}</M> l’événement « obtenir un nombre pair » et{' '}
        <M>{String.raw`B`}</M> l’événement « obtenir un multiple de 3 ».
      </p>

      <Formula>{String.raw`A = \{2,4,6\} \qquad \text{et} \qquad B = \{3,6\}.`}</Formula>

      <p>
        La réunion réunit les deux listes sans répéter le 6 ; l’intersection ne garde que ce qui figure dans les deux ;
        le complémentaire de <M>{String.raw`B`}</M> prend tout le reste de l’univers.
      </p>

      <Formula>
        {String.raw`A \cup B = \{2,3,4,6\}, \qquad A \cap B = \{6\}, \qquad \overline{B} = \{1,2,4,5\}.`}
      </Formula>

      <H2>Événements incompatibles, système complet</H2>

      <Def>
        <p className="m-0">
          Deux événements sont <strong>incompatibles</strong> lorsque leur intersection est vide : ils ne peuvent pas se
          réaliser en même temps. Une famille d’événements <M>{String.raw`(A_1, \dots, A_n)`}</M> forme un{' '}
          <strong>système complet</strong> lorsque ses événements sont deux à deux incompatibles et que leur réunion est
          l’univers entier.
        </p>
      </Def>

      <Formula>
        {String.raw`A_i \cap A_j = \varnothing \ \ (i \neq j), \qquad A_1 \cup \cdots \cup A_n = \Omega.`}
      </Formula>

      <p>
        Un système complet est une façon de découper l’univers en morceaux qui ne se recouvrent pas : chaque résultat
        possible appartient à un morceau et à un seul. Le cours en donne trois exemples, du plus petit au plus fin :
      </p>

      <ul className="mt-4 list-disc space-y-1 pl-5">
        <li>
          <M>{String.raw`(\varnothing, \Omega)`}</M> : le découpage le plus grossier ;
        </li>
        <li>
          <M>{String.raw`(A, \overline{A})`}</M> pour n’importe quel événement <M>{String.raw`A`}</M> : un événement et
          son contraire ;
        </li>
        <li>
          la famille de tous les événements élémentaires, qui découpe l’univers résultat par résultat.
        </li>
      </ul>

      <p>
        Ce découpage servira deux fois dans le chapitre : pour la formule des probabilités totales, et pour la loi d’une
        variable aléatoire, qui n’est rien d’autre qu’un système complet vu depuis les valeurs prises.
      </p>

      <PdfSource name="Cours ProbStat.pdf" pages="p. 6 à 18" />
      <VideoSource num="1.3" />
      <Pager />
    </Page>
  )
}

/* ------------------------------------------------------------------ 1.4 */

export function Section14() {
  return (
    <Page>
      <Head
        num="1.4"
        title="Notion de probabilité sur un ensemble fini"
        lead="Compter les résultats ne suffit pas : il faut encore leur donner un poids. Une probabilité est une pondération de l’univers, et c’est cette pondération qui permet de passer du nombre de cas à une chance sur tant."
      />

      <H2>Définition</H2>

      <Def>
        <p className="m-0">
          Une probabilité sur un univers fini <M>{String.raw`\Omega = \{\omega_1, \dots, \omega_n\}`}</M> est une
          pondération <M>{String.raw`p_1, \dots, p_n`}</M> des éventualités, positive et de somme 1. La probabilité d’un
          événement est la somme des poids de ses résultats.
        </p>
      </Def>

      <Formula>
        {String.raw`p_k \geq 0, \qquad \sum_{k=1}^{n} p_k = 1, \qquad P(A) = \sum_{k,\ \omega_k \in A} p_k.`}
      </Formula>

      <p>
        Les deux conditions disent la même chose en deux temps : aucun résultat ne pèse un poids négatif, et le poids
        total de l’univers vaut 1, c’est-à-dire la certitude.
      </p>

      <H3>Exemple : un dé équilibré</H3>

      <p>
        Pour un dé équilibré, chaque face pèse un sixième. Si <M>{String.raw`A`}</M> est l’événement « obtenir un nombre
        pair strictement supérieur à 3 », alors <M>{String.raw`A = \{4,6\}`}</M> et sa probabilité est la somme de deux
        sixièmes.
      </p>

      <Formula>{String.raw`P(A) = P(\{4\}) + P(\{6\}) = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}.`}</Formula>

      <H2>Quand les résultats sont équiprobables</H2>

      <p>
        Si les symétries de l’expérience rendent tous les résultats également probables, chaque poids vaut{' '}
        <M>{String.raw`1/\operatorname{card}(\Omega)`}</M> et la probabilité d’un événement n’est plus qu’un rapport de
        deux nombres de résultats.
      </p>

      <Formula>{String.raw`P(A) = \frac{\operatorname{card}(A)}{\operatorname{card}(\Omega)}.`}</Formula>

      <p>
        C’est la formule de toutes les urnes et de tous les dés du chapitre. Sur l’exemple précédent, elle redonne le
        même tiers : deux résultats favorables sur six.
      </p>

      <Formula>{String.raw`P(A) = \frac{\operatorname{card}(A)}{\operatorname{card}(\Omega)} = \frac{2}{6} = \frac{1}{3}.`}</Formula>

      <H2>Les quatre propriétés à connaître</H2>

      <p>
        Une probabilité se comporte comme une mesure d’aire : elle s’ajoute sur des morceaux disjoints, et l’univers
        pèse 1.
      </p>

      <Formula>
        {String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad 0 \leq P(A) \leq 1,`}
      </Formula>

      <Formula>
        {String.raw`P(\overline{A}) = 1 - P(A), \qquad P(\Omega) = 1, \qquad P(\varnothing) = 0.`}
      </Formula>

      <p>
        La première est celle qu’on oublie : en additionnant <M>{String.raw`P(A)`}</M> et <M>{String.raw`P(B)`}</M>, on
        compte deux fois ce qui est dans les deux, d’où la soustraction. La troisième est la plus utile en pratique :
        quand un événement est difficile à décrire directement, on calcule celui qui le complète.
      </p>

      <H2>Indépendance</H2>

      <Def>
        <p className="m-0">
          Deux événements <M>{String.raw`A`}</M> et <M>{String.raw`B`}</M> sont <strong>indépendants</strong> lorsque la
          probabilité de leur intersection est le produit de leurs probabilités.
        </p>
      </Def>

      <Formula>{String.raw`P(A \cap B) = P(A) \times P(B).`}</Formula>

      <p>
        L’exemple du cours : on jette un dé équilibré, <M>{String.raw`A`}</M> est « le résultat est impair » et{' '}
        <M>{String.raw`B`}</M> « le résultat est inférieur ou égal à 4 ». Les deux événements se croisent en{' '}
        <M>{String.raw`\{1,3\}`}</M>.
      </p>

      <Formula>
        {String.raw`P(A) = \frac{1}{2}, \qquad P(B) = \frac{2}{3}, \qquad P(A \cap B) = \frac{1}{3} = P(A) \times P(B).`}
      </Formula>

      <p>
        Les deux événements sont donc indépendants. Et l’indépendance se transporte aux complémentaires : si{' '}
        <M>{String.raw`A`}</M> et <M>{String.raw`B`}</M> sont indépendants, alors{' '}
        <M>{String.raw`\overline{A}`}</M> et <M>{String.raw`B`}</M> le sont aussi, et de même pour les deux autres
        paires.
      </p>

      <H2>Probabilité conditionnelle</H2>

      <Def>
        <p className="m-0">
          Pour deux événements <M>{String.raw`A`}</M> et <M>{String.raw`B`}</M> avec{' '}
          <M>{String.raw`P(B) > 0`}</M>, la probabilité de <M>{String.raw`A`}</M> sachant{' '}
          <M>{String.raw`B`}</M> est la probabilité que <M>{String.raw`A`}</M> se réalise lorsque l’on sait déjà que{' '}
          <M>{String.raw`B`}</M> est réalisé.
        </p>
      </Def>

      <Formula>{String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}.`}</Formula>

      <p>
        On divise par <M>{String.raw`P(B)`}</M> pour ramener l’univers à <M>{String.raw`B`}</M> : sachant{' '}
        <M>{String.raw`B`}</M>, seuls les résultats de <M>{String.raw`B`}</M> sont encore possibles, et l’on regarde
        quelle part d’entre eux réalise aussi <M>{String.raw`A`}</M>.
      </p>

      <p>Cette définition donne aussi le critère d’indépendance sous sa forme la plus parlante :</p>

      <Formula>{String.raw`A \text{ et } B \text{ indépendants} \iff P(A \mid B) = P(A).`}</Formula>

      <p>
        Savoir que <M>{String.raw`B`}</M> est réalisé ne change alors rien à la chance de <M>{String.raw`A`}</M>.
        C’est exactement ce que veut dire « indépendant ».
      </p>

      <H3>Exemple : une somme de 8, sachant que les deux dés sont identiques</H3>

      <p>
        On lance deux dés équilibrés. Soit <M>{String.raw`A`}</M> « la somme vaut 8 » et{' '}
        <M>{String.raw`B`}</M> « les deux dés donnent le même résultat ». L’univers compte 36 issues, et les deux
        événements se décrivent ainsi :
      </p>

      <Formula>
        {String.raw`A = \{(2,6),(3,5),(4,4),(5,3),(6,2)\}, \qquad B = \{(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)\}.`}
      </Formula>

      <p>
        Un seul résultat est dans les deux : le double 4. La probabilité conditionnelle divise alors la probabilité de
        l’intersection par celle de <M>{String.raw`B`}</M>.
      </p>

      <Formula>
        {String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{1/36}{6/36} = \frac{1}{6}.`}</Formula>

      <p>
        Sachant que les deux dés sont identiques, il n’y a plus que six résultats possibles et un seul donne 8 : la
        chance est passée de <M>{String.raw`5/36`}</M> à <M>{String.raw`1/6`}</M>.
      </p>

      <H2>Probabilités composées, probabilités totales</H2>

      <p>
        La définition de la probabilité conditionnelle se retourne en une formule qui donne la probabilité d’une
        intersection : c’est la formule des probabilités composées.
      </p>

      <Formula>
        {String.raw`P(A \cap B) = P(A \mid B)\,P(B) = P(B \mid A)\,P(A).`}
      </Formula>

      <p>
        Elle sert dès qu’une expérience se fait en deux temps : on multiplie la probabilité du premier temps par celle
        du second, sachant le premier.
      </p>

      <p>
        La seconde formule est celle qui justifie tout le vocabulaire de la section 1.3. Si{' '}
        <M>{String.raw`(A_1, \dots, A_n)`}</M> est un système complet d’événements, alors les morceaux{' '}
        <M>{String.raw`B \cap A_i`}</M> découpent <M>{String.raw`B`}</M> sans se recouvrir, et l’on peut donc additionner
        leurs probabilités.
      </p>

      <Formula>
        {String.raw`P(B) = \sum_{i=1}^{n} P(B \cap A_i) = \sum_{i=1}^{n} P(B \mid A_i)\,P(A_i).`}
      </Formula>

      <p>
        C’est la formule des probabilités totales : pour connaître la chance d’un événement, on la calcule dans chaque
        cas d’un découpage, puis on pondère par la chance de chaque cas.
      </p>

      <H2>Formule de Bayes</H2>

      <p>
        La formule de Bayes renverse une probabilité conditionnelle : elle donne <M>{String.raw`P(A_i \mid B)`}</M>{' '}
        connaissant les <M>{String.raw`P(B \mid A_i)`}</M>. On écrit la définition de la conditionnelle dans les deux
        sens, et l’intersection est la même.
      </p>

      <Formula>
        {String.raw`P(A_i \mid B) = \frac{P(B \mid A_i)\,P(A_i)}{P(B)} = \frac{P(B \mid A_i)\,P(A_i)}{\sum_{j=1}^{n} P(B \mid A_j)\,P(A_j)}.`}
      </Formula>

      <p>
        Le numérateur est la part du cas <M>{String.raw`A_i`}</M> dans <M>{String.raw`B`}</M>, le dénominateur est tout{' '}
        <M>{String.raw`B`}</M>. C’est le calcul du médecin qui, sachant la fiabilité d’un test, cherche la probabilité
        que le malade soit réellement atteint : la question posée n’est pas celle dont on connaît la réponse, et Bayes
        est le seul moyen de passer de l’une à l’autre.
      </p>

      <PdfSource name="Cours ProbStat.pdf" pages="p. 6 à 18" />
      <VideoSource num="1.4" />
      <Pager />
    </Page>
  )
}

/* ------------------------------------------------------------------ 1.5 */

export function Section15() {
  return (
    <Page>
      <Head
        num="1.5"
        title="Notion de variables aléatoires"
        lead="Jusqu’ici un événement répond par oui ou non. Une variable aléatoire répond par un nombre : elle transforme chaque résultat de l’expérience en une valeur, et permet alors de parler de moyenne, d’écart et de dispersion."
      />

      <H2>Variable aléatoire discrète</H2>

      <Def>
        <p className="m-0">
          Une variable aléatoire discrète est une fonction qui, à chaque résultat de l’expérience, associe une valeur
          prise dans un ensemble fini ou dénombrable. Sa <strong>loi</strong> est la donnée, pour chaque valeur{' '}
          <M>{String.raw`x_i`}</M>, de la probabilité que la variable prenne cette valeur.
        </p>
      </Def>

      <Formula>{String.raw`p_i = P(X = x_i).`}</Formula>

      <p>
        Déterminer la loi d’une variable aléatoire, c’est donc déterminer cette liste de probabilités : elle décrit
        entièrement la variable, et tout le reste s’en déduit.
      </p>

      <H3>Exemple : deux lancers de pièce</H3>

      <p>
        On lance deux pièces de monnaie, et <M>{String.raw`X`}</M> compte le nombre de faces obtenues. L’univers a
        quatre résultats, et les valeurs possibles de <M>{String.raw`X`}</M> sont 0, 1 et 2.
      </p>

      <Formula>
        {String.raw`P(X = 0) = \frac{1}{4}, \qquad P(X = 1) = \frac{2}{4} = \frac{1}{2}, \qquad P(X = 2) = \frac{1}{4}.`}
      </Formula>

      <Loi
        head={['Valeur xᵢ', 'Probabilité pᵢ']}
        rows={[
          ['0', '1/4'],
          ['1', '1/2'],
          ['2', '1/4'],
        ]}
      />

      <H2>Fonction de répartition</H2>

      <Def>
        <p className="m-0">
          La fonction de répartition de <M>{String.raw`X`}</M> donne, pour chaque réel <M>{String.raw`t`}</M>, la
          probabilité que <M>{String.raw`X`}</M> ne dépasse pas <M>{String.raw`t`}</M>.
        </p>
      </Def>

      <Formula>{String.raw`F_X(t) = P(X \leq t) = \sum_{x \leq t} P(X = x).`}</Formula>

      <p>
        Pour la variable précédente, on additionne les probabilités au fur et à mesure que <M>{String.raw`t`}</M>{' '}
        traverse les valeurs possibles.
      </p>

      <Formula>
        {String.raw`F_X(t) = \begin{cases} 0 & \text{si } t < 0, \\[4pt] \tfrac{1}{4} & \text{si } 0 \leq t < 1, \\[4pt] \tfrac{3}{4} & \text{si } 1 \leq t < 2, \\[4pt] 1 & \text{si } t \geq 2. \end{cases}`}
      </Formula>

      <p>
        Cette fonction est croissante, constante par morceaux, et continue à droite. Elle permet aussi de calculer la
        probabilité d’un intervalle :
      </p>

      <Formula>{String.raw`P(a < X \leq b) = F_X(b) - F_X(a).`}</Formula>

      <H2>Espérance</H2>

      <Def>
        <p className="m-0">
          L’espérance d’une variable aléatoire discrète est la moyenne de ses valeurs, pondérée par leurs probabilités.
        </p>
      </Def>

      <Formula>{String.raw`E(X) = \sum_{x \in X(\Omega)} x \, P(X = x).`}</Formula>

      <p>Sur l’exemple des deux pièces, elle se calcule en trois termes :</p>

      <Formula>{String.raw`E(X) = 0 \times \frac{1}{4} + 1 \times \frac{1}{2} + 2 \times \frac{1}{4} = 1.`}</Formula>

      <p>
        L’espérance est linéaire : pour deux variables et deux réels, la moyenne d’une combinaison est la combinaison
        des moyennes.
      </p>

      <Formula>{String.raw`E(aX + bY) = a\,E(X) + b\,E(Y), \qquad \text{et en particulier} \qquad E(aX + b) = a\,E(X) + b.`}</Formula>

      <p>
        Sur le même exemple, <M>{String.raw`E(3X - 1) = 3 \times 1 - 1 = 2`}</M>. Et le théorème de transfert permet de
        calculer l’espérance d’une fonction de <M>{String.raw`X`}</M> sans connaître sa loi :
      </p>

      <Formula>{String.raw`E(\varphi(X)) = \sum_{x} \varphi(x)\,P(X = x), \qquad \text{en particulier} \qquad E(X^2) = \sum_x x^2 P(X = x).`}</Formula>

      <Formula>{String.raw`E(X^2) = 0^2 \times \frac{1}{4} + 1^2 \times \frac{1}{2} + 2^2 \times \frac{1}{4} = \frac{3}{2}.`}</Formula>

      <H2>Variance et écart-type</H2>

      <Def>
        <p className="m-0">
          La variance est la moyenne des carrés des écarts à l’espérance : elle mesure la dispersion de la variable
          autour de sa moyenne. L’écart-type en est la racine carrée, et s’exprime dans la même unité que la variable.
        </p>
      </Def>

      <Formula>
        {String.raw`V(X) = E\bigl((X - E(X))^2\bigr) = \sum_x (x - E(X))^2 \, P(X = x), \qquad \sigma(X) = \sqrt{V(X)}.`}
      </Formula>

      <p>
        En pratique on calcule la variance par la formule de König, qui évite de repasser par l’espérance dans chaque
        terme :
      </p>

      <Formula>{String.raw`V(X) = E(X^2) - \bigl(E(X)\bigr)^2.`}</Formula>

      <p>
        Et un décalage ne change pas la dispersion, tandis qu’un facteur la multiplie au carré :
      </p>

      <Formula>{String.raw`V(aX + b) = a^2 \, V(X).`}</Formula>

      <p>Sur les deux pièces, la variance vaut un demi et l’écart-type environ 0,71 :</p>

      <Formula>{String.raw`V(X) = \frac{3}{2} - 1^2 = \frac{1}{2}, \qquad \sigma(X) = \sqrt{\frac{1}{2}} \approx 0{,}71.`}</Formula>

      <Result
        value={String.raw`V(X) = \frac{1}{2}`}
        sentence="La variable s’écarte donc en moyenne d’environ 0,71 face de son espérance, qui vaut 1."
      />

      <H2>Le cas continu, en une page</H2>

      <p>
        Une variable aléatoire continue prend ses valeurs dans un intervalle, et sa loi se décrit par une densité : la
        probabilité d’un intervalle est l’aire sous la courbe au-dessus de cet intervalle.
      </p>

      <Formula>{String.raw`P(a \leq X \leq b) = \int_a^b f(x)\,dx, \qquad \int_{-\infty}^{+\infty} f(x)\,dx = 1.`}</Formula>

      <p>
        L’exemple du cours est la loi uniforme sur un intervalle <M>{String.raw`[a,b]`}</M>, dont la densité est
        constante. Son espérance est le milieu de l’intervalle, et sa variance ne dépend que de sa longueur.
      </p>

      <Formula>
        {String.raw`E(X) = \frac{a+b}{2}, \qquad V(X) = \frac{(b-a)^2}{12}, \qquad \sigma(X) = \frac{b-a}{2\sqrt{3}}.`}
      </Formula>

      <p>
        C’est la même chose que sur un dé, en continu : une valeur centrale au milieu, et une dispersion qui croît avec
        la largeur de l’intervalle.
      </p>

      <PdfSource name="Cours ProbStat.pdf" pages="p. 6 à 18" />
      <VideoSource num="1.5" />
      <Pager />
    </Page>
  )
}
