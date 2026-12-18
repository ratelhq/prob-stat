import type { ReactNode } from 'react'
import { Formula } from '../../lib/math'
import { Tex } from '../../components/Tex'
import type { ExamFigureData } from '../../components/ExamFigure'

/** One answer: the steps in order, the figure when the question asks for one,
    and the result the answer closes on, boxed and alone. */
export type Answer = {
  body: ReactNode
  figure?: ExamFigureData
  result?: { value: string; sentence: string }
}

/** The answers of one paper: one entry per exercise, one per question. */
export type PaperAnswers = Answer[][]

/** A paragraph of the answer, in the sheet's own type. */
export const P = ({ children }: { children: ReactNode }) => <p className="xs-p">{children}</p>

/** A sentence set apart: the reading of a table, or the one caveat an answer
    has to carry. */
export const Note = ({ children }: { children: ReactNode }) => (
  <p className="xs-p xs-note">{children}</p>
)

export const F = Formula

/** Prose with its mathematics inline, `$…$` in the source. */
export const T = Tex

/** A table the answer builds: classes, sums, expected counts. */
export function AnsTable({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <table className="xs-tb xs-tb-a">
      <thead>
        <tr>
          {head.map((h, i) => (
            <th key={i}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
