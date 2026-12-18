import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="mx-auto w-full max-w-page px-6 pt-[76px] pb-[160px] md:px-8">
      <div className="max-w-prose py-24">
        <p className="eyebrow m-0">Page introuvable</p>
        <h1 className="mt-3 font-serif text-[1.8rem] leading-tight md:text-[2.2rem]">Cette page n’existe pas.</h1>
        <p className="course mt-4 text-soft">
          Le site est en construction : les sections qui ne sont pas encore rédigées n’ont pas de page.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 border-b border-line pb-1 text-[0.85rem] no-underline transition-colors hover:border-ink hover:text-ink"
        >
          Revenir au cours
        </Link>
      </div>
    </div>
  )
}
