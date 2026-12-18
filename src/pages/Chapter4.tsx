import { Formula, M } from '../lib/math'
import { Page, H2, H3, Def, Table } from '../components/SectionPage'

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

/* ------------------------------------------------------------------ 4.3 */

export function Section43() {
  return (
    <Page
      chapter={4}
      chapterTitle="Tests d’hypothèses"
      num="4.3"
      title="Test d’indépendance du khi-deux"
      lead="Deux caractères qualitatifs sont-ils liés ? Le test du khi-deux compare ce qu’on observe à ce qu’on attendrait si les deux caractères étaient indépendants, et juge si l’écart est trop grand pour être un hasard d’échantillon."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 60',
          covers: 'Le tableau de contingence, le tableau attendu sous l’hypothèse d’indépendance, la statistique Q, les degrés de liberté, la condition de validité et l’exemple des mille personnes.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 215 à 219',
          covers: 'Le même test en diapositives, avec le détail du calcul de Q.',
        },
        {
          kind: 'Table',
          name: 'Loi-du-khi-deux.pdf',
          pages: 'table du khi-deux',
          covers: 'La valeur qα au seuil choisi.',
        },
      ]}
    >
      <p>
        Le test du khi-deux sert à étudier l’indépendance entre deux caractères qualitatifs. Les résultats se
        présentent dans un tableau de contingence à deux entrées, chaque entrée portant les modalités d’une des
        variables. On calcule ensuite le tableau attendu sous l’hypothèse d’indépendance, et on compare.
      </p>

      <H2>L’exemple du cours</H2>

      <p>
        Mille personnes ont été interrogées sur une question précise, et on leur a demandé de préciser leur sexe. On
        veut savoir si la réponse à la question est indépendante du sexe. Le tableau observé donne les effectifs
        suivants.
      </p>

      <Table
        head={['X / Y', 'Favorable', 'Défavorable', 'Indécis', 'Total']}
        rows={[
          ['Masculin', '210', '194', '91', '495'],
          ['Féminin', '292', '151', '62', '505'],
          ['Total', '502', '345', '153', '1000'],
        ]}
      />

      <H2>Ce qu’on attendrait sous l’indépendance</H2>

      <p>
        Sous l’hypothèse d’indépendance, la distribution conjointe est le produit des distributions marginales. Si on
        estime la fréquence conjointe par l’effectif de la case divisé par l’effectif total, et les fréquences
        marginales de la même façon, l’effectif attendu d’une case est le produit des deux marges divisé par l’effectif
        total :
      </p>

      <Formula>{String.raw`f_{ij} = f_{i\bullet}\, f_{\bullet j} \ \Rightarrow\ n_{ij} \approx \frac{n_{i\bullet}\, n_{\bullet j}}{n}.`}</Formula>

      <p>
        L’idée du test est de mesurer l’écart entre l’effectif observé et cet effectif attendu. Si l’écart devient trop
        important, l’hypothèse d’indépendance doit être rejetée. La statistique additionne ces écarts, chacun rapporté à
        l’effectif attendu et élevé au carré :
      </p>

      <Formula>{String.raw`Q = \sum_{i=1}^{k}\sum_{j=1}^{l} \frac{\left(n_{ij} - \dfrac{n_{i\bullet} n_{\bullet j}}{n}\right)^2}{\dfrac{n_{i\bullet} n_{\bullet j}}{n}}.`}</Formula>

      <p>
        Sous l’hypothèse d’indépendance, cette statistique suit une loi du khi-deux à un nombre de degrés de liberté qui
        vaut le produit des deux nombres de modalités moins un :
      </p>

      <Formula>{String.raw`\nu = (k-1)(l-1).`}</Formula>

      <Def>
        <p className="m-0">
          Le test n’est valide que si chaque effectif attendu atteint cinq : la fréquence théorique{' '}
          <M>{String.raw`n_{i\bullet} n_{\bullet j} / n`}</M> doit être supérieure ou égale à cinq pour toutes les
          cases. On accepte l’hypothèse d’indépendance quand la statistique ne dépasse pas la valeur de la table,{' '}
          <M>{String.raw`Q \le q_\alpha`}</M> avec <M>{String.raw`P(Y^2 > q_\alpha) = \alpha`}</M>.
        </p>
      </Def>

      <H2>Le calcul sur l’exemple</H2>

      <p>
        Le tableau compte deux lignes et trois colonnes, donc les degrés de liberté valent deux. Pour un risque de cinq
        pour cent, la table du khi-deux donne une valeur de cinq virgule quatre-vingt-dix-neuf. La statistique, elle,
        se calcule case par case : pour la première, l’effectif attendu est le produit de quatre cent quatre-vingt-quinze
        et de cinq cent deux, divisé par mille.
      </p>

      <Formula>{String.raw`\frac{n_{1\bullet} n_{\bullet 1}}{n} = \frac{495 \times 502}{1000} = 248{,}49.`}</Formula>

      <p>
        L’effectif observé vaut deux cent dix, donc l’écart au carré rapporté à l’attendu vaut la contribution de cette
        case. On répète l’opération pour les six cases, et la somme donne la statistique :
      </p>

      <Formula>{String.raw`Q = 24{,}15.`}</Formula>

      <p>
        La statistique dépasse largement la valeur de la table : on rejette l’hypothèse d’indépendance, avec un risque de
        cinq pour cent de se tromper. La réponse à la question dépend donc du sexe dans cet échantillon.
      </p>
    </Page>
  )
}

