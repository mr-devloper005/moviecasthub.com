import Link from 'next/link'
import { CloudOff } from 'lucide-react'

/** Shown when the content service cannot be reached, as opposed to having no posts. */
export function FeedUnavailable({ retryHref, title = 'Posts can’t be loaded right now.' }: { retryHref: string; title?: string }) {
  return (
    <div className="rounded-2xl bg-[var(--slot4-panel-bg)] px-6 py-16 text-center">
      <CloudOff className="mx-auto h-8 w-8 text-[var(--slot4-accent)]" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-medium">{title}</h2>
      <p className="mt-2 text-sm text-[var(--slot4-muted-text)]">The content service isn’t responding. It usually recovers within a minute.</p>
      <Link href={retryHref} prefetch={false} className="mt-6 inline-flex h-12 items-center rounded-full bg-[var(--slot4-accent)] px-7 text-sm font-medium text-white">Try again</Link>
    </div>
  )
}
