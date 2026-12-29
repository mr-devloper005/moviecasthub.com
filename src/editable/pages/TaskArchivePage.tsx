import Link from 'next/link'
import { ArrowUpRight, ChevronDown, Download, FileText, Globe, LayoutGrid, MapPin, Search, UserRound } from 'lucide-react'
import { buildTaskMetadata } from '@/lib/seo'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { buildPostUrl } from '@/lib/task-data'
import { getTaskConfig, type TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { taskPageMetadata } from '@/config/site.content'
import { taskPageVoices, type TaskPageVoice } from '@/editable/content/task-pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { taskThemeStyle } from '@/editable/theme/task-themes'
import { categoryName, toCard } from '@/editable/cards/card-data'
import { ArticleCard, ListingCard } from '@/editable/cards/FeedCards'
import { FeedUnavailable } from '@/editable/components/FeedUnavailable'
import { HOME_ARTICLES, HOME_LISTINGS, loadTaskPage, topCategories, type TaskPage } from '@/editable/content/site-data'
import { CategoryIcon } from '@/editable/sections/category-icons'
import { PageIntro } from '@/editable/sections/PageIntro'
import { tabBarClass, tabClass } from '@/editable/sections/tab-styles'

export const revalidate = 3

export const taskMetadata = (task: TaskKey, path: string) =>
  buildTaskMetadata(task, {
    path,
    title: taskPageMetadata[task]?.title,
    description: taskPageMetadata[task]?.description,
  })

const getContent = (post: SitePost) => post.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
const asText = (value: unknown) => typeof value === 'string' ? value.trim() : ''
const isUrl = (value: string) => value.startsWith('/') || /^https?:\/\//i.test(value)

const getImages = (post: SitePost) => {
  const content = getContent(post)
  const media = Array.isArray(post.media) ? post.media.map((item) => item?.url).filter((url): url is string => typeof url === 'string' && isUrl(url)) : []
  const images = Array.isArray(content.images) ? content.images.filter((url): url is string => typeof url === 'string' && isUrl(url)) : []
  const image = asText(content.image) || asText(content.featuredImage) || asText(content.thumbnail)
  const logo = asText(content.logo)
  return [...media, ...images, ...(isUrl(image) ? [image] : []), ...(isUrl(logo) ? [logo] : [])].filter(Boolean).slice(0, 8)
}

const placeholder = '/placeholder.svg?height=900&width=1200'
const getImage = (post: SitePost) => getImages(post)[0] || placeholder
const getCategory = (post: SitePost, fallback: string) => asText(getContent(post).category) || post.tags?.[0] || fallback
// Reduce any content payload — rich HTML, entity-encoded HTML, or plain text — to a clean
// plain-text card summary. Two tag-strip passes (before + after entity decode) also catch
// entity-encoded markup like &lt;p&gt; so category/archive cards never show raw markup.
const stripHtml = (value: string) => value
  .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/gi, ' ')
  .replace(/&amp;/gi, '&')
  .replace(/&lt;/gi, '<')
  .replace(/&gt;/gi, '>')
  .replace(/&quot;/gi, '"')
  .replace(/&#0?39;|&apos;/gi, "'")
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
const getSummary = (post: SitePost) => stripHtml(post.summary || asText(getContent(post).description) || asText(getContent(post).excerpt) || asText(getContent(post).body))
const getField = (post: SitePost, keys: string[]) => {
  const content = getContent(post)
  for (const key of keys) {
    const value = asText(content[key])
    if (value) return value
  }
  return ''
}
const cleanDomain = (value: string) => value.replace(/^https?:\/\//, '').replace(/\/$/, '')

function pageHref(basePath: string, category: string, page: number) {
  const params = new URLSearchParams()
  if (category && category !== 'all') params.set('category', category)
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return query ? `${basePath}?${query}` : basePath
}

const taskGrid: Record<TaskKey, string> = {
  article: 'grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3',
  listing: 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3',
  classified: 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3',
  image: 'columns-1 gap-5 [column-fill:_balance] sm:columns-2 xl:columns-3',
  sbm: 'grid gap-5 md:grid-cols-2 xl:grid-cols-3',
  pdf: 'grid gap-5 md:grid-cols-2 xl:grid-cols-3',
  profile: 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
}

// Shared premium surface: hairline border, soft radius, smooth lift on hover.
const cardBase = 'group block rounded-[var(--tk-radius)] border border-[var(--tk-line)] bg-[var(--tk-surface)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_32px_72px_rgba(15,23,42,0.14)]'

export async function EditableTaskArchiveRoute({
  task,
  searchParams,
  basePath,
}: {
  task: TaskKey
  searchParams?: Promise<{ category?: string; page?: string }>
  basePath?: string
}) {
  const resolved = (await searchParams) || {}
  const page = Math.max(1, Math.floor(Number(resolved.page) || 1))
  const category = resolved.category ? normalizeCategory(resolved.category) : 'all'
  const taskConfig = getTaskConfig(task)
  const [{ posts, pagination, failed }, recent] = await Promise.all([
    loadTaskPage(task, 24, page, category),
    loadTaskPage(task, task === 'listing' ? HOME_LISTINGS : HOME_ARTICLES),
  ])
  return (
    <TaskArchiveView
      task={task}
      posts={posts}
      pagination={pagination}
      failed={failed}
      category={category}
      tabs={topCategories(recent.posts, 6)}
      basePath={taskConfig?.route || basePath || `/${task}`}
    />
  )
}

export function TaskArchiveView({ task, posts, pagination, category, basePath, tabs = [], failed = false }: { task: TaskKey; posts: SitePost[]; pagination: TaskPage['pagination']; category: string; basePath: string; tabs?: string[]; failed?: boolean }) {
  const voice = taskPageVoices[task] as TaskPageVoice
  const label = getTaskConfig(task)?.label || task
  const page = pagination.page || 1
  const pagerClass = 'inline-flex h-12 items-center rounded-full bg-[var(--slot4-panel-bg)] px-6 font-medium transition-colors hover:bg-[var(--slot4-accent-soft)] hover:text-[var(--slot4-accent)]'
  // Keep the open category visible even when it isn't one of the busiest.
  const visibleTabs = category === 'all' || tabs.includes(category) ? tabs : [category, ...tabs].slice(0, 6)

  return (
    <EditableSiteShell>
      <main style={taskThemeStyle(task)} className="bg-[var(--tk-bg)] text-[var(--tk-text)]">
        <header className="px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
          <PageIntro note={voice.eyebrow} title={voice.headline} accent={voice.accent} description={voice.description} />
        </header>

        <section className="mx-auto max-w-[1304px] px-3 pb-16 sm:px-8 sm:pb-24">
          <div className={tabBarClass}>
            <nav aria-label="Categories" className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
              <Link href={basePath} aria-current={category === 'all' ? 'page' : undefined} className={tabClass(category === 'all')}><LayoutGrid className="h-4 w-4" /> All</Link>
              {visibleTabs.map((slug) => (
                <Link key={slug} href={pageHref(basePath, slug, 1)} aria-current={category === slug ? 'page' : undefined} className={tabClass(category === slug)}>
                  <CategoryIcon slug={slug} className="h-4 w-4" /> {categoryName(slug)}
                </Link>
              ))}
            </nav>
            <form action={basePath} className="flex shrink-0 gap-1.5">
              <div className="relative flex-1">
                <select key={category} name="category" defaultValue={category} aria-label={voice.filterLabel} className="h-12 w-full appearance-none rounded-full bg-white pl-5 pr-11 text-base outline-none sm:text-sm lg:w-[200px]">
                  <option value="all">All categories</option>
                  {CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--tk-muted)]" />
              </div>
              <button className="h-12 rounded-full bg-white px-5 text-sm font-medium transition-colors hover:text-[var(--tk-accent)]">Apply</button>
            </form>
          </div>

          <div className="mt-10">
            {posts.length ? (
              <div className={taskGrid[task]}>
                {posts.map((post, index) => <ArchivePostCard key={post.id || post.slug} post={post} task={task} basePath={basePath} index={index} />)}
              </div>
            ) : failed ? (
              <FeedUnavailable retryHref={pageHref(basePath, category, page)} />
            ) : (
              <div className="rounded-2xl bg-[var(--tk-raised)] px-6 py-16 text-center">
                <Search className="mx-auto h-7 w-7 text-[var(--tk-accent)]" />
                <h2 className="mt-4 text-xl font-medium">Nothing in {category === 'all' ? label.toLowerCase() : categoryName(category)} yet</h2>
                <p className="mt-2 text-sm text-[var(--tk-muted)]">Try another category or go back to everything.</p>
                <Link href={basePath} className="mt-6 inline-flex h-12 items-center rounded-full bg-[var(--tk-accent)] px-7 text-sm font-medium text-white">Show all</Link>
              </div>
            )}
          </div>

          {page > 1 || pagination.hasNextPage ? (
            <nav aria-label="Pages" className="mt-14 flex items-center justify-center gap-3 text-sm">
              {pagination.hasPrevPage ? <Link href={pageHref(basePath, category, page - 1)} className={pagerClass}>Previous</Link> : null}
              <span className="px-3 text-[var(--tk-muted)]">Page {page}</span>
              {pagination.hasNextPage ? <Link href={pageHref(basePath, category, page + 1)} className={pagerClass}>Next</Link> : null}
            </nav>
          ) : null}
        </section>
      </main>
    </EditableSiteShell>
  )
}

function ArchivePostCard({ post, task, basePath, index }: { post: SitePost; task: TaskKey; basePath: string; index: number }) {
  const href = `${basePath}/${post.slug}` || buildPostUrl(task, post.slug)
  if (task === 'listing') return <ListingCard card={toCard(post, 'listing')} />
  if (task === 'classified') return <ClassifiedArchiveCard post={post} href={href} />
  if (task === 'image') return <ImageArchiveCard post={post} href={href} index={index} />
  if (task === 'sbm') return <BookmarkArchiveCard post={post} href={href} index={index} />
  if (task === 'pdf') return <PdfArchiveCard post={post} href={href} />
  if (task === 'profile') return <ProfileArchiveCard post={post} href={href} />
  return <ArticleCard card={toCard(post, 'article')} />
}

function ClassifiedArchiveCard({ post, href }: { post: SitePost; href: string }) {
  const price = getField(post, ['price', 'amount', 'budget'])
  const location = getField(post, ['location', 'address', 'city'])
  const condition = getField(post, ['condition', 'type', 'availability'])
  return (
    <Link href={href} className={`${cardBase} flex flex-col p-6 sm:p-7`}>
      <div className="flex items-start justify-between gap-4">
        <span className="editable-display text-3xl font-semibold tracking-[-0.03em] text-[var(--tk-accent)]">{price || 'Open offer'}</span>
        {condition ? <span className="rounded-full bg-[var(--tk-accent-soft)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--tk-accent)]">{condition}</span> : null}
      </div>
      <h2 className="editable-display mt-5 text-xl font-semibold leading-snug tracking-[-0.02em]">{post.title}</h2>
      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-[var(--tk-muted)]">{getSummary(post)}</p>
      <div className="mt-6 flex items-center justify-between border-t border-[var(--tk-line)] pt-4 text-xs font-medium text-[var(--tk-muted)]">
        <span className="inline-flex items-center gap-1.5">{location ? <><MapPin className="h-3.5 w-3.5" /> {location}</> : 'Details inside'}</span>
        <ArrowUpRight className="h-4 w-4 text-[var(--tk-accent)] transition group-hover:translate-x-0.5" />
      </div>
    </Link>
  )
}

function ImageArchiveCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  const image = getImage(post)
  return (
    <Link href={href} className="group mb-5 block break-inside-avoid overflow-hidden rounded-[var(--tk-radius)] border border-[var(--tk-line)] bg-[var(--tk-surface)] transition duration-300 hover:-translate-y-1">
      <div className={`relative overflow-hidden ${index % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
        <img src={image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.78))] opacity-80 transition group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h2 className="editable-display line-clamp-2 text-lg font-semibold leading-snug tracking-[-0.02em] text-white">{post.title}</h2>
          <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-white/70">View image <ArrowUpRight className="h-3.5 w-3.5" /></span>
        </div>
      </div>
    </Link>
  )
}

function BookmarkArchiveCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  const website = getField(post, ['website', 'url', 'link'])
  return (
    <Link href={href} className={`${cardBase} flex gap-4 p-6`}>
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--tk-accent-soft)] text-[var(--tk-accent)]">
        <Globe className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--tk-muted)]">Saved · {String(index + 1).padStart(2, '0')}</span>
        <h2 className="editable-display mt-1.5 text-lg font-semibold leading-snug tracking-[-0.02em]">{post.title}</h2>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--tk-muted)]">{getSummary(post)}</p>
        {website ? <p className="mt-3 truncate text-xs font-medium text-[var(--tk-accent)]">{cleanDomain(website)}</p> : null}
      </div>
    </Link>
  )
}

function PdfArchiveCard({ post, href }: { post: SitePost; href: string }) {
  const category = getCategory(post, 'Document')
  return (
    <Link href={href} className={`${cardBase} flex flex-col p-6 sm:p-7`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--tk-accent-soft)] text-[var(--tk-accent)]"><FileText className="h-6 w-6" /></div>
        <span className="rounded-full border border-[var(--tk-line)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--tk-muted)]">{category}</span>
      </div>
      <h2 className="editable-display mt-6 text-xl font-semibold leading-snug tracking-[-0.02em]">{post.title}</h2>
      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-[var(--tk-muted)]">{getSummary(post)}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--tk-accent)]">Open document <Download className="h-4 w-4" /></span>
    </Link>
  )
}

function ProfileArchiveCard({ post, href }: { post: SitePost; href: string }) {
  const avatar = getImages(post)[0]
  const role = getField(post, ['role', 'designation', 'company', 'location'])
  return (
    <Link href={href} className={`${cardBase} flex flex-col items-center p-7 text-center`}>
      <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-[var(--tk-line)] bg-[var(--tk-raised)]">
        {avatar ? <img src={avatar} alt="" className="h-full w-full object-cover" /> : <UserRound className="h-10 w-10 text-[var(--tk-muted)]" />}
      </div>
      <h2 className="editable-display mt-5 text-lg font-semibold tracking-[-0.02em]">{post.title}</h2>
      {role ? <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--tk-accent)]">{role}</p> : null}
      <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--tk-muted)]">{getSummary(post)}</p>
    </Link>
  )
}
