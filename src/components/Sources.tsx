/**
 * Where the page comes from. One card per document: a border with no fill and
 * no shadow, the label set into a real gap in the top border like a legend,
 * and three facts inside, each on its own line - the document and what kind of
 * document it is, the exact pages, and what those pages give this section.
 */
export type SourceItem = {
  /** What kind of document this is: support de cours, TD corrigé, sujet. */
  kind?: string
  /** The file's real name, exactly as it was given to us. */
  name: string
  /** The page range it covers, e.g. « p. 4 à 6 ». */
  pages: string
  /** What those pages provide. */
  covers: string
}

export function Sources({ items, title = 'Sources' }: { items: SourceItem[]; title?: string }) {
  return (
    <section className="mt-14">
      <div className="flex items-baseline justify-between gap-4">
        <p className="eyebrow m-0">{title}</p>
        <p className="m-0 text-[0.72rem] text-faint">
          {items.length > 1 ? `${items.length} documents` : '1 document'}
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {items.map((source, i) => (
          <fieldset key={`${source.name}-${source.pages}`} className="src-card">
            <legend className="src-legend">Source {String(i + 1).padStart(2, '0')}</legend>

            <p className="m-0 flex flex-wrap items-baseline gap-x-2">
              <span className="src-kind">{source.kind ?? 'Document'}</span>
              <span className="font-serif text-[1.02rem] leading-snug text-ink">{source.name}</span>
            </p>

            <p className="m-0 mt-2 font-serif text-[0.92rem] tabular-nums text-accent">{source.pages}</p>

            <p className="m-0 mt-2 text-[0.86rem] leading-relaxed text-soft">{source.covers}</p>
          </fieldset>
        ))}
      </div>
    </section>
  )
}
