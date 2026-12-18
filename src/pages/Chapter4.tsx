import { Formula, M } from '../lib/math'
import { Page, H2, H3, Def } from '../components/SectionPage'

/* Chapitre 4, Tests d'hypothèses. Written from Cours ProbStat.pdf p. 57 à 69
   and the slides of the same chapter (Beamer.pdf, diapositives 205 à 233). */

/* ------------------------------------------------------------------ 4.1 */

export function Section41() {
  return (
    <Page
      chapter={4}
      chapterTitle="Tests d’hypothèses"
      num="4.1"
      title="Introduction"
      lead="Un test ne prouve pas qu’une hypothèse est vraie : il dit si les données permettent de la rejeter, et avec quel risque de se tromper. Cette page pose les trois étapes que tous les tests du chapitre suivent, et le sens exact de leur conclusion."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 57',
          covers: 'Le principe des tests élémentaires : les deux hypothèses, la statistique, la règle de décision.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 205 à 207',
          covers: 'Le même principe en diapositives.',
        },
      ]}
    >
      <p>
        La majorité des tests élémentaires reposent sur le même principe, en trois étapes. Une fois qu’on l’a compris,
        tous les tests du chapitre se lisent de la même façon : seules changent la statistique et la loi qu’elle suit.
      </p>

      <H2>Les trois étapes</H2>

      <p>
        On commence par définir une hypothèse nulle, notée <M>{String.raw`H_0`}</M>, contre une hypothèse alternative,
        notée <M>{String.raw`H_1`}</M>. Le test a pour objectif d’accepter ou de rejeter <M>{String.raw`H_0`}</M> avec un
        risque connu, à partir des données de l’échantillon dont on dispose.
      </p>

      <p>
        On détermine ensuite une statistique, c’est-à-dire une variable aléatoire construite à partir des données de
        l’échantillon. Sous l’hypothèse nulle, cette variable suit une loi de probabilité connue : une loi normale, une
        loi de Student, une loi du khi-deux. On détermine alors l’intervalle dans lequel elle doit tomber avec une
        probabilité donnée, le plus souvent quatre-vingt-quinze pour cent pour un risque de cinq pour cent.
      </p>

      <p>
        Reste la règle de décision. Si la statistique tombe dans l’intervalle, on ne peut pas rejeter l’hypothèse nulle.
        Si elle n’y tombe pas, on rejette l’hypothèse nulle avec le risque annoncé de se tromper.
      </p>

      <Def>
        <p className="m-0">
          Ne pas rejeter <M>{String.raw`H_0`}</M> ne veut pas dire que <M>{String.raw`H_0`}</M> est vraie. Cela veut dire
          que le test et les données ne permettent pas de voir un écart significatif à <M>{String.raw`H_0`}</M>. La
          nuance est la même que celle d’un procès : faute de preuves, on ne condamne pas, ce qui n’établit pas
          l’innocence.
        </p>
      </Def>

      <p>
        Le risque <M>{String.raw`\alpha`}</M> est la probabilité de rejeter <M>{String.raw`H_0`}</M> alors qu’elle est
        vraie. On le fixe avant de calculer, presque toujours à cinq pour cent, parfois à un ou dix pour cent. Le
        diminuer rend le test plus prudent : il devient plus difficile de rejeter l’hypothèse nulle.
      </p>

      <H2>Ce que le chapitre couvre</H2>

      <p>
        Le chapitre traite trois familles de tests. Les tests de conformité comparent un paramètre d’une population à une
        valeur de référence : une proportion, une moyenne, une variance. Le test d’indépendance du khi-deux demande si
        deux caractères qualitatifs sont liés. Les tests d’homogénéité comparent deux populations entre elles : deux
        proportions, deux variances, deux moyennes. Une dernière section présente le test de normalité de Shapiro et
        Wilk, qui vérifie l’hypothèse dont les autres tests ont besoin.
      </p>
    </Page>
  )
}

/* ------------------------------------------------------------------ 4.2 */

