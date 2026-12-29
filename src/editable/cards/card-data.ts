import type { SitePost } from '@/lib/site-connector'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'

export type CardKind = 'article' | 'listing'

export type CardTag = { label: string; href: string }

/** The small, serialisable slice of a post that cards need (safe to send to the client). */
export type CardData = {
  key: string
  kind: CardKind
  href: string
  title: string
  image: string
  excerpt: string
  category: string
  tags: CardTag[]
  /** Raw keywords, used for on-page filtering. */
  keywords: string
  date: string
  readMinutes: number
  location: string
}

const contentOf = (post: SitePost) =>
  post.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
const isUrl = (value: unknown): value is string =>
  typeof value === 'string' && (value.startsWith('/') || /^https?:\/\//i.test(value))

export const toPlainText = (value: unknown) => {
  if (typeof value !== 'string') return ''
  return value
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/&amp;/gi, '&')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export const postImages = (post: SitePost) => {
  const content = contentOf(post)
  const media = Array.isArray(post.media) ? post.media.map((item) => item?.url) : []
  const images = Array.isArray(content.images) ? content.images : []
  const single = [content.image, content.featuredImage, content.thumbnail, content.logo]
  return Array.from(new Set([...media, ...images, ...single].filter(isUrl)))
}

export const postCategory = (post: SitePost) => {
  const value = text(contentOf(post).category)
  return value ? normalizeCategory(value) : ''
}

export const categoryName = (slug: string) =>
  CATEGORY_OPTIONS.find((item) => item.slug === slug)?.name || slug.replace(/-/g, ' ')

/** Real publish date from the panel, formatted in UTC so server and client agree. */
export const postDate = (post: SitePost) => {
  const parsed = new Date(post.publishedAt || post.createdAt || '')
  if (Number.isNaN(parsed.getTime())) return ''
  return parsed.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

/** Minutes to read: the panel's own value, else from the body length. 0 when neither is sent. */
export const postReadMinutes = (post: SitePost) => {
  const content = contentOf(post)
  const given = parseInt(text(content.readingTime), 10)
  if (given > 0) return given
  const body = toPlainText(content.body)
  return body ? Math.max(1, Math.round(body.split(' ').length / 200)) : 0
}

export const postExcerpt = (post: SitePost, limit = 150) => {
  const content = contentOf(post)
  const clean =
    toPlainText(post.summary) ||
    toPlainText(content.excerpt) ||
    toPlainText(content.description) ||
    toPlainText(content.body) ||
    toPlainText(post.metaDescription)
  return clean.length > limit ? `${clean.slice(0, limit).replace(/\s+\S*$/, '')}…` : clean
}

const hashtag = (value: string) => `#${value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '')}`
const MAX_TAG = 20

export const postTags = (post: SitePost, kind: CardKind): CardTag[] => {
  const category = postCategory(post)
  const tags: CardTag[] = category ? [{ label: hashtag(category), href: `/${kind}?category=${encodeURIComponent(category)}` }] : []
  for (const raw of post.tags || []) {
    const label = typeof raw === 'string' ? hashtag(raw) : '#'
    // Panel tags are often whole search phrases; only short ones read as hashtags.
    if (label.length < 3 || label.length > MAX_TAG || tags.some((tag) => tag.label === label)) continue
    tags.push({ label, href: `/search?q=${encodeURIComponent(raw)}` })
  }
  return tags.slice(0, 3)
}

export const toCard = (post: SitePost, kind: CardKind): CardData => {
  const content = contentOf(post)
  return {
    key: post.id || post.slug,
    kind,
    href: `/${kind}/${encodeURIComponent(post.slug)}`,
    title: toPlainText(post.title),
    image: postImages(post)[0] || '',
    excerpt: postExcerpt(post),
    category: postCategory(post),
    tags: postTags(post, kind),
    keywords: (post.tags || []).join(' '),
    date: postDate(post),
    readMinutes: kind === 'article' ? postReadMinutes(post) : 0,
    location: text(content.location) || text(content.city) || text(content.address),
  }
}
