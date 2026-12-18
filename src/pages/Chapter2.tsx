import { Formula, M } from '../lib/math'
import { Page, H2, H3, Def, Table } from '../components/SectionPage'

/* Chapitre 2, Statistique descriptive. Written from Cours ProbStat.pdf p. 24 à
   45 and the slides of the same chapter (Beamer.pdf, diapositives 86 à 159).
   The definitions, the numbers and the worked examples are the course's; the
   wording is ours. */

/* ------------------------------------------------------------------ 2.1 */

export function Section21() {
  return (
    <Page
      chapter={2}
      chapterTitle="Statistique descriptive"
      num="2.1"
      title="Introduction"
      lead="Avant de calculer quoi que ce soit, il faut savoir ce qu’on fait : décrire des données n’est pas la même chose que décider à partir d’elles. Cette page pose les deux familles de méthodes et les trois niveaux de description que le chapitre va utiliser."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 24 à 25',
          covers: 'L’ouverture du chapitre : ce qu’est la statistique, les deux groupes de méthodes, les trois statistiques descriptives.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 87 à 91',
          covers: 'La même introduction en diapositives, avec la définition et le classement des méthodes.',
        },
      ]}
    >
      <p>
        En biologie, en géologie, en physique, en chimie, en finance, les responsables doivent décider à partir
        d’informations recueillies sur le terrain. Ces informations arrivent en vrac : des notes, des poids, des
        durées, des réponses à un questionnaire. La statistique est l’ensemble des méthodes qui les rendent lisibles.
      </p>

      <Def>
        <p className="m-0">
          La statistique est un ensemble de méthodes scientifiques dont l’objectif est d’analyser, structurer et
          modéliser des informations numériques.
        </p>
      </Def>

      <H2>Deux groupes de méthodes</H2>

      <p>
        Les méthodes statistiques se rangent en deux groupes. Les méthodes descriptives ont pour objectif principal la
        description des données étudiées : on représente les données par des graphiques et on calcule des résumés
        numériques. Dans cette optique, on ne fait pas appel à des outils de type probabiliste.
      </p>

      <p>
        Les méthodes inférentielles font le chemin inverse : partant d’un échantillon, elles remontent à la population
        dont il est issu, et c’est là que le calcul des probabilités entre en jeu. C’est l’objet des chapitres 3 et 4.
      </p>

      <H2>Trois statistiques descriptives</H2>

      <p>
        On distingue trois niveaux de description, selon le nombre de variables étudiées sur la même population.
      </p>

      <p>
        La statistique descriptive univariée étudie la population selon une seule variable : la taille des étudiants,
        par exemple. La statistique descriptive bivariée étudie les corrélations et les relations éventuelles entre
        deux variables de la même population : la taille et le poids. La statistique descriptive multivariée étudie les
        relations éventuelles entre plusieurs variables à la fois.
      </p>

      <p>
        Ce chapitre suit cet ordre. Il commence par le vocabulaire de la variable unique et par les résumés qu’on peut
        en tirer, puis il passe à deux variables et à la droite qui résume leur liaison.
      </p>
    </Page>
  )
}

/* ------------------------------------------------------------------ 2.2 */

