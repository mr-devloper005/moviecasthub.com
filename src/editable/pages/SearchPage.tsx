import type { Metadata } from 'next'
import { Search } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import type { SitePost } from '@/lib/site-connector'
import { postCategory, toCard, toPlainText, type CardKind } from '@/editable/cards/card-data'
import { ArticleCard, ListingCard } from '@/editable/cards/FeedCards'
import { FeedUnavailable } from '@/editable/components/FeedUnavailable'
import { pagesContent } from '@/editable/content/pages.content'
import { loadTaskPage } from '@/editable/content/site-data'
import { PageIntro } from '@/editable/sections/PageIntro'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export const revalidate = 3

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/search',
    title: pagesContent.search.metadata.title,
    description: pagesContent.search.metadata.description,
  })
}

// The panel has no search endpoint, so the most recent posts are matched here.
const POOL: Record<CardKind, number> = { article: 300, listing: 100 }
const KINDS: CardKind[] = ['article', 'listing']

const haystack = (post: SitePost) => {
  const content = (post.content && typeof post.content === 'object' ? post.content : {}) as Record<string, unknown>
  return [post.title, post.summary, post.metaDescription, content.description, content.body, content.address, content.location, postCategory(post).replace(/-/g, ' '), (post.tags || []).join(' ')]
    .map(toPlainText).join(' ').toLowerCase()
}

export default async function SearchPage({ searchParams }: { searchParams?: Promise<{ q?: string; category?: string; task?: string }> }) {
  const params = (await searchParams) || {}
  const one = (value: unknown) => (Array.isArray(value) ? String(value[0] || '') : String(value || '')).trim()
  const query = one(params.q)
  const category = one(params.category).toLowerCase()
  const task = KINDS.find((kind) => kind === one(params.task).toLowerCase())
  const kinds = task ? [task] : KINDS
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)

  const pools = await Promise.all(kinds.map(async (kind) => ({ kind, ...(await loadTaskPage(kind, POOL[kind], 1, category)) })))
  const failed = pools.every((pool) => pool.failed)
  const matches = pools
    .flatMap(({ kind, posts }) => posts.map((post) => ({ kind, post })))
    .filter(({ post }) => {
      if (!words.length) return true
      const text = haystack(post)
      return words.every((word) => text.includes(word))
    })
    .sort((a, b) => String(b.post.publishedAt || '').localeCompare(String(a.post.publishedAt || '')))
  // Posts with the words in the title come first.
  const inTitle = ({ post }: { post: SitePost }) => words.every((word) => post.title.toLowerCase().includes(word))
  const results = (words.length ? [...matches.filter(inTitle), ...matches.filter((item) => !inTitle(item))] : matches).slice(0, words.length || category ? 60 : 24)
  const { hero } = pagesContent.search
  const selectClass = 'h-12 w-full rounded-full bg-white px-5 text-base outline-none sm:text-sm'

  return (
    <EditableSiteShell>
      <main>
        <header className="px-5 pb-10 pt-12 sm:px-8 sm:pt-16">
          <PageIntro note={hero.badge} title={hero.title} accent={hero.accent} description={hero.description} />
        </header>
        <section className="mx-auto max-w-[1304px] px-3 pb-16 sm:px-8 sm:pb-24">
          <form action="/search" role="search" className="mx-auto grid max-w-4xl gap-1.5 rounded-[28px] bg-[var(--slot4-panel-bg)] p-1.5 sm:grid-cols-2 lg:grid-cols-[1fr_170px_150px_auto]">
            <label className="flex h-12 items-center gap-3 rounded-full bg-white px-5 sm:col-span-2 lg:col-span-1">
              <Search className="h-4 w-4 shrink-0 text-[var(--slot4-muted-text)]" aria-hidden="true" />
              <input name="q" type="search" defaultValue={query} placeholder={hero.placeholder} aria-label="Search" className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[var(--slot4-muted-text)] sm:text-sm" />
            </label>
            <select name="category" defaultValue={category} aria-label="Category" className={selectClass}>
              <option value="">All categories</option>
              {CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
            <select name="task" defaultValue={task || ''} aria-label="Content type" className={selectClass}>
              <option value="">Everything</option>
              <option value="article">Articles</option>
              <option value="listing">Listings</option>
            </select>
            <button type="submit" className="h-12 rounded-full bg-[var(--slot4-accent)] px-7 text-sm font-medium text-white transition-[filter] hover:brightness-90 sm:col-span-2 lg:col-span-1">Search</button>
          </form>

          {failed ? (
            <div className="mt-12"><FeedUnavailable retryHref={`/search?${new URLSearchParams({ q: query, category, task: task || '' })}`} /></div>
          ) : results.length ? (
            <>
              <h2 className="mt-14 text-2xl font-medium">{query ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query}”` : pagesContent.search.resultsTitle}</h2>
              <div className="mt-7 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {results.map(({ kind, post }) => kind === 'listing'
                  ? <ListingCard key={post.id} card={toCard(post, kind)} />
                  : <ArticleCard key={post.id} card={toCard(post, kind)} />)}
              </div>
            </>
          ) : (
            <div className="mt-12 rounded-2xl bg-[var(--slot4-panel-bg)] px-6 py-16 text-center">
              <h2 className="text-xl font-medium">Nothing found{query ? ` for “${query}”` : ''}</h2>
              <p className="mt-2 text-sm text-[var(--slot4-muted-text)]">Check the spelling, use fewer words or clear the category.</p>
            </div>
          )}
        </section>
      </main>
    </EditableSiteShell>
  )
}