/* ------------------------------------------------------------------ 4.4 */

export function Section44() {
  return (
    <Page
      chapter={4}
      chapterTitle="Tests d’hypothèses"
      num="4.4"
      title="Tests d’homogénéité"
      lead="Deux populations, un même caractère, et une question : sont-elles semblables de ce point de vue ? Les tests d’homogénéité comparent deux proportions, deux variances ou deux moyennes, à partir de deux échantillons indépendants."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 61 à 64',
          covers: 'La comparaison de deux proportions et celle de deux variances, avec leurs exemples corrigés, et l’énoncé de la comparaison de deux moyennes.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 220 à 233',
          covers: 'Les mêmes tests en diapositives, avec les cas des petits et des grands échantillons pour les moyennes.',
        },
      ]}
    >
      <p>
        Dans deux populations, on étudie un même caractère, et on cherche à savoir si les deux populations sont
        homogènes de ce point de vue. On dispose pour cela de deux échantillons indépendants, de tailles{' '}
        <M>{String.raw`n_1`}</M> et <M>{String.raw`n_2`}</M>.
      </p>

      <H2>Comparer deux proportions</H2>

      <p>
        Soit <M>{String.raw`p_1`}</M> et <M>{String.raw`p_2`}</M> les proportions du caractère dans les deux
        populations. Le test bilatéral compare l’égalité des deux proportions à leur différence :
      </p>

      <Formula>{String.raw`H_0 : p_1 = p_2 = p \qquad \text{contre} \qquad H_1 : p_1 \neq p_2.`}</Formula>

      <p>
        Sous l’hypothèse d’égalité, les deux échantillons estiment une même proportion, et on les regroupe pour
        l’estimer :
      </p>

      <Formula>{String.raw`\bar{p} = \frac{n_1 \bar{p}_1 + n_2 \bar{p}_2}{n_1 + n_2}.`}</Formula>

      <p>
        La statistique rapporte l’écart des deux proportions observées à l’écart type de cet écart, qui dépend des deux
        tailles :
      </p>

      <Formula>{String.raw`u = \frac{\bar{p}_1 - \bar{p}_2}{\sqrt{\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)\bar{p}(1-\bar{p})}}.`}</Formula>

      <p>
        Sous l’hypothèse nulle, elle suit une loi normale centrée réduite, et la décision se prend comme pour les tests
        de conformité. La validité demande que les quatre produits, effectif fois proportion et effectif fois
        complément, atteignent cinq dans chaque échantillon.
      </p>

      <H3>Un exemple corrigé : fumeurs et fumeuses</H3>

      <p>
        Dans une même catégorie sociale, un échantillon de quarante hommes a fourni huit fumeurs, et un échantillon de
        soixante femmes a fourni dix-huit fumeuses. On se demande si la proportion de fumeurs est la même pour les deux
        sexes.
      </p>

      <Formula>{String.raw`n_1 = 40, \quad \bar{p}_1 = \frac{8}{40} = 0{,}2, \qquad n_2 = 60, \quad \bar{p}_2 = \frac{18}{60} = 0{,}3.`}</Formula>

      <p>
        Les quatre produits de validité atteignent bien cinq : huit et trente-deux d’un côté, dix-huit et quarante-deux
        de l’autre. La proportion regroupée vaut alors :
      </p>

      <Formula>{String.raw`\bar{p} = \frac{8 + 18}{40 + 60} = 0{,}26.`}</Formula>

      <p>La statistique se calcule avec cette proportion regroupée :</p>

      <Formula>{String.raw`u = \frac{0{,}2 - 0{,}3}{\sqrt{\left(\dfrac{1}{40} + \dfrac{1}{60}\right) \times 0{,}26 \times 0{,}74}} = -1{,}12.`}</Formula>

      <p>
        Pour un risque de cinq pour cent, le quantile vaut un virgule quatre-vingt-seize, et la statistique tombe entre
        les deux bornes : on ne peut pas rejeter l’hypothèse nulle. La proportion de fumeurs ne diffère pas
        significativement entre les deux sexes.
      </p>

      <H2>Comparer deux variances</H2>

      <p>
        Pour deux variances, la statistique est le rapport des deux variances estimées, chacune divisée par ses degrés
        de liberté. On range les deux échantillons de façon que le rapport dépasse un :
      </p>

      <Formula>{String.raw`f = \frac{s_1^2}{s_2^2} \ge 1,`}</Formula>

      <p>
        et sous l’hypothèse d’égalité des variances, ce rapport suit une loi de Fisher-Snédécor à{' '}
        <M>{String.raw`(n_1-1,\ n_2-1)`}</M> degrés de liberté. On cherche dans la table la valeur{' '}
        <M>{String.raw`f_\alpha`}</M> telle que la probabilité de la dépasser vaille la moitié du risque, et on ne
        rejette l’hypothèse nulle que si le rapport la dépasse.
      </p>

      <H3>Un exemple corrigé : deux échantillons de mesures</H3>

      <p>
        Le premier échantillon compte quinze individus, avec une moyenne de vingt et un virgule vingt-cinq et une
        variance de zéro virgule cinq cent seize. Le second compte quatorze individus, avec une moyenne de vingt-trois
        virgule onze et une variance de un virgule cent un.
      </p>

      <Formula>{String.raw`n_1 = 15, \qquad \bar{x}_1 = 21{,}25, \qquad s_1^2 = 0{,}516,`}</Formula>

      <Formula>{String.raw`n_2 = 14, \qquad \bar{x}_2 = 23{,}11, \qquad s_2^2 = 1{,}101.`}</Formula>

      <p>
        Le rapport des deux variances est inférieur à un, donc on permute les deux échantillons pour travailler avec un
        rapport supérieur à un :
      </p>

      <Formula>{String.raw`f' = \frac{s_2^2}{s_1^2} = \frac{1{,}101}{0{,}516} = 2{,}14 > 1.`}</Formula>

      <p>
        Les degrés de liberté de la loi de Fisher sont alors treize et quatorze. Pour un risque de cinq pour cent, la
        table donne une valeur comprise entre deux virgule quatre-vingt-quinze et trois virgule quinze. Le rapport lui
        est inférieur : on ne peut pas rejeter l’hypothèse nulle, et les variances des deux populations ne diffèrent pas
        significativement au risque de cinq pour cent.
      </p>

      <H2>Comparer deux moyennes</H2>

      <p>
        Le test compare l’égalité des deux moyennes à leur différence, et la statistique prend la même forme que pour
        les variances : l’écart des deux moyennes rapporté à l’écart type de cet écart. La loi dépend ensuite des
        tailles. Pour deux petits échantillons extraits de populations gaussiennes, de moins de trente individus
        chacun, on utilise une loi de Student dont les degrés de liberté tiennent compte des deux tailles. Pour deux
        grands échantillons, on utilise la loi normale. Le cours développe les deux cas dans les diapositives de cette
        section.
      </p>
    </Page>
  )
}

