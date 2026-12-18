import { Formula, M } from '../lib/math'
import { Page, H2, H3, Def, Table } from '../components/SectionPage'

/* Chapitre 3, Échantillonnage et estimation. Written from Cours ProbStat.pdf
   p. 46 à 56 and the slides of the same chapter (Beamer.pdf, diapositives 161
   à 196). The definitions, the numbers and the examples are the course's; the
   wording is ours. */

/* ------------------------------------------------------------------ 3.1 */

export function Section31() {
  return (
    <Page
      chapter={3}
      chapterTitle="Échantillonnage et estimation"
      num="3.1"
      title="Échantillonnage"
      lead="Comment une moyenne calculée sur cinquante personnes peut-elle dire quelque chose de sept mille ? Cette page pose la question, donne les méthodes de tirage, puis les trois lois qui décrivent ce que vaut une moyenne, une proportion et une variance d’échantillon."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 46 à 51',
          covers: 'L’exemple des sept mille candidatures, les méthodes d’échantillonnage, les théorèmes centraux limites pour la moyenne, la proportion et la variance, avec leurs exemples corrigés.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 161 à 179',
          covers: 'Le même chapitre en diapositives, avec les tableaux de l’échantillon et les théorèmes.',
        },
        {
          kind: 'Table',
          name: 'Loi-du-khi-deux.pdf',
          pages: 'table du khi-deux',
          covers: 'Les valeurs de la loi du khi-deux qui servent à la distribution de la variance.',
        },
      ]}
    >
      <H2>Le problème, sur un exemple</H2>

      <p>
        Une université reçoit sept mille candidatures par an. Le formulaire demande le score d’un test d’aptitude et le
        lieu de résidence. Le directeur des admissions veut deux nombres : le score moyen des candidats et la
        proportion de ceux qui habitent la province.
      </p>

      <p>
        Il y a deux façons de les obtenir. La première est le recensement : on interroge les sept mille candidats, et on
        calcule sur la population entière. Le cours donne alors la moyenne de la population, sa variance et la
        proportion des résidents.
      </p>

      <Formula>{String.raw`\mu = \frac{1}{7000}\sum_{i=1}^{7000} x_i = 990,`}</Formula>

      <Formula>{String.raw`\sigma^2 = \frac{1}{7000}\sum_{i=1}^{7000} (x_i - \mu)^2 = 6400,`}</Formula>

      <Formula>{String.raw`p = \frac{5040}{7000} = 0{,}72.`}</Formula>

      <p>
        La seconde est l’échantillon : on tire cinquante candidats et on estime. Sur ces cinquante personnes, la
        moyenne des scores vaut neuf cent quatre-vingt-dix-sept, la variance corrigée six mille trois cent un, et
        trente-quatre sont résidents.
      </p>

      <Table
        head={['Grandeur', 'Population', 'Échantillon (n = 50)']}
        rows={[
          ['Moyenne', 'µ = 990', 'x̄ = 997'],
          ['Variance', 'σ² = 6400', 's² = 6301'],
          ['Proportion', 'p = 0,72', 'p̄ = 34 / 50 = 0,68'],
        ]}
      />

      <p>
        Les estimations s’écartent des vraies valeurs, et c’est normal : c’est l’erreur d’échantillonnage. Elle se
        mesure par l’écart entre l’estimation et la valeur de la population, pour la moyenne, pour la variance et pour
        la proportion.
      </p>

      <Def>
        <p className="m-0">
          L’erreur d’échantillonnage est l’écart entre l’estimation calculée sur l’échantillon et la valeur réelle du
          paramètre dans la population : <M>{String.raw`|\bar{x} - \mu|`}</M> pour la moyenne,{' '}
          <M>{String.raw`|s^2 - \sigma^2|`}</M> pour la variance, <M>{String.raw`|\bar{p} - p|`}</M> pour la
          proportion.
        </p>
      </Def>

      <p>
        On échantillonne plutôt que de recenser pour trois raisons : la population est très grande, l’étude coûte cher,
        ou on veut l’information rapidement.
      </p>

      <H2>Les méthodes d’échantillonnage</H2>

      <p>
        L’échantillonnage aléatoire et simple choisit parmi tous les individus de la population, qui ne forme qu’un
        grand ensemble. L’échantillonnage stratifié découpe d’abord la population en sous-ensembles exclusifs, les
        strates, quand elle est trop hétérogène, puis tire au hasard dans chaque strate. L’échantillonnage en grappes
        choisit au hasard quelques grappes quand les strates sont trop nombreuses, puis tire à l’intérieur.
        L’échantillonnage par degrés généralise ce dernier : on tire des grappes primaires, puis des grappes
        secondaires, et ainsi de suite jusqu’au tirage aléatoire simple au dernier niveau.
      </p>

      <H2>La distribution d’échantillonnage de la moyenne</H2>

      <p>
        La moyenne d’un échantillon est elle-même une variable aléatoire : un autre échantillon donnerait une autre
        moyenne. Le premier théorème central limite dit comment elle se distribue.
      </p>

      <Def>
        <p className="m-0">
          Lorsque la variance <M>{String.raw`\sigma^2`}</M> de la population est connue et que l’échantillon est grand,
          d’au moins trente individus, la moyenne d’échantillon suit une loi normale de moyenne la moyenne de la
          population et de variance la variance divisée par la taille.
        </p>
      </Def>

      <Formula>{String.raw`\bar{X} = \frac{1}{n}\sum_{i=1}^{n} X_i \sim \mathcal{N}\left(\mu,\ \frac{\sigma^2}{n}\right),`}</Formula>

      <p>
        et une fois centrée et réduite, elle suit la loi normale centrée réduite :
      </p>

      <Formula>{String.raw`Z = \frac{\bar{X} - \mu}{\dfrac{\sigma}{\sqrt{n}}} \sim \mathcal{N}(0,1).`}</Formula>

      <p>
        Le théorème vaut aussi quand la variance est connue, l’échantillon petit, et que la variable suit elle-même une
        loi normale. Quand la variance de la population est inconnue mais que l’échantillon est grand, on la remplace
        par la variance de l’échantillon et le résultat tient encore.
      </p>

      <Formula>{String.raw`\bar{X} \sim \mathcal{N}\left(\mu,\ \frac{s^2}{n}\right), \qquad Z = \frac{\bar{X} - \mu}{\dfrac{s}{\sqrt{n}}} \sim \mathcal{N}(0,1).`}</Formula>

      <H3>Un exemple corrigé : les notes du bac</H3>

      <p>
        Les statistiques des notes de mathématiques au baccalauréat STI en France, pour l’année 2006, donnent une
        moyenne nationale de dix virgule quarante-quatre et un écart type de un virgule quarante-six. Une classe de BTS
        compte trente-cinq élèves issus de ce bac. On cherche la probabilité que la moyenne de la classe dépasse dix.
      </p>

      <p>
        L’échantillon compte trente-cinq élèves, donc il est grand : la moyenne de la classe suit une loi normale de
        moyenne dix virgule quarante-quatre et de variance l’écart type au carré divisé par trente-cinq.
      </p>

      <Formula>{String.raw`n = 35 > 30 \ \Rightarrow\ \bar{X} \sim \mathcal{N}\left(10{,}44,\ \frac{1{,}46^2}{35}\right).`}</Formula>

      <p>
        On centre et on réduit, puis on passe au complémentaire :
      </p>

      <Formula>{String.raw`P(\bar{X} > 10) = 1 - P\left(Z \le \frac{10 - 10{,}44}{\dfrac{1{,}46}{\sqrt{35}}}\right) = 1 - P(Z \le -1{,}783).`}</Formula>

      <p>
        La table de la loi normale centrée réduite donne alors une probabilité d’environ zéro virgule neuf cent
        soixante-trois : la classe a une chance sur vingt environ de tenir une moyenne sous dix.
      </p>

      <H3>Un exemple corrigé : le petit échantillon</H3>

      <p>
        Pour estimer la dépense hebdomadaire moyenne des familles de quatre personnes, on tire un échantillon de
        vingt-cinq familles. Les montants sont distribués normalement, de moyenne cent vingt, et la variance de la
        population est inconnue ; celle de l’échantillon vaut trente-six. On cherche la probabilité que la moyenne de
        l’échantillon dépasse cent vingt-trois.
      </p>

      <p>
        L’échantillon est petit et la variance de la population est inconnue : la statistique suit une loi de Student à
        vingt-quatre degrés de liberté, et non une loi normale.
      </p>

      <Formula>{String.raw`T = \frac{\bar{X} - \mu}{\dfrac{s}{\sqrt{n}}} = \frac{\bar{X} - 120}{\dfrac{6}{5}} \sim t(24).`}</Formula>

      <Formula>{String.raw`P(\bar{X} > 123) = P\left(T > \frac{123 - 120}{\dfrac{6}{5}}\right) = P(T > 2{,}5).`}</Formula>

      <p>
        La table de Student donne, pour vingt-quatre degrés de liberté, une probabilité d’environ zéro virgule zéro un.
      </p>

      <H2>La distribution d’échantillonnage de la proportion</H2>

      <p>
        La proportion observée sur un échantillon se comporte comme la moyenne : elle fluctue autour de la proportion
        de la population, et ses fluctuations diminuent quand l’échantillon grandit.
      </p>

      <Def>
        <p className="m-0">
          Si la proportion de la population est <M>{String.raw`p`}</M>, alors pour un échantillon de taille grande,
          supérieure à trente, la proportion d’échantillon suit une loi normale de moyenne <M>{String.raw`p`}</M> et de
          variance le produit <M>{String.raw`p(1-p)`}</M> divisé par la taille.
        </p>
      </Def>

      <Formula>{String.raw`\bar{p} \sim \mathcal{N}\left(p,\ \frac{p(1-p)}{n}\right), \qquad Z = \frac{\bar{p} - p}{\sqrt{\dfrac{p(1-p)}{n}}} \sim \mathcal{N}(0,1).`}</Formula>

      <p>
        Le cours prend une population où quatre-vingts pour cent des Canadiens sont satisfaits du libre-échange, un
        échantillon de cent personnes, et cherche la probabilité que la proportion observée soit inférieure ou égale à
        quatre-vingt-dix pour cent.
      </p>

      <Formula>{String.raw`P(\bar{p} \le 0{,}9) = P\left(Z \le \frac{0{,}9 - 0{,}8}{\sqrt{\dfrac{0{,}8 \times 0{,}2}{100}}}\right) = P(Z \le 2{,}5) = 0{,}9938.`}</Formula>

      <H2>La distribution d’échantillonnage de la variance</H2>

      <p>
        La variance d’échantillon, elle, ne suit pas une loi normale mais une loi du khi-deux, à un nombre de degrés de
        liberté qui vaut la taille de l’échantillon moins un.
      </p>

      <Formula>{String.raw`Y^2 = \frac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1).`}</Formula>

      <p>
        La table du khi-deux donne les valeurs <M>{String.raw`x`}</M> telles que la probabilité de dépasser{' '}
        <M>{String.raw`x`}</M> vaut le risque choisi. Pour un risque de cinq pour cent et un échantillon de dix
        individus, les degrés de liberté valent neuf et la valeur cherchée est seize virgule neuf cent dix-neuf :
      </p>

      <Formula>{String.raw`\alpha = 0{,}05, \quad n = 10, \quad \nu = n - 1 = 9, \quad x = 16{,}9190.`}</Formula>
    </Page>
  )
}