export function Section42() {
  return (
    <Page
      chapter={4}
      chapterTitle="Tests d’hypothèses"
      num="4.2"
      title="Tests de conformité"
      lead="Comparer un paramètre à une valeur de référence, c’est toujours le même geste : une statistique, une loi sous l’hypothèse nulle, un intervalle de confiance, une décision. Trois paramètres, trois statistiques : la proportion, la moyenne, la variance."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 57 à 59',
          covers: 'Les tests de conformité de la proportion, de la moyenne dans les deux cas et de la variance, avec leurs trois exemples corrigés.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 208 à 214',
          covers: 'Les mêmes tests en diapositives.',
        },
        {
          kind: 'Table',
          name: 'Loi-de-Student.pdf',
          pages: 'table de Student',
          covers: 'Le quantile t du petit échantillon.',
        },
        {
          kind: 'Table',
          name: 'Loi-du-khi-deux.pdf',
          pages: 'table du khi-deux',
          covers: 'Les deux valeurs a et b du test de la variance.',
        },
      ]}
    >
      <H2>Le test de conformité d’une proportion</H2>

      <p>
        On veut savoir si la proportion d’un caractère dans la population vaut une valeur de référence{' '}
        <M>{String.raw`p_0`}</M>. Le test bilatéral s’écrit avec les deux hypothèses suivantes.
      </p>

      <Formula>{String.raw`H_0 : p = p_0 \qquad \text{contre} \qquad H_1 : p \neq p_0.`}</Formula>

      <p>
        La statistique compare la proportion observée à la valeur de référence, en rapportant l’écart à l’écart type
        d’une proportion sous l’hypothèse nulle :
      </p>

      <Formula>{String.raw`u = \frac{\bar{p} - p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}}.`}</Formula>

      <p>
        Sous l’hypothèse nulle, cette statistique suit une loi normale centrée réduite. On lit le quantile{' '}
        <M>{String.raw`z_\alpha`}</M> par la relation <M>{String.raw`\Phi(z_\alpha) = 1 - \alpha/2`}</M>, puis on décide :
        si <M>{String.raw`u`}</M> tombe entre les deux bornes opposées, on ne peut pas rejeter l’hypothèse nulle, sinon on
        la rejette avec le risque annoncé.
      </p>

      <Formula>{String.raw`u \in \left]-z_\alpha\ ;\ z_\alpha\right[ \ \Rightarrow\ H_0 \text{ n’est pas rejetée}.`}</Formula>

      <H3>Un exemple corrigé : autant de mâles que de femelles ?</H3>

      <p>
        Sur un échantillon de quatre cents naissances, on a observé deux cent six mâles. La proportion observée est donc
        de zéro virgule cinq cent quinze, et on se demande si la proportion réelle vaut une moitié.
      </p>

      <Formula>{String.raw`\bar{p} = \frac{206}{400} = 0{,}515, \qquad H_0 : p = 0{,}5 \ \text{contre}\ H_1 : p \neq 0{,}5.`}</Formula>

      <p>La statistique se calcule avec la valeur de référence sous l’hypothèse nulle :</p>

      <Formula>{String.raw`u = \frac{0{,}515 - 0{,}5}{\sqrt{\dfrac{0{,}5 \times 0{,}5}{400}}} = \frac{0{,}015}{0{,}025} = 0{,}6.`}</Formula>

      <p>
        Pour un risque de cinq pour cent, le quantile vaut un virgule quatre-vingt-seize, et la statistique tombe bien
        entre les deux bornes : on ne peut pas rejeter l’hypothèse nulle. Il est donc possible que la proportion réelle
        soit une moitié.
      </p>

      <H2>Le test de conformité d’une moyenne</H2>

      <H3>Le petit échantillon</H3>

      <p>
        Quand l’échantillon compte moins de trente individus et que l’écart type de la population est inconnu, la
        statistique suit une loi de Student à <M>{String.raw`n-1`}</M> degrés de liberté :
      </p>

      <Formula>{String.raw`t = \frac{\bar{x} - \mu_0}{\dfrac{s}{\sqrt{n}}},`}</Formula>

      <p>
        où <M>{String.raw`t_\alpha`}</M> se lit par <M>{String.raw`P(T > t_\alpha) = \alpha/2`}</M>. La règle de décision
        est la même que pour la proportion : l’intervalle contre le rejet.
      </p>

      <H3>Un exemple corrigé : la moyenne vaut-elle douze ?</H3>

      <p>
        On dispose de vingt-cinq observations d’une variable normale, avec une moyenne de quinze et un écart type de
        neuf. On se demande si la moyenne de la population vaut douze.
      </p>

      <Formula>{String.raw`H_0 : \mu = 12 \qquad \text{contre} \qquad H_1 : \mu \neq 12.`}</Formula>

      <p>La statistique se calcule directement :</p>

      <Formula>{String.raw`t = \frac{15 - 12}{\dfrac{9}{\sqrt{25}}} = \frac{3}{1{,}8} = 1{,}67.`}</Formula>

      <p>
        Les degrés de liberté valent vingt-quatre, et pour un risque de cinq pour cent la table de Student donne un
        quantile de deux virgule zéro sept. La statistique tombe entre les deux bornes : on ne peut pas rejeter
        l’hypothèse nulle.
      </p>

      <H3>Le grand échantillon</H3>

      <p>
        Quand l’échantillon compte au moins trente individus et que l’écart type de la population est inconnu, on
        remplace la loi de Student par la loi normale, et la statistique s’écrit avec la même forme :
      </p>

      <Formula>{String.raw`u = \frac{\bar{x} - \mu_0}{\dfrac{s}{\sqrt{n}}} \sim \mathcal{N}(0,1).`}</Formula>

      <H2>Le test de conformité d’une variance</H2>

      <p>
        Pour une variance, on travaille avec la loi du khi-deux à <M>{String.raw`n-1`}</M> degrés de liberté. On cherche
        les deux nombres <M>{String.raw`a`}</M> et <M>{String.raw`b`}</M> qui laissent le risque réparti en deux queues,
        puis on calcule la statistique :
      </p>

      <Formula>{String.raw`P(Y^2 \ge a) = \frac{\alpha}{2}, \qquad P(Y^2 \ge b) = 1 - \frac{\alpha}{2},`}</Formula>

      <Formula>{String.raw`y^2 = \frac{n-1}{\sigma_0^2}\, s^2.`}</Formula>

      <p>
        La décision suit la même règle : si la statistique tombe entre <M>{String.raw`a`}</M> et{' '}
        <M>{String.raw`b`}</M>, on ne peut pas rejeter l’hypothèse nulle, sinon on la rejette avec le risque annoncé.
        L’exemple du cours part d’une variance de référence de quatre-vingt-dix et se traite par la table du khi-deux,
        de la même façon que l’intervalle de confiance de la variance du chapitre 3.
      </p>

      <Def>
        <p className="m-0">
          Les trois tests de cette page ne diffèrent que par la statistique et par la loi. La démarche, elle, est
          identique : écrire les deux hypothèses, calculer la statistique sous l’hypothèse nulle, lire le quantile dans
          la table au risque choisi, puis décider.
        </p>
      </Def>
    </Page>
  )
}