/* ------------------------------------------------------------------ 4.5 */

export function Section45() {
  return (
    <Page
      chapter={4}
      chapterTitle="Tests d’hypothèses"
      num="4.5"
      title="Test de normalité de Shapiro et Wilk"
      lead="La plupart des tests paramétriques supposent la normalité des données. Encore faut-il la vérifier. Shapiro et Wilk le font sur de petits échantillons, en comparant les valeurs rangées à ce qu’elles seraient sous une loi normale."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 65 à 66',
          covers: 'La démarche complète du test et l’exemple des dix mesures d’alésage, avec les coefficients de la table.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 233 et suivantes',
          covers: 'Le même test en diapositives.',
        },
      ]}
    >
      <p>
        La plupart des méthodes de test paramétriques demandent la normalité des données. Il faut donc disposer d’un
        moyen de la vérifier. Le test de Shapiro et Wilk est celui que le cours présente, pour une série d’observations
        d’une variable quantitative.
      </p>

      <Def>
        <p className="m-0">
          Ce test est valable pour de petits échantillons, d’au plus trente observations. Au-delà, on utilise d’autres
          tests de normalité.
        </p>
      </Def>

      <H2>L’exemple du cours</H2>

      <p>
        On a réalisé dix mesures d’un alésage, en millimètres, et on veut tester la normalité de la série.
      </p>

      <Formula>{String.raw`12{,}124\ ;\ 12{,}230\ ;\ 12{,}327\ ;\ 12{,}242\ ;\ 12{,}466\ ;\ 12{,}215\ ;\ 12{,}026\ ;\ 12{,}359\ ;\ 12{,}215\ ;\ 12{,}387.`}</Formula>

      <H2>La démarche, étape par étape</H2>

      <p>
        On classe d’abord les valeurs par ordre croissant. C’est ce classement qui permet d’apparier les valeurs
        extrêmes et de les comparer à celles d’une loi normale.
      </p>

      <Formula>{String.raw`12{,}026\ ;\ 12{,}124\ ;\ 12{,}215\ ;\ 12{,}215\ ;\ 12{,}230\ ;\ 12{,}242\ ;\ 12{,}327\ ;\ 12{,}359\ ;\ 12{,}387\ ;\ 12{,}466.`}</Formula>

      <p>On calcule ensuite la moyenne de la série, qui vaut douze virgule deux cent cinquante-neuf :</p>

      <Formula>{String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i = 12{,}259.`}</Formula>

      <p>puis la somme des carrés des écarts à cette moyenne, qui vaut zéro virgule cent cinquante et un :</p>

      <Formula>{String.raw`T^2 = \sum_{i=1}^{n} (x_i - \bar{x})^2 = 0{,}1514.`}</Formula>

      <p>
        On forme alors les différences entre les valeurs symétriques du classement, la plus grande avec la plus petite,
        la deuxième plus grande avec la deuxième plus petite, et ainsi de suite :
      </p>

      <Formula>{String.raw`d_1 = x_{10} - x_1 = 0{,}440, \qquad d_2 = x_9 - x_2 = 0{,}263,`}</Formula>

      <Formula>{String.raw`d_3 = x_8 - x_3 = 0{,}144, \qquad d_4 = x_7 - x_4 = 0{,}112, \qquad d_5 = x_6 - x_5 = 0{,}012.`}</Formula>

      <p>
        À chacune de ces différences, la table de Shapiro et Wilk affecte un coefficient qui dépend de la taille de
        l’échantillon. On multiplie chaque différence par son coefficient :
      </p>

      <Formula>{String.raw`d_1 a_1 = 0{,}440 \times 0{,}5739 = 0{,}2525, \qquad d_2 a_2 = 0{,}263 \times 0{,}3291 = 0{,}0865,`}</Formula>

      <Formula>{String.raw`d_3 a_3 = 0{,}144 \times 0{,}2141 = 0{,}0308, \qquad d_4 a_4 = 0{,}112 \times 0{,}1224 = 0{,}0137,`}</Formula>

      <Formula>{String.raw`d_5 a_5 = 0{,}012 \times 0{,}0399 = 0{,}0005.`}</Formula>

      <p>On somme ces produits, ce qui donne la quantité b :</p>

      <Formula>{String.raw`b = \sum_{i=1}^{5} d_i a_i = 0{,}384.`}</Formula>

      <p>et la statistique du test est le carré de cette quantité rapporté à la somme des carrés des écarts :</p>

      <Formula>{String.raw`W = \frac{b^2}{T^2} = 0{,}9739.`}</Formula>

      <H2>La décision</H2>

      <p>
        Pour un risque de cinq pour cent, la table de Shapiro et Wilk donne, pour dix observations, une valeur critique
        de zéro virgule huit cent quarante-deux. La règle est la suivante : si la statistique dépasse cette valeur, on
        accepte la normalité, sinon on la rejette.
      </p>

      <Formula>{String.raw`W = 0{,}9739 > w_\alpha = 0{,}842.`}</Formula>

      <p>
        La statistique dépasse la valeur critique : l’hypothèse de normalité est acceptée. C’est ce qui autorise, pour
        cette série, les tests paramétriques qui supposent une loi normale.
      </p>
    </Page>
  )
}
