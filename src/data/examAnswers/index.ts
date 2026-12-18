import type { PaperAnswers } from './ui'
import { p2018_2019 } from './p2018-2019'
import { p2016_2017_normale } from './p2016-2017-normale'
import { p2016_2017_rattrapage } from './p2016-2017-rattrapage'
import { p2017_2018_normale } from './p2017-2018-normale'
import { p2017_2018_rattrapage } from './p2017-2018-rattrapage'

/** The written answers, one entry per paper, keyed by year and session. */
const byPaper: Record<string, PaperAnswers> = {
  '2018-2019-Normale': p2018_2019,
  '2016-2017-Normale': p2016_2017_normale,
  '2016-2017-Rattrapage': p2016_2017_rattrapage,
  '2017-2018-Normale': p2017_2018_normale,
  '2017-2018-Rattrapage': p2017_2018_rattrapage,
}

export function answersOf(paper: { year: string; session: string }): PaperAnswers | undefined {
  return byPaper[`${paper.year}-${paper.session}`]
}
