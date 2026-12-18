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

/* ------------------------------------------------------------------ 3.2 */

export function Section32() {
  return (
    <Page
      chapter={3}
      chapterTitle="Échantillonnage et estimation"
      num="3.2"
      title="Estimation"
      lead="Un seul nombre ne dit pas sa propre précision. Cette page donne d’abord les estimateurs ponctuels, puis les intervalles de confiance autour d’eux : pour une moyenne, pour une proportion, pour une variance, et la taille d’échantillon qu’il faut pour atteindre une marge donnée."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 51 à 54',
          covers: 'Les estimateurs ponctuels, les intervalles de confiance de la moyenne dans les deux cas, la taille de l’échantillon, l’intervalle de la proportion et celui de la variance, avec les quatre exemples corrigés.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 180 à 196',
          covers: 'Le même chapitre en diapositives, avec les formules des intervalles.',
        },
        {
          kind: 'Table',
          name: 'Loi-de-Student.pdf',
          pages: 'table de Student',
          covers: 'Les valeurs de t qui servent aux petits échantillons.',
        },
        {
          kind: 'Table',
          name: 'Loi-du-khi-deux.pdf',
          pages: 'table du khi-deux',
          covers: 'Les deux valeurs a et b de l’intervalle de confiance de la variance.',
        },
      ]}
    >
      <H2>L’estimation ponctuelle</H2>

      <p>
        Estimer un paramètre, une moyenne, une variance, une proportion, c’est chercher une valeur approchée en se
        basant sur les résultats d’un échantillon. Quand le paramètre est estimé par un seul nombre déduit de
        l’échantillon, ce nombre s’appelle une estimation ponctuelle.
      </p>

      <Def>
        <p className="m-0">
          La moyenne d’échantillon est un estimateur de la moyenne de la population. La variance corrigée de
          l’échantillon est un estimateur de la variance de la population. La proportion d’échantillon est un estimateur
          de la proportion de la population.
        </p>
      </Def>

      <Formula>{String.raw`\bar{X} = \frac{1}{n}\sum_{i=1}^{n} X_i \quad \text{estime} \quad \mu,`}</Formula>

      <Formula>{String.raw`S^2 = \frac{1}{n-1}\sum_{i=1}^{n} (X_i - \bar{X})^2 \quad \text{estime} \quad \sigma^2,`}</Formula>

      <Formula>{String.raw`\bar{p} = \frac{\text{nombre de cas favorables}}{n} \quad \text{estime} \quad p.`}</Formula>

      <p>
        La variance de l’estimateur se divise par <M>{String.raw`n-1`}</M> et non par <M>{String.raw`n`}</M> : c’est
        la correction qui rend l’estimateur sans biais, parce que les écarts se calculent autour de la moyenne de
        l’échantillon et non autour de celle de la population.
      </p>

      <H2>L’estimation par intervalle de confiance</H2>

      <p>
        Une estimation ponctuelle, si utile soit-elle, ne dit rien de sa précision : elle ne tient pas compte de
        l’erreur possible due aux fluctuations d’échantillonnage. La théorie des intervalles de confiance construit,
        autour de l’estimation, un intervalle qui a une grande probabilité de contenir la vraie valeur du paramètre.
      </p>

      <Def>
        <p className="m-0">
          Un intervalle de confiance au seuil de confiance <M>{String.raw`1-\alpha`}</M> est un intervalle aléatoire
          qui contient le paramètre inconnu avec la probabilité <M>{String.raw`1-\alpha`}</M>. Le risque{' '}
          <M>{String.raw`\alpha`}</M> est la probabilité de se tromper.
        </p>
      </Def>

      <H2>L’intervalle de confiance de la moyenne</H2>

      <p>
        Le premier cas est celui d’un grand échantillon, d’au moins trente individus, dont la variance de population est
        connue. L’intervalle est alors centré sur la moyenne observée, et sa demi-largeur est l’écart type divisé par la
        racine de la taille, multiplié par le quantile de la loi normale :
      </p>

      <Formula>{String.raw`IC_{1-\alpha} = \left[\bar{x} - z_\alpha \frac{\sigma}{\sqrt{n}}\ ;\ \bar{x} + z_\alpha \frac{\sigma}{\sqrt{n}}\right],`}</Formula>

      <p>
        où <M>{String.raw`z_\alpha`}</M> se lit dans la table de la loi normale centrée réduite par la relation
        suivante, <M>{String.raw`\Phi`}</M> désignant sa fonction de répartition :
      </p>

      <Formula>{String.raw`\Phi(z_\alpha) = 1 - \frac{\alpha}{2}.`}</Formula>

      <p>
        Le même intervalle vaut pour un petit échantillon quand la variable suit une loi normale et que sa variance est
        connue. Quand la variance de la population est inconnue mais que l’échantillon reste grand, on la remplace par
        l’écart type de l’échantillon et la forme ne change pas :
      </p>

      <Formula>{String.raw`IC_{1-\alpha} = \left[\bar{x} - z_\alpha \frac{s}{\sqrt{n}}\ ;\ \bar{x} + z_\alpha \frac{s}{\sqrt{n}}\right].`}</Formula>

      <H3>Un exemple corrigé : la taille des hommes adultes</H3>

      <p>
        On a observé la taille de deux cents hommes marocains adultes et obtenu une moyenne de cent soixante-huit
        centimètres. La variance de la population est connue et vaut un. Pour un seuil de confiance de quatre-vingt-quinze
        pour cent, le risque vaut cinq pour cent, donc la table donne le quantile :
      </p>

      <Formula>{String.raw`\Phi(z_\alpha) = 1 - \frac{0{,}05}{2} = 0{,}975 \ \Rightarrow\ z_\alpha = 1{,}96.`}</Formula>

      <p>
        La demi-largeur vaut alors un virgule quatre-vingt-seize fois un divisé par la racine de deux cents, soit
        quatorze centièmes, et l’intervalle se referme sur la moyenne observée :
      </p>

      <Formula>{String.raw`IC_{95\%} = \left[168 - 1{,}96\frac{1}{\sqrt{200}}\ ;\ 168 + 1{,}96\frac{1}{\sqrt{200}}\right] = [167{,}86\ ;\ 168{,}14].`}</Formula>

      <H3>Le petit échantillon : la loi de Student</H3>

      <p>
        Quand l’échantillon compte moins de trente individus, que la variable suit une loi normale et que la variance
        est inconnue, le quantile de la loi normale ne suffit plus : la variance estimée apporte sa propre incertitude,
        et la loi devient celle de Student, à <M>{String.raw`n-1`}</M> degrés de liberté.
      </p>

      <Formula>{String.raw`IC_{1-\alpha} = \left[\bar{x} - t_\alpha \frac{s}{\sqrt{n}}\ ;\ \bar{x} + t_\alpha \frac{s}{\sqrt{n}}\right],`}</Formula>

      <p>
        où <M>{String.raw`t_\alpha`}</M> se lit dans la table de Student par la relation suivante :
      </p>

      <Formula>{String.raw`P(T > t_\alpha) = \frac{\alpha}{2}.`}</Formula>

      <H3>Un exemple corrigé : le loyer près du campus</H3>

      <p>
        Un journaliste étudiant interroge dix appartements dans un rayon d’un kilomètre de l’université. Le loyer
        mensuel moyen de l’échantillon vaut trois cent cinquante, pour un écart type de trente, et on suppose les
        loyers distribués normalement. Pour un seuil de confiance de quatre-vingt-quinze pour cent, le risque vaut cinq
        pour cent, donc la queue cherchée vaut deux virgule cinq pour cent, et la table de Student à neuf degrés de
        liberté donne le quantile :
      </p>

      <Formula>{String.raw`\alpha = 0{,}05, \quad \frac{\alpha}{2} = 0{,}025, \quad n-1 = 9 \ \Rightarrow\ t_\alpha = 2{,}262.`}</Formula>

      <p>
        La demi-largeur vaut deux virgule deux cent soixante-deux fois trente divisé par la racine de dix, soit environ
        vingt et un virgule quarante-six :
      </p>

      <Formula>{String.raw`IC_{95\%} = \left[350 - 2{,}262\frac{30}{\sqrt{10}}\ ;\ 350 + 2{,}262\frac{30}{\sqrt{10}}\right] = [328{,}54\ ;\ 371{,}46].`}</Formula>

      <p>
        On est donc confiant à quatre-vingt-quinze pour cent que le loyer moyen réel se trouve entre ces deux bornes.
      </p>

      <H2>La taille de l’échantillon</H2>

      <p>
        La demi-largeur de l’intervalle s’appelle la marge d’erreur. Si on se fixe une marge maximale{' '}
        <M>{String.raw`E`}</M> et un seuil de confiance, la formule se retourne et donne la taille qu’il faut :
      </p>

      <Formula>{String.raw`E = z_\alpha \frac{\sigma}{\sqrt{n}} \ \Rightarrow\ n = \left[\frac{z_\alpha \sigma}{E}\right]^2.`}</Formula>

      <p>
        Avec une marge de cinq cents, un écart type de cinq mille et le quantile de quatre-vingt-quinze pour cent, on
        obtient une taille de trois cent quatre-vingt-quatre : il faut interroger trois cent quatre-vingt-quatre
        personnes pour atteindre une précision de plus ou moins cinq cents au seuil de quatre-vingt-quinze pour cent.
      </p>

      <Formula>{String.raw`n = \left[\frac{1{,}96 \times 5000}{500}\right]^2 = 384.`}</Formula>

      <H2>L’intervalle de confiance de la proportion</H2>

      <p>
        Pour une proportion, l’intervalle se construit de la même façon, avec la variance d’une proportion, qui est le
        produit de la proportion par son complément :
      </p>

      <Formula>{String.raw`IC_{1-\alpha} = \left[\bar{p} - z_\alpha\sqrt{\frac{\bar{p}(1-\bar{p})}{n}}\ ;\ \bar{p} + z_\alpha\sqrt{\frac{\bar{p}(1-\bar{p})}{n}}\right].`}</Formula>

      <H3>Un exemple corrigé : le sondage politique</H3>

      <p>
        Une société de sondages interroge cinq cents votants par téléphone, et deux cent vingt d’entre eux déclarent
        qu’ils voteraient pour un candidat donné. La proportion observée vaut donc :
      </p>

      <Formula>{String.raw`\bar{p} = \frac{220}{500} = 0{,}44.`}</Formula>

      <p>
        Au seuil de quatre-vingt-quinze pour cent, le quantile vaut un virgule quatre-vingt-seize, et l’intervalle se
        calcule directement :
      </p>

      <Formula>{String.raw`IC_{95\%} = \left[0{,}44 - 1{,}96\sqrt{\frac{0{,}44 \times 0{,}56}{500}}\ ;\ 0{,}44 + 1{,}96\sqrt{\frac{0{,}44 \times 0{,}56}{500}}\right] = [0{,}3965\ ;\ 0{,}4835].`}</Formula>

      <p>
        La société est donc confiante à quatre-vingt-quinze pour cent que la proportion réelle des votants favorables se
        trouve entre trente-neuf virgule soixante-cinq et quarante-huit virgule trente-cinq pour cent.
      </p>

      <H2>L’intervalle de confiance de la variance</H2>

      <p>
        Pour la variance, on repart de la loi du khi-deux de la section précédente. On cherche deux nombres{' '}
        <M>{String.raw`a`}</M> et <M>{String.raw`b`}</M> qui laissent le risque réparti en deux queues :
      </p>

      <Formula>{String.raw`P(Y^2 \ge a) = \frac{\alpha}{2}, \qquad P(Y^2 \ge b) = 1 - \frac{\alpha}{2}.`}</Formula>

      <p>
        L’intervalle de confiance de la variance s’écrit alors avec ces deux valeurs, et il n’est pas symétrique autour
        de la variance observée, parce que la loi du khi-deux ne l’est pas :
      </p>

      <Formula>{String.raw`IC_{1-\alpha} = \left[\frac{(n-1)s^2}{a}\ ;\ \frac{(n-1)s^2}{b}\right].`}</Formula>
    </Page>
  )
}