export function Section22() {
  return (
    <Page
      chapter={2}
      chapterTitle="Statistique descriptive"
      num="2.2"
      title="Statistique descriptive univariée"
      lead="Une seule variable, une population, et deux questions : comment résumer la série, et comment résumer sa dispersion. Le vocabulaire d’abord, puis les paramètres de position et de dispersion, chacun sur les exemples du cours."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 25 à 35',
          covers: 'Le vocabulaire, les tableaux statistiques, le mode, la moyenne, la médiane, l’étendue, la variance et l’écart type, avec tous les exemples numériques repris ici.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 92 à 145',
          covers: 'Le même chapitre en diapositives, avec les tableaux et les graphiques.',
        },
      ]}
    >
      <H2>Le vocabulaire</H2>

      <p>
        Une étude statistique part d’une population et d’une variable mesurée sur chacun de ses individus. Les mots qui
        suivent servent ensuite dans tout le chapitre, et il vaut mieux les fixer une fois.
      </p>

      <Def>
        <p className="m-0">
          La <strong>population</strong> est l’ensemble des individus objets de l’étude : des étudiants, des
          entreprises, des plantes, des produits. Un <strong>échantillon</strong> est un sous-ensemble issu de cette
          population : une classe, une ville, un groupe d’hommes. Chaque individu est une <strong>unité statistique</strong>.
        </p>
      </Def>

      <p>
        La <strong>variable</strong> est le caractère ou la propriété mesuré sur chaque individu, noté{' '}
        <M>{String.raw`X`}</M>, <M>{String.raw`Y`}</M>. Ses valeurs possibles sont ses <strong>modalités</strong>, et la
        suite des valeurs prises sur la population est la <strong>série statistique</strong>, notée{' '}
        <M>{String.raw`x_1, x_2, \dots, x_n`}</M>.
      </p>

      <p>
        Une variable quantitative a des modalités mesurables ou repérables. Elle est discrète quand l’ensemble de ses
        modalités est fini ou dénombrable, comme une note, une taille, un âge ; elle est continue quand cet ensemble est
        un intervalle, comme <M>{String.raw`[8\,;\,20[`}</M> ou <M>{String.raw`\mathbb{R}`}</M>. Une variable
        qualitative a des modalités qui ne sont pas mesurables : nominale quand elles ne peuvent pas être ordonnées, le
        sexe ou la couleur ; ordinale quand elles le peuvent, comme la taille d’un vêtement.
      </p>

      <H2>Effectifs, fréquences, pourcentages</H2>

      <p>
        L’effectif total <M>{String.raw`n`}</M> est le nombre de valeurs prises par la variable. L’effectif{' '}
        <M>{String.raw`n_i`}</M> est le nombre d’apparitions de la valeur <M>{String.raw`x_i`}</M> dans la population.
        La somme des effectifs redonne l’effectif total :
      </p>

      <Formula>{String.raw`\sum_{i=1}^{J} n_i = n_1 + n_2 + \dots + n_J = n.`}</Formula>

      <p>
        La fréquence <M>{String.raw`f_i`}</M> rapporte l’effectif de la valeur à l’effectif total, et le pourcentage{' '}
        <M>{String.raw`p_i`}</M> la multiplie par cent. Les deux se somment à un, ou à cent :
      </p>

      <Formula>{String.raw`f_i = \frac{n_i}{n}, \qquad \sum_{i=1}^{J} f_i = 1,`}</Formula>

      <Formula>{String.raw`p_i = 100 \times f_i, \qquad \sum_{i=1}^{J} p_i = 100\ \%.`}</Formula>

      <p>
        Les effectifs cumulés et les fréquences cumulées ajoutent les valeurs dans l’ordre des modalités. L’effectif
        cumulé <M>{String.raw`N_i`}</M> est la somme des effectifs jusqu’à <M>{String.raw`x_i`}</M> :
      </p>

      <Formula>{String.raw`N_1 = n_1, \qquad N_2 = n_1 + n_2, \qquad \dots`}</Formula>

      <Formula>{String.raw`N_J = n_1 + n_2 + \dots + n_J = n.`}</Formula>

      <p>
        La fréquence cumulée <M>{String.raw`F_i`}</M> suit la même construction, et la dernière vaut un :
      </p>

      <Formula>{String.raw`F_1 = f_1, \qquad F_2 = f_1 + f_2, \qquad \dots`}</Formula>

      <Formula>{String.raw`F_J = f_1 + f_2 + \dots + f_J = 1.`}</Formula>

      <H2>Un exemple complet : l’état civil</H2>

      <p>
        On note <M>{String.raw`C`}</M> célibataire, <M>{String.raw`M`}</M> marié, <M>{String.raw`V`}</M> veuf et{' '}
        <M>{String.raw`D`}</M> divorcé, et on s’intéresse à la variable état civil sur une population de vingt
        personnes. La série observée, dans l’ordre du recueil, est la suivante :
      </p>

      <Formula>{String.raw`\text{M D M C C M C C C M C M V M V D C C M C}`}</Formula>

      <p>
        Le tableau statistique range les modalités avec leurs effectifs, leurs fréquences, leurs pourcentages et les
        valeurs cumulées. C’est le tableau que le cours donne pour ces vingt personnes.
      </p>

      <Table
        head={['xi', 'ni', 'fi', 'pi %', 'Ni', 'Fi']}
        rows={[
          ['C', '9', '0,45', '45', '9', '0,45'],
          ['M', '7', '0,35', '35', '16', '0,75'],
          ['V', '2', '0,10', '10', '18', '0,85'],
          ['D', '2', '0,10', '10', '20', '1'],
        ]}
      />

      <p>
        La lecture se fait ligne par ligne. La valeur <M>{String.raw`M`}</M> apparaît sept fois, donc{' '}
        <M>{String.raw`n_2 = 7`}</M> et sa fréquence est le rapport de sept à vingt :
      </p>

      <Formula>{String.raw`f_2 = \frac{n_2}{n} = \frac{7}{20} = 0{,}35,`}</Formula>

      <p>
        son pourcentage vaut donc trente-cinq pour cent, son effectif cumulé additionne les célibataires et les mariés,
        et sa fréquence cumulée additionne les deux fréquences :
      </p>

      <Formula>{String.raw`N_2 = n_1 + n_2 = 9 + 7 = 16,`}</Formula>

      <Formula>{String.raw`F_2 = f_1 + f_2 = 0{,}45 + 0{,}35 = 0{,}75.`}</Formula>

      <p>
        Pour une variable qualitative, le tableau se double d’un diagramme en secteurs, dont chaque secteur a pour
        angle le pourcentage multiplié par trois virgule six degrés. Un pourcentage de quarante-cinq donne ainsi un
        secteur de cent soixante-deux degrés.
      </p>

      <H2>Les paramètres de position</H2>

      <H3>Le mode</H3>

      <p>
        Le mode est la valeur dont l’effectif, ou la fréquence, est le plus élevé. Sur l’état civil, l’effectif le plus
        grand est celui des célibataires, neuf personnes : le mode est donc <M>{String.raw`C`}</M>.
      </p>

      <p>
        Le mode se calcule pour tous les types de variable, quantitative comme qualitative. Il n’est pas forcément
        unique : deux modalités peuvent avoir le même effectif maximal. Quand une variable continue est découpée en
        classes, on parle de classe modale.
      </p>

      <H3>La moyenne</H3>

      <p>
        La moyenne ne se définit que sur une variable quantitative. C’est la somme des valeurs divisée par leur nombre :
      </p>

      <Formula>{String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i = \frac{x_1 + \dots + x_n}{n}.`}</Formula>

      <p>
        Elle se calcule aussi à partir des valeurs distinctes et de leurs effectifs, ce qui revient au même et va plus
        vite quand les valeurs se répètent :
      </p>

      <Formula>{String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{J} n_i \, x_i = \frac{n_1 x_1 + \dots + n_J x_J}{n}.`}</Formula>

      <p>
        Les nombres d’enfants de huit familles sont zéro, zéro, un, un, un, deux, trois et quatre. La somme vaut
        douze, et la moyenne se lit directement :
      </p>

      <Formula>{String.raw`\bar{x} = \frac{0+0+1+1+1+2+3+4}{8} = \frac{12}{8} = 1{,}5.`}</Formula>

      <p>
        En regroupant les valeurs identiques, on retrouve le même nombre : deux familles sans enfant, trois avec un
        enfant, une avec deux, une avec trois et une avec quatre.
      </p>

      <Formula>{String.raw`\bar{x} = \frac{0 + 3 + 2 + 3 + 4}{8} = \frac{12}{8} = 1{,}5.`}</Formula>

      <H3>La médiane</H3>

      <p>
        La médiane, notée <M>{String.raw`Me`}</M>, partage la série triée en deux groupes de même effectif : la moitié
        des valeurs lui est inférieure ou égale, l’autre moitié supérieure ou égale.
      </p>

      <p>
        Pour une variable discrète, on trie d’abord la série par ordre croissant. Sur la série trois, deux, un, zéro,
        zéro, un, deux, le tri donne zéro, zéro, un, un, deux, deux, trois. L’effectif est impair, sept, et la médiane
        est la valeur de rang quatre :
      </p>

      <Formula>{String.raw`Me = x_{\frac{n+1}{2}} = x_4 = 1.`}</Formula>

      <p>
        Quand l’effectif est pair, la médiane est la moyenne des deux valeurs centrales, celle de rang{' '}
        <M>{String.raw`n/2`}</M> et celle de rang <M>{String.raw`n/2 + 1`}</M>. Sur zéro, zéro, un, un, deux, deux,
        trois, quatre, les deux valeurs centrales sont un et deux :
      </p>

      <Formula>{String.raw`Me = \frac{x_{\frac{n}{2}} + x_{\frac{n}{2}+1}}{2} = \frac{1+2}{2} = 1{,}5.`}</Formula>

      <p>
        Pour une variable continue, la médiane est l’abscisse qui correspond à une fréquence cumulée de zéro virgule
        cinq, ou à un effectif cumulé de <M>{String.raw`n/2`}</M>. On la lit sur la courbe des fréquences cumulées, ce
        qui donne une valeur approchée, ou on la calcule par interpolation linéaire, ce qui donne la valeur exacte.
      </p>

      <H2>Les paramètres de dispersion</H2>

      <H3>L’étendue</H3>

      <p>
        L’étendue est la différence entre la plus grande et la plus petite valeur de la série :
      </p>

      <Formula>{String.raw`E = x_{\max} - x_{\min}.`}</Formula>

      <p>
        Pour la série un, un, deux, un, un, trois, cinq, cinq, cinq, cinq, cinq, trois, deux, cinq, la plus grande
        valeur est cinq et la plus petite est un, donc l’étendue vaut quatre.
      </p>

      <H3>La variance et l’écart type</H3>

      <p>
        La variance mesure l’écart moyen au carré entre les valeurs et leur moyenne. Elle s’écrit de deux façons, qui
        donnent le même nombre : par les écarts à la moyenne, ou par les carrés moins le carré de la moyenne.
      </p>

      <Formula>{String.raw`\sigma_X^2 = \frac{1}{n}\sum_{i=1}^{n} (x_i - \bar{x})^2 = \frac{1}{n}\sum_{i=1}^{n} x_i^2 - \bar{x}^2.`}</Formula>

      <p>
        Avec les effectifs, les deux formes deviennent les suivantes :
      </p>

      <Formula>
        {String.raw`\sigma_X^2 = \frac{1}{n}\sum_{i=1}^{J} n_i (x_i - \bar{x})^2 = \frac{1}{n}\sum_{i=1}^{J} n_i \, x_i^2 - \bar{x}^2.`}
      </Formula>

      <p>
        L’écart type est la racine carrée de la variance. Il a la même unité que la variable, ce qui le rend plus
        parlant qu’une variance, dont l’unité est au carré :
      </p>

      <Formula>{String.raw`\sigma_X = \sqrt{\sigma_X^2}.`}</Formula>

      <p>
        Sur la série deux, trois, quatre, quatre, cinq, six, sept, neuf, la moyenne vaut cinq. Les écarts à la moyenne
        sont moins trois, moins deux, moins un, moins un, zéro, un, deux et quatre, et leurs carrés se somment à
        trente-six :
      </p>

      <Formula>
        {String.raw`\sigma_X^2 = \frac{9 + 4 + 1 + 1 + 0 + 1 + 4 + 16}{8} = \frac{36}{8} = 4{,}5,`}
      </Formula>

      <p>
        ce que la seconde forme confirme en passant par les carrés des valeurs :
      </p>

      <Formula>{String.raw`\sigma_X^2 = \frac{2^2+3^2+4^2+4^2+5^2+6^2+7^2+9^2}{8} - 5^2`}</Formula>

      <Formula>{String.raw`\sigma_X^2 = \frac{236}{8} - 25 = 29{,}5 - 25 = 4{,}5.`}</Formula>

      <p>
        L’écart type vaut donc la racine de quatre virgule cinq, soit environ deux virgule douze.
      </p>

      <p>
        Pour une variable continue, la moyenne et la variance se calculent sur les centres des classes, qui jouent le
        rôle des valeurs <M>{String.raw`x_i`}</M> du cas discret. Le cours donne l’exemple de quarante observations
        réparties en quatre classes : dix dans la première, quatre dans la deuxième, vingt dans la troisième et six dans
        la dernière.
      </p>

      <Table
        head={['classe', 'ni', 'centre xi']}
        rows={[
          ['[0 ; 10[', '10', '5'],
          ['[10 ; 20[', '4', '15'],
          ['[20 ; 30[', '20', '25'],
          ['[30 ; 40[', '6', '35'],
        ]}
      />

      <p>
        La moyenne pondérée par les effectifs de ces centres donne vingt virgule cinq :
      </p>

      <Formula>{String.raw`\bar{x} = \frac{10 \times 5 + 4 \times 15 + 20 \times 25 + 6 \times 35}{40} = \frac{820}{40} = 20{,}5.`}</Formula>
    </Page>
  )
}

