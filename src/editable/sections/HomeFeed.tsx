'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, LayoutGrid, Search } from 'lucide-react'
import type { CardData } from '@/editable/cards/card-data'
import { ArticleCard, LeadCard, TextRow } from '@/editable/cards/FeedCards'
import { CategoryIcon } from '@/editable/sections/category-icons'
import { tabClass, tabBarClass } from '@/editable/sections/tab-styles'

const STEP = 12

export function HomeFeed({ cards, categories }: { cards: CardData[]; categories: Array<{ slug: string; name: string }> }) {
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const [shown, setShown] = useState(STEP)

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return cards.filter(
      (card) =>
        (!category || card.category === category) &&
        (!needle || `${card.title} ${card.keywords} ${card.category} ${card.excerpt}`.toLowerCase().includes(needle)),
    )
  }, [cards, category, query])

  // Lead image in the middle, two image cards on the right, five headlines on the left.
  const [lead, ...others] = results
  const side = others.slice(0, 2)
  const list = others.slice(2, 7)
  const rest = others.slice(7)
  const active = categories.find((item) => item.slug === category)
  const choose = (slug: string) => {
    setCategory(slug)
    setShown(STEP)
  }

  return (
    <>
      <div className={tabBarClass}>
        <div role="group" aria-label="Filter articles by category" className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
          <button type="button" aria-pressed={!category} onClick={() => choose('')} className={tabClass(!category)}>
            <LayoutGrid className="h-4 w-4" aria-hidden="true" /> All
          </button>
          {categories.map((item) => (
            <button key={item.slug} type="button" aria-pressed={category === item.slug} onClick={() => choose(item.slug)} className={tabClass(category === item.slug)}>
              <CategoryIcon slug={item.slug} className="h-4 w-4" /> {item.name}
            </button>
          ))}
        </div>
        <form action="/search" role="search" className="flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-white px-5 lg:w-[280px]">
          <Search className="h-4 w-4 shrink-0 text-[var(--slot4-muted-text)]" aria-hidden="true" />
          <input
            name="q"
            type="search"
            value={query}
            onChange={(event) => { setQuery(event.target.value); setShown(STEP) }}
            placeholder="Search articles"
            aria-label="Search articles"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[var(--slot4-muted-text)] sm:text-sm"
          />
        </form>
      </div>
      <p className="sr-only" aria-live="polite">{results.length} articles shown</p>

      {lead ? (
        <div className={`mt-8 grid gap-8 lg:mt-10 lg:gap-6 ${list.length ? 'lg:grid-cols-[250px_minmax(0,1fr)_290px]' : side.length ? 'lg:grid-cols-[minmax(0,1fr)_290px]' : ''}`}>
          {list.length ? <div className="order-3 lg:order-1">{list.map((card) => <TextRow key={card.key} card={card} />)}</div> : null}
          <div className="order-1 lg:order-2"><LeadCard card={lead} /></div>
          {side.length ? (
            <div className="order-2 grid content-start gap-8 sm:grid-cols-2 lg:order-3 lg:grid-cols-1">
              {side.map((card) => <ArticleCard key={card.key} card={card} sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw" />)}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl bg-[var(--slot4-panel-bg)] px-6 py-16 text-center">
          <p className="text-xl font-medium">No recent articles match “{query}”.</p>
          <p className="mt-2 text-sm text-[var(--slot4-muted-text)]">This box filters the latest articles. You can also search everything.</p>
          <Link href={`/search?q=${encodeURIComponent(query)}`} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[var(--slot4-accent)] px-6 text-sm font-medium text-white">
            Search the whole site <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {rest.length ? (
        <section className="mt-16 sm:mt-24" aria-labelledby="latest-heading">
          <div className="flex items-end justify-between gap-4">
            <h2 id="latest-heading" className="text-3xl font-medium sm:text-4xl">{active ? active.name : 'More to'} <em className="text-[var(--slot4-accent)]">{active ? 'articles.' : 'read.'}</em></h2>
            <Link href={category ? `/article?category=${category}` : '/article'} className="inline-flex shrink-0 items-center gap-1.5 py-2 text-sm font-medium text-[var(--slot4-accent)] hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.slice(0, shown).map((card) => <ArticleCard key={card.key} card={card} />)}
          </div>
          {rest.length > shown ? (
            <div className="mt-12 text-center">
              <button type="button" onClick={() => setShown((value) => value + STEP)} className="h-12 rounded-full bg-[var(--slot4-panel-bg)] px-7 text-sm font-medium transition-colors hover:bg-[var(--slot4-accent-soft)] hover:text-[var(--slot4-accent)]">
                Show more articles
              </button>
            </div>
          ) : null}
        </section>
      ) : null}
    </>
  )
}
