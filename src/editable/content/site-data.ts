import { cache } from 'react'
import { fetchSiteFeed, fetchSitePostResult, type SiteFeedPagination, type SitePost } from '@/lib/site-connector'
import { getPostTaskKey } from '@/lib/task-data'
import { isValidCategory, normalizeCategory } from '@/lib/categories'
import type { TaskKey } from '@/lib/site-config'
import { postCategory } from '@/editable/cards/card-data'

/*
  Page-level loaders on top of the locked connector.

  The master panel answers slowly at times and drops out for a second or two
  with a 502. These loaders wait longer and retry, and they report `failed`
  separately from "there are no posts", so an outage never looks like an empty
  site or a deleted post.
*/

const TIMEOUT_MS = 12000
const ATTEMPTS = 3
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const isVisible = (post: SitePost, task: TaskKey) => {
  const status = (post as SitePost & { status?: unknown }).status
  if (typeof status === 'string' && status && status.toUpperCase() !== 'PUBLISHED') return false
  const key = getPostTaskKey(post)
  if (key && key !== task) return false
  const category = postCategory(post)
  return Boolean(post.slug) && (!category || isValidCategory(category))
}

export const HOME_ARTICLES = 60
export const HOME_LISTINGS = 60

export type TaskPage = {
  posts: SitePost[]
  pagination: Pick<SiteFeedPagination, 'page' | 'hasPrevPage' | 'hasNextPage'>
  failed: boolean
}

export const loadTaskPage = cache(async (task: TaskKey, limit: number, page = 1, category = ''): Promise<TaskPage> => {
  const slug = category && category !== 'all' ? normalizeCategory(category) : undefined
  for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
    if (attempt) await wait(500 * attempt)
    const feed = await fetchSiteFeed(limit, { task, category: slug, page, timeoutMs: TIMEOUT_MS })
    if (!feed) continue
    const seen = new Set<string>()
    const posts = (feed.posts || []).filter((post) => {
      if (!isVisible(post, task) || seen.has(post.slug)) return false
      seen.add(post.slug)
      return !slug || postCategory(post) === slug
    })
    return {
      posts,
      pagination: { page, hasPrevPage: page > 1, hasNextPage: Boolean(feed.pagination?.hasNextPage) },
      failed: false,
    }
  }
  return { posts: [], pagination: { page, hasPrevPage: page > 1, hasNextPage: false }, failed: true }
})

export type PostLookup = { post: SitePost | null; failed: boolean }

/** `post: null, failed: false` means the panel confirmed the post is gone. */
export const loadPost = cache(async (task: TaskKey, slug: string): Promise<PostLookup> => {
  for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
    if (attempt) await wait(500 * attempt)
    const { data, status } = await fetchSitePostResult<SitePost>(slug, { fresh: true, task, timeoutMs: TIMEOUT_MS })
    if (data?.post) {
      const key = getPostTaskKey(data.post)
      return { post: !key || key === task ? data.post : null, failed: false }
    }
    if (status === 404 || status === 410) return { post: null, failed: false }
  }
  // Panel unreachable: the cached feed still holds the full text of recent posts.
  const recent = await loadTaskPage(task, task === 'listing' ? HOME_LISTINGS : HOME_ARTICLES)
  const post = recent.posts.find((item) => item.slug === slug) || null
  return { post, failed: !post }
})

/** Categories that actually have recent posts, most used first. */
export const topCategories = (posts: SitePost[], limit = 5) => {
  const counts = new Map<string, number>()
  for (const post of posts) {
    const slug = postCategory(post)
    if (slug) counts.set(slug, (counts.get(slug) || 0) + 1)
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([slug]) => slug)
}

/** Recent posts of the same task, same category first. */
export const loadRelated = async (task: TaskKey, post: SitePost, limit = 3) => {
  const { posts } = await loadTaskPage(task, task === 'listing' ? HOME_LISTINGS : HOME_ARTICLES)
  const others = posts.filter((item) => item.slug !== post.slug)
  const category = postCategory(post)
  const same = others.filter((item) => postCategory(item) === category)
  return [...same, ...others.filter((item) => !same.includes(item))].slice(0, limit)
}