/* ------------------------------------------------------------------ 2.3 */

export function Section23() {
  return (
    <Page
      chapter={2}
      chapterTitle="Statistique descriptive"
      num="2.3"
      title="Statistique descriptive bivariée"
      lead="Deux caractères sur la même population, et une question : sont-ils liés ? Le tableau de contingence répond pour deux variables qualitatives, la droite de régression pour deux variables quantitatives, et le coefficient de corrélation dit si cette droite mérite d’être crue."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 37 à 42',
          covers: 'Le tableau de contingence et ses marges, la boîte à moustaches, la covariance, le coefficient de corrélation et ses seuils, la droite de régression, la prédiction, les résidus, la variance résiduelle et le coefficient de détermination, avec l’exemple des neuf étudiants.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 145 à 159',
          covers: 'Le même chapitre en diapositives, avec les figures de la droite de régression.',
        },
      ]}
    >
      <p>
        On étudie maintenant deux caractères sur une même population de <M>{String.raw`n`}</M> individus, et on cherche
        s’il existe un lien entre eux. Chacun des deux peut être quantitatif ou qualitatif. La série statistique est
        alors une suite de couples, un couple par individu :
      </p>

      <Formula>{String.raw`(x_1, y_1), \quad (x_2, y_2), \quad \dots, \quad (x_n, y_n).`}</Formula>

      <p>
        L’effectif associé au couple <M>{String.raw`(x_i, y_j)`}</M> se note <M>{String.raw`n_{ij}`}</M>, et sa
        fréquence est le rapport de cet effectif à l’effectif total :
      </p>

      <Formula>{String.raw`f_{ij} = \frac{n_{ij}}{n}.`}</Formula>

      <H2>Deux variables qualitatives</H2>

      <p>
        Quand les deux variables sont qualitatives, le résumé tient dans un tableau à double entrée, le tableau de
        contingence des effectifs. Le cours prend deux cents personnes, croise le sexe et la couleur des yeux, et range
        les effectifs dans trois colonnes.
      </p>

      <Table
        head={['X / Y', 'Bleu', 'Vert', 'Marron', 'Total']}
        rows={[
          ['Homme', '10', '50', '20', '80'],
          ['Femme', '20', '60', '40', '120'],
          ['Total', '30', '110', '60', '200'],
        ]}
      />

      <p>
        Les totaux de la dernière ligne et de la dernière colonne s’appellent les effectifs marginaux. La case centrale
        se lit directement : soixante femmes ont les yeux verts. Chaque ligne et chaque colonne se somme, et le total
        général vaut l’effectif de la population :
      </p>

      <Formula>{String.raw`n_{11} + n_{12} + n_{13} = n_{1\bullet}, \qquad n_{21} + n_{22} + n_{23} = n_{2\bullet},`}</Formula>

      <Formula>{String.raw`n_{11} + n_{21} = n_{\bullet 1}, \qquad n_{12} + n_{22} = n_{\bullet 2}, \qquad n_{13} + n_{23} = n_{\bullet 3},`}</Formula>

      <Formula>{String.raw`n_{11} + n_{12} + n_{13} + n_{21} + n_{22} + n_{23} = n.`}</Formula>

      <p>
        Le tableau des fréquences se construit en divisant chaque case et chaque marge par l’effectif total. Les marges
        s’appellent alors les fréquences marginales, et le tableau se somme à un.
      </p>

      <Table
        head={['X / Y', 'Bleu', 'Vert', 'Marron', 'Total']}
        rows={[
          ['Homme', '0,05', '0,25', '0,10', '0,40'],
          ['Femme', '0,10', '0,30', '0,20', '0,60'],
          ['Total', '0,15', '0,55', '0,30', '1'],
        ]}
      />

      <H2>Une variable quantitative et une variable qualitative</H2>

      <p>
        Quand une variable est quantitative et l’autre qualitative, on compare les distributions de la variable
        quantitative groupe par groupe, avec une boîte à moustaches par groupe. La boîte est la partie du graphique
        comprise entre le premier et le troisième quartile, ces quartiles qui découpent la population en quatre parties
        d’effectifs égaux. La médiane est à l’intérieur de la boîte, tracée par un trait. Les moustaches joignent le
        minimum au premier quartile et le troisième quartile au maximum. Le cours l’illustre avec les notes des
        étudiants d’un côté et leur sexe de l’autre.
      </p>

      <H2>Deux variables quantitatives</H2>

      <p>
        On considère une population sur laquelle on étudie deux variables quantitatives, et on veut savoir si elles sont
        liées par une liaison linéaire, c’est-à-dire si on peut prévoir les valeurs de l’une à partir des valeurs de
        l’autre. Une telle liaison n’implique pas un lien de cause à effet : deux variables peuvent évoluer ensemble
        sans que l’une explique l’autre.
      </p>

      <p>
        L’exemple du cours porte sur neuf étudiants. Ils donnent un avis pédagogique sur un professeur, sur une échelle
        de un à vingt, et on relève la note qu’ils ont obtenue l’année précédente auprès du même professeur.
      </p>

      <Table
        head={['Étudiant', '1', '2', '3', '4', '5', '6', '7', '8', '9']}
        rows={[
          ['Y : avis', '5', '7', '16', '6', '12', '14', '10', '9', '8'],
          ['X : résultat', '8', '11', '10', '13', '9', '17', '7', '15', '16'],
        ]}
      />

      <H3>La covariance</H3>

      <p>
        La covariance mesure la façon dont les deux variables varient ensemble. Elle s’écrit par les écarts aux
        moyennes, ou par les produits moins le produit des moyennes :
      </p>

      <Formula>{String.raw`\sigma_{XY} = \frac{1}{n}\sum_{i=1}^{n} (x_i - \bar{x})(y_i - \bar{y}) = \frac{1}{n}\sum_{i=1}^{n} x_i y_i - \bar{x}\bar{y}.`}</Formula>

      <H3>Le coefficient de corrélation</H3>

      <p>
        Le coefficient de corrélation rapporte la covariance aux deux écarts types. C’est un nombre sans unité, compris
        entre moins un et un :
      </p>

      <Formula>{String.raw`r = r_{XY} = \frac{\sigma_{XY}}{\sigma_X \sigma_Y}.`}</Formula>

      <p>
        Son signe donne le sens de la liaison. Quand il est positif, les points du nuage s’alignent le long d’une droite
        croissante et les deux variables évoluent dans le même sens. Quand il est négatif, ils s’alignent le long d’une
        droite décroissante et les variables évoluent en sens opposés.
      </p>

      <p>
        Sa valeur absolue donne la force de la liaison, et le cours en donne les seuils. La corrélation est parfaite
        quand la valeur absolue vaut un, et les variables sont alors fortement corrélées. Elle est très forte au-delà de
        zéro virgule huit, forte entre zéro virgule cinq et zéro virgule huit, d’intensité moyenne entre zéro virgule
        deux et zéro virgule cinq, faible entre zéro et zéro virgule deux, et nulle quand le coefficient est nul.
      </p>

      <H3>La droite de régression et la prédiction</H3>

      <p>
        La droite de régression linéaire est celle qui ajuste au mieux le nuage de points au sens des moindres carrés.
        On considère que <M>{String.raw`X`}</M> est la variable explicative et <M>{String.raw`Y`}</M> la variable
        expliquée, et on écrit l’équation de la droite sous la forme suivante :
      </p>

      <Formula>{String.raw`y = a + b x.`}</Formula>

      <p>
        Sur les neuf étudiants, le cours obtient une pente de zéro virgule zéro quatre-vingt-huit et une ordonnée à
        l’origine de huit virgule six cent vingt-cinq. Pour prévoir l’avis d’un étudiant qui a obtenu douze sur vingt,
        on remplace <M>{String.raw`x`}</M> par douze :
      </p>

      <Formula>{String.raw`y = 0{,}088 \times 12 + 8{,}625 = 9{,}681.`}</Formula>

      <H3>Les résidus</H3>

      <p>
        Le résidu est l’erreur commise quand on prédit une valeur par la droite. C’est la différence entre la valeur
        observée et la valeur ajustée :
      </p>

      <Formula>{String.raw`e_i = y_i - (\hat{a} + \hat{b} x_i) = y_i - y_i^{*}.`}</Formula>

      <p>
        Pour le troisième étudiant, la valeur observée est dix et la valeur ajustée vaut neuf virgule six cent
        quatre-vingt-un, donc le résidu vaut zéro virgule trois cent dix-neuf :
      </p>

      <Formula>{String.raw`e_3 = y_3 - y_3^{*} = 10 - 9{,}681 = 0{,}319.`}</Formula>

      <p>
        La moyenne des résidus est nulle. C’est une propriété de la droite des moindres carrés, et c’est ce qui la
        distingue d’une droite tracée à vue :
      </p>

      <Formula>{String.raw`\bar{e} = \frac{1}{n}\sum_{i=1}^{n} e_i = 0.`}</Formula>

      <H3>La variance résiduelle et le coefficient de détermination</H3>

      <p>
        La variance résiduelle est la variance des résidus, c’est-à-dire la part de la variabilité que la droite ne
        capte pas. Elle se calcule aussi à partir de la variance de <M>{String.raw`Y`}</M> et du coefficient de
        corrélation :
      </p>

      <Formula>{String.raw`\sigma_e^2 = \frac{1}{n}\sum_{i=1}^{n} e_i^2 = \sigma_Y^2 \left(1 - r_{XY}^2\right).`}</Formula>

      <p>
        Sur l’exemple, la variance de <M>{String.raw`Y`}</M> vaut douze virgule vingt-deux et le coefficient de
        corrélation vaut zéro virgule zéro quatre-vingt-sept, ce qui laisse une variance résiduelle de douze virgule
        cent vingt-sept :
      </p>

      <Formula>{String.raw`\sigma_e^2 = 12{,}22 \times (1 - 0{,}087^2) = 12{,}127.`}</Formula>

      <p>
        Le coefficient de détermination est le carré du coefficient de corrélation. Il représente la proportion de la
        variance expliquée par le modèle, et il se lit donc directement en pourcentage :
      </p>

      <Formula>{String.raw`R^2 = r_{XY}^2 = 0{,}087^2 = 0{,}008.`}</Formula>

      <p>
        Huit dixièmes de pour cent, c’est très peu : la droite n’explique presque rien de l’avis des étudiants, et le
        cours conclut à un mauvais ajustement. Le coefficient de détermination est là pour cela, pour empêcher qu’une
        droite tracée sur un nuage dispersé passe pour une prédiction.
      </p>
    </Page>
  )
}

