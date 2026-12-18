/**
 * A labelled block from the course (definition, theorem, example). The label
 * sits in the margin on desktop, above the text on phone; no box, no fill.
 */
export function Notion({
  label,
  children,
  tone = 'normal',
}: {
  label: string
  children: React.ReactNode
  tone?: 'normal' | 'quiet'
}) {
  return (
    <div className="grid grid-cols-1 gap-x-7 border-t border-line py-5 md:grid-cols-[7.5rem_1fr]">
      <div className={`eyebrow md:pt-1.5 ${tone === 'quiet' ? '' : 'text-accent'}`}>{label}</div>
      <div className="course mt-2 text-[1rem] md:mt-0">{children}</div>
    </div>
  )
}

/** A short list of examples, numbered, with the course's own values. */
export function Examples({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="m-0 list-none p-0">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 py-1.5">
          <span className="mt-[0.15em] shrink-0 font-sans text-[0.78rem] tabular-nums text-faint">{i + 1}.</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  )
}

/** The two questions to ask before any count, shown as a small key. */
export function DecisionKey() {
  const rows = [
    ['L’ordre compte', 'on peut répéter', 'p-uplet', 'n^p'],
    ['L’ordre compte', 'on ne répète pas', 'arrangement', 'A_n^p'],
    ['L’ordre ne compte pas', 'on ne répète pas', 'combinaison', 'C_n^p'],
  ]
  return (
    <div className="mt-6 border-t border-line">
      {rows.map(([ordre, repetition, nom]) => (
        <div
          key={nom}
          className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-line py-3.5 text-[0.92rem] md:grid-cols-[1fr_1fr_9rem]"
        >
          <span className="text-soft">{ordre}</span>
          <span className="text-faint">{repetition}</span>
          <span className="font-serif text-ink md:text-right">{nom}</span>
        </div>
      ))}
    </div>
  )
}
