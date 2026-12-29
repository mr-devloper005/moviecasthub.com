import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { CardData } from '@/editable/cards/card-data'
import { ListingCard } from '@/editable/cards/FeedCards'
import { PageIntro } from '@/editable/sections/PageIntro'
import { pagesContent } from '@/editable/content/pages.content'
import { siteLabel } from '@/editable/shell/Wordmark'

export function EditableHomeHero() {
  const { hero } = pagesContent.home
  return (
    <section className="px-5 pb-12 pt-12 sm:px-8 sm:pb-14 sm:pt-16">
      <PageIntro note={hero.badge} title={`${hero.title[0]} ${siteLabel}'s ${hero.title[1]}`} accent={hero.title[2]} description={hero.description} />
    </section>
  )
}

/** Business listings on the sky panel. */
export function EditableHomeListings({ cards }: { cards: CardData[] }) {
  const { listings } = pagesContent.home
  if (!cards.length) return null
  return (
    <section className="sky mx-2 mb-2 rounded-[20px] px-3 py-14 sm:mx-3 sm:mb-3 sm:px-8 sm:py-20" aria-labelledby="listings-heading">
      <div className="mx-auto max-w-[var(--editable-container)]">
        <div className="mx-auto max-w-2xl px-2 text-center">
          <h2 id="listings-heading" className="text-balance text-3xl font-medium leading-tight sm:text-[44px]">
            {listings.title} <em className="text-[var(--slot4-accent)]">{listings.accent}</em>
          </h2>
          <p className="mt-4 text-[#3f4a5c]">{listings.description}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => <ListingCard key={card.key} card={card} />)}
        </div>
        <div className="mt-10 text-center">
          <Link href="/listing" className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--slot4-accent)] px-7 text-sm font-medium text-white transition-[filter] hover:brightness-90">
            View all listings <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