/* ------------------------------------------------------------------ 2.4 */

export function Section24() {
  return (
    <Page
      chapter={2}
      chapterTitle="Statistique descriptive"
      num="2.4"
      title="Exercices du chapitre 2"
      lead="Les cinq exercices que le cours donne à la fin de ce chapitre, avec leurs énoncés et leurs questions. Le tableau statistique qu’ils demandent contient les modalités, les effectifs, les fréquences, les pourcentages, les effectifs cumulés, les fréquences cumulées et les pourcentages cumulés."
      sources={[
        {
          kind: 'Support de cours',
          name: 'Cours ProbStat.pdf',
          pages: 'p. 44 à 45',
          covers: 'Les cinq énoncés du chapitre, repris ici avec leurs questions.',
        },
        {
          kind: 'Diapositives du cours',
          name: 'Beamer.pdf',
          pages: 'diapositives 146 à 159',
          covers: 'Les mêmes exercices en diapositives, avec les tableaux de données.',
        },
      ]}
    >
      <p>
        Ces exercices suivent l’ordre du chapitre : une variable qualitative, une variable quantitative discrète, une
        variable quantitative continue découpée en classes, puis deux variables quantitatives. Les réponses rédigées
        sont sur la page Exercices, section par section.
      </p>

      <H2>Exercice 1 : la couleur de quinze plantes</H2>

      <p>
        On donne les couleurs de <M>{String.raw`n = 15`}</M> plantes.
      </p>

      <Formula>{String.raw`\text{V V R N R R V R R R J N N N N}`}</Formula>

      <p>
        De quel type est la variable couleur ? Construire le tableau statistique et en déduire le mode. Construire le
        diagramme en secteurs.
      </p>

      <H2>Exercice 2 : la résistance de trente éprouvettes</H2>

      <p>
        Trente éprouvettes d’acier spécial sont soumises à des essais de résistance. Pour chacune, on note le nombre de
        chocs nécessaires pour obtenir la rupture. Les résultats obtenus sont les suivants.
      </p>

      <Formula>{String.raw`\text{2 2 3 1 2 1 4 2 3 2}`}</Formula>
      <Formula>{String.raw`\text{3 2 3 3 4 1 1 4 2 3}`}</Formula>
      <Formula>{String.raw`\text{2 3 2 2 3 4 3 2 3 2}`}</Formula>

      <p>
        De quel type est cette variable ? Construire le tableau statistique et en déduire le mode. Construire le
        diagramme en bâtonnets des effectifs. Déterminer la médiane, la moyenne, la variance et l’écart type de cette
        variable. Déterminer la fonction de répartition et tracer sa courbe.
      </p>

      <H2>Exercice 3 : le poids de cinquante élèves</H2>

      <p>
        On pèse les <M>{String.raw`n = 50`}</M> élèves d’une classe et on obtient les résultats suivants.
      </p>

      <Formula>{String.raw`\text{43 43 43 47 48 48 48 48 49 49}`}</Formula>
      <Formula>{String.raw`\text{49 50 50 51 51 52 53 53 53 54}`}</Formula>
      <Formula>{String.raw`\text{54 56 56 56 57 59 59 59 62 62}`}</Formula>
      <Formula>{String.raw`\text{63 63 65 65 67 67 68 70 70 70}`}</Formula>
      <Formula>{String.raw`\text{72 72 73 77 77 81 83 86 92 93}`}</Formula>

      <p>
        De quel type est la variable poids ? Construire le tableau statistique en adoptant quatre classes seulement.
        Déterminer la fonction de répartition et tracer sa courbe. Déterminer la médiane directement et par
        interpolation linéaire. Déterminer la classe modale et les centres des classes. En déduire la moyenne, la
        variance et l’écart type de la variable poids.
      </p>

      <H2>Exercice 4 : ancienneté et absences</H2>

      <p>
        On considère un échantillon de <M>{String.raw`n = 10`}</M> fonctionnaires âgés de quarante à cinquante ans dans
        un ministère. Soit <M>{String.raw`X`}</M> le nombre d’années de service et <M>{String.raw`Y`}</M> le nombre de
        jours d’absence pour raison de maladie au cours de l’année précédente.
      </p>

      <Table
        head={['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']}
        rows={[
          ['xi', '2', '14', '16', '8', '13', '20', '24', '7', '5', '11'],
          ['yi', '3', '13', '17', '12', '10', '8', '20', '7', '2', '8'],
        ]}
      />

      <p>
        Déterminer les moyennes de <M>{String.raw`X`}</M> et <M>{String.raw`Y`}</M> et la covariance entre elles.
        Déterminer le coefficient de corrélation et l’interpréter. Déterminer la droite de régression linéaire de{' '}
        <M>{String.raw`Y`}</M> en <M>{String.raw`X`}</M>, tracer le nuage de points et cette droite, et vérifier que la
        droite passe par le point de coordonnées les deux moyennes. Établir, sur la base de ce modèle, le nombre de
        jours d’absence pour un fonctionnaire ayant vingt-deux ans de service. Déterminer la variance résiduelle et le
        coefficient de détermination, puis interpréter.
      </p>

      <H2>Exercice 5 : deux caractères sur cent individus</H2>

      <p>
        On étudie un échantillon de taille <M>{String.raw`n = 100`}</M> sur lequel ont été mesurés deux caractères{' '}
        <M>{String.raw`X`}</M> et <M>{String.raw`Y`}</M>, et on a observé les résultats résumés par le cours dans ses
        tableaux de sommes. L’énoncé complet de cet exercice est donné en diapositives, avec les sommes qui servent au
        calcul de la covariance.
      </p>
    </Page>
  )
}
