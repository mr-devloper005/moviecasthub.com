import Link from 'next/link'
import { MapPin } from 'lucide-react'
import type { CardData, CardTag } from '@/editable/cards/card-data'
import { PostImage } from '@/editable/cards/PostImage'

// The title link stretches over its whole card, so image, text and title all
// open the post. Tag links sit above it (z-10) and keep their own targets.
const stretched = "after:absolute after:inset-0 after:content-['']"

export function TagRow({ tags, className = '' }: { tags: CardTag[]; className?: string }) {
  if (!tags.length) return null
  return (
    <div className={`flex flex-wrap gap-x-2.5 gap-y-1 ${className}`}>
      {tags.map((tag) => (
        <Link key={tag.label} href={tag.href} className="relative z-10 text-xs font-medium text-[var(--slot4-accent)] hover:underline">
          {tag.label}
        </Link>
      ))}
    </div>
  )
}

export function MetaLine({ card, className = 'text-[var(--slot4-muted-text)]' }: { card: Pick<CardData, 'readMinutes' | 'date'>; className?: string }) {
  const parts = [card.readMinutes ? `${card.readMinutes} min read` : '', card.date].filter(Boolean)
  return parts.length ? <p className={`text-xs ${className}`}>{parts.join(' • ')}</p> : null
}

export function TextRow({ card }: { card: CardData }) {
  return (
    <article className="group relative border-b border-[var(--editable-border)] py-5 first:pt-0 last:border-b-0 last:pb-0">
      <TagRow tags={card.tags} />
      <h3 className="mt-2 line-clamp-2 text-[17px] font-medium leading-snug">
        <Link href={card.href} className={`${stretched} transition-colors group-hover:text-[var(--slot4-accent)]`}>{card.title}</Link>
      </h3>
      <MetaLine card={card} className="mt-2.5 text-[var(--slot4-muted-text)]" />
    </article>
  )
}

export function LeadCard({ card }: { card: CardData }) {
  return (
    <article className="group relative h-full min-h-[420px] overflow-hidden rounded-2xl bg-[#101828] sm:min-h-[520px]">
      <PostImage src={card.image} alt="" eager sizes="(min-width: 1024px) 620px, 100vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(5,10,20,0.85))]" />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
        <h2 className="max-w-xl text-balance text-2xl font-medium leading-tight text-white sm:text-[32px]">
          <Link href={card.href} className={stretched}>{card.title}</Link>
        </h2>
        <MetaLine card={card} className="mt-3 text-white/80" />
      </div>
    </article>
  )
}

export function ArticleCard({ card, sizes = '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw' }: { card: CardData; sizes?: string }) {
  return (
    <article className="group relative min-w-0">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[var(--slot4-media-bg)]">
        <PostImage src={card.image} alt="" sizes={sizes} className="transition-transform duration-700 group-hover:scale-[1.03]" />
      </div>
      <TagRow tags={card.tags} className="mt-4" />
      <h3 className="mt-2 line-clamp-2 text-lg font-medium leading-snug">
        <Link href={card.href} className={`${stretched} transition-colors group-hover:text-[var(--slot4-accent)]`}>{card.title}</Link>
      </h3>
      <MetaLine card={card} className="mt-2.5 text-[var(--slot4-muted-text)]" />
    </article>
  )
}

export function ListingCard({ card }: { card: CardData }) {
  return (
    <article className="group relative flex min-w-0 flex-col rounded-2xl border border-[var(--editable-border)] bg-white p-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[var(--slot4-media-bg)]">
        <PostImage src={card.image} alt="" sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <TagRow tags={card.tags} />
        <h3 className="mt-2 line-clamp-2 text-lg font-medium leading-snug">
          <Link href={card.href} className={`${stretched} transition-colors group-hover:text-[var(--slot4-accent)]`}>{card.title}</Link>
        </h3>
        {card.excerpt ? <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--slot4-muted-text)]">{card.excerpt}</p> : null}
        {card.location ? (
          <p className="mt-auto flex items-center gap-1.5 pt-3 text-xs text-[var(--slot4-muted-text)]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--slot4-accent)]" /> <span className="truncate">{card.location}</span>
          </p>
        ) : null}
      </div>
    </article>
  )
}
