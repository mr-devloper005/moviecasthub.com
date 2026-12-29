import type { ReactNode } from 'react'
import { Newspaper } from 'lucide-react'

/** Centred page opening: small line, headline with a blue italic ending, one sentence. */
export function PageIntro({ note, title, accent, description, children }: { note?: string; title: string; accent?: string; description?: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl text-center">
      {note ? (
        <p className="inline-flex items-center gap-2.5 text-sm text-[var(--slot4-muted-text)]">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--slot4-accent-soft)] text-[var(--slot4-accent)]"><Newspaper className="h-3.5 w-3.5" aria-hidden="true" /></span>
          {note}
        </p>
      ) : null}
      <h1 className="mt-4 text-balance text-4xl font-medium leading-[1.12] sm:text-5xl lg:text-[54px]">
        {title} {accent ? <em className="text-[var(--slot4-accent)]">{accent}</em> : null}
      </h1>
      {description ? <p className="mx-auto mt-5 max-w-xl text-pretty leading-7 text-[var(--slot4-muted-text)]">{description}</p> : null}
      {children}
    </div>
  )
}
