import type { Metadata } from 'next'
import { SchemaJsonLd } from '@/components/seo/schema-jsonld'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildPageMetadata } from '@/lib/seo'
import { Ads } from '@/lib/ads'
import { categoryName, toCard } from '@/editable/cards/card-data'
import { FeedUnavailable } from '@/editable/components/FeedUnavailable'
import { pagesContent } from '@/editable/content/pages.content'
import { HOME_ARTICLES, HOME_LISTINGS, loadTaskPage, topCategories } from '@/editable/content/site-data'
import { HomeFeed } from '@/editable/sections/HomeFeed'
import { EditableHomeHero, EditableHomeListings } from '@/editable/sections/HomeSections'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export const revalidate = 300

const HOME_LISTING_CARDS = 9

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/',
    title: pagesContent.home.metadata.title,
    description: pagesContent.home.metadata.description,
    openGraphTitle: pagesContent.home.metadata.openGraphTitle,
    openGraphDescription: pagesContent.home.metadata.openGraphDescription,
    image: SITE_CONFIG.defaultOgImage,
    keywords: [...pagesContent.home.metadata.keywords],
  })
}

export default async function HomePage() {
  const [articles, listings] = await Promise.all([
    loadTaskPage('article', HOME_ARTICLES),
    loadTaskPage('listing', HOME_LISTINGS),
  ])

  const baseUrl = SITE_CONFIG.baseUrl.replace(/\/$/, '')
  const categories = topCategories(articles.posts).map((slug) => ({ slug, name: categoryName(slug) }))

  return (
    <EditableSiteShell>
      <main>
        <SchemaJsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_CONFIG.name,
            url: baseUrl,
            potentialAction: {
              '@type': 'SearchAction',
              target: `${baseUrl}/search?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          }}
        />

        <EditableHomeHero />

        <div className="mx-auto max-w-[1304px] px-3 pb-16 sm:px-8 sm:pb-24">
          {articles.posts.length ? (
            <HomeFeed cards={articles.posts.map((post) => toCard(post, 'article'))} categories={categories} />
          ) : (
            <FeedUnavailable retryHref="/" title="Articles can’t be loaded right now." />
          )}
        </div>

        <Ads slot="header" showLabel eager className="mx-auto mb-10 w-full px-4" />

        <EditableHomeListings cards={listings.posts.slice(0, HOME_LISTING_CARDS).map((post) => toCard(post, 'listing'))} />

        <Ads slot="sidebar" showLabel className="mx-auto my-10 w-full px-4" />
      </main>
    </EditableSiteShell>
  )
}
