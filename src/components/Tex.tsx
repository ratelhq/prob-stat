import { M } from '../lib/math'

/** A sentence with its mathematics inline: `$…$` in the source, KaTeX on the
    page. Used for the exam papers, transcribed as the deck writes them. */
export function Tex({ children }: { children: string }) {
  return (
    <>
      {children.split('$').map((part, i) =>
        i % 2 ? <M key={i}>{part}</M> : <span key={i}>{part}</span>,
      )}
    </>
  )
}
