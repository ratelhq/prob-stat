/** The video for each section, from his list. A section without an honest
 *  video has no entry and shows no bar. Titles and channels were read from
 *  each video itself; YouTube returned no reliable duration for any of them,
 *  so the bar shows the channel and not a length I could not check. */
export type Video = { id: string; title: string; channel: string }

export const videos: Record<string, Video> = {
  '1.1': { id: '8rkD_A_8EsQ', title: 'S2 : Probabilité — Arrangement, Permutation, Combinaison', channel: 'koulyati' },
  '1.2': { id: 'D8rF_uGcQWs', title: 'Les bases des probabilités : événements et expériences aléatoires', channel: 'Easy Peasy Maths' },
  '1.3': { id: 'RcOKs9_iJrE', title: 'EP2 — Généralités sur la théorie des ensembles', channel: 'corso4u' },
  '1.4': { id: 'czG2CrzsUwo', title: 'EP6 — La probabilité simple ou probabilité élémentaire', channel: 'corso4u' },
  '1.5': { id: 'wyZd-uQvJ7Q', title: 'Probabilités : variable aléatoire discrète (partie 3, EP01)', channel: 'Ishaq Ghanem' },
  '1.6': { id: 'QZkmjasbsFk', title: 'EP5 — Exercices sur l’analyse combinatoire', channel: 'corso4u' },
  '2.1': { id: '0e1FlnZ72LQ', title: 'Statistique descriptive S1 — Introduction', channel: 'Café éco' },
  '2.2': { id: '1MqP2WhsmrQ', title: 'Statistiques descriptives : calcul de la moyenne', channel: 'L’Économie-Gestion Simplement' },
  '2.3': { id: 'tBp6WTtQNZ8', title: 'Covariance, coefficient de corrélation et droite de régression', channel: 'Économie à la Loupe' },
  '2.4': { id: '1X0E_vFGRo4', title: 'TD1 — Statistiques descriptives : représentations graphiques', channel: 'Café éco' },
  '3.1': { id: 'Wy7ZdsGDre4', title: 'EP8 — La distribution d’échantillonnage', channel: 'corso4u' },
  '3.2': { id: '1Sj4__ZEtEo', title: 'EP10 — Estimation ponctuelle', channel: 'corso4u' },
  '3.3': { id: 'PEnoz60dqqo', title: 'EP11 — Exercices sur l’estimation ponctuelle', channel: 'corso4u' },
  '4.1': { id: 'TrTqQTj78tw', title: 'EP14 — Introduction aux tests d’hypothèses', channel: 'corso4u' },
  '4.2': { id: 'u7Gr_AEbEkE', title: 'Tests d’hypothèses de la moyenne', channel: 'koulyati' },
  '4.3': { id: 'OlA_6l4NXyo', title: 'Test d’indépendance du khi² — cours', channel: 'Yann SoukiProf' },
  '4.4': { id: 'St6pdgbgVTk', title: 'Test de conformité et d’homogénéité du khi² — cours', channel: 'Yann SoukiProf' },
  '4.6': { id: '8xxTGBL0xT4', title: 'EP17 — Exercices corrigés sur les tests d’hypothèses', channel: 'corso4u' },
  '4.7': { id: 'wu88RQlsGOU', title: 'Statistiques descriptives et calculs de probabilités', channel: 'Z classroom' },
}


/** The exercises that have a video, by the exercise's own number. Every other
 *  exercise has none, and shows no bar. */
export const exerciseVideos: Record<number, Video> = {
  4: { id: 'RMe6jiY3X24', title: 'Exercice sur l’indépendance des événements', channel: 'Café éco' },
  13: {
    id: 'Exi26eqG2Tk',
    title: 'Distribution d’échantillonnage de la moyenne — exercice',
    channel: 'Karim Economiste',
  },
  14: {
    id: '9UH03ByTLKY',
    title: 'Corrigé : distribution d’échantillonnage (exercice 5, TD 3)',
    channel: 'Abdel Aziz El Jh',
  },
  26: { id: 'B967uBCugCY', title: 'Test d’hypothèses pour comparer deux proportions', channel: 'KhanAcademyFrancophone' },
  27: { id: 'WJ7fCGknhzE', title: 'Tests de comparaison de deux moyennes', channel: 'Nath&matiques' },
  32: { id: 'B967uBCugCY', title: 'Test d’hypothèses pour comparer deux proportions', channel: 'KhanAcademyFrancophone' },
  33: { id: 'WJ7fCGknhzE', title: 'Tests de comparaison de deux moyennes', channel: 'Nath&matiques' },
}
