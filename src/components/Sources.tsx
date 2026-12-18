/**
 * Where the page comes from: the source document's own name, the pages it
 * covers, and what those pages give this section. Numbered, on a hairline,
 * set in the site's own type rather than dropped to a grey footnote.
 */
export type SourceItem = {
  /** The file's real name, exactly as it was given to us. */
  name: string
  /** The page range it covers, e.g. « p. 4 à 6 ». */
  pages: string
  /** What those pages provide. */
  covers: string
}

export function Sources({ items, title = 'Sources' }: { items: SourceItem[]; title?: string }) {
  return (
    <section className="mt-14 border-t border-line pt-6">
      <div className="flex items-baseline justify-between gap-4">
        <p className="eyebrow m-0">{title}</p>
        <p className="m-0 text-[0.72rem] text-faint">
          {items.length > 1 ? `${items.length} documents` : '1 document'}
        </p>
      </div>
      <ol className="mt-4 list-none p-0">
        {items.map((source, i) => (
          <li
            key={`${source.name}-${source.pages}`}
            className="grid grid-cols-[2rem_1fr] items-baseline gap-x-4 border-b border-line py-4 last:border-b-0 last:pb-0"
          >
            <span className="font-serif text-[0.82rem] tabular-nums text-accent">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <p className="m-0 font-serif text-[1.02rem] leading-snug">{source.name}</p>
              <p className="m-0 mt-1.5 text-[0.82rem] leading-relaxed text-soft">
                <span className="text-ink">{source.pages}</span>
                <span className="text-faint"> · </span>
                {source.covers}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
