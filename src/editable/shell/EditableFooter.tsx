'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, Building2, FileText } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { pagesContent } from '@/editable/content/pages.content'
import { siteLabel, Wordmark } from '@/editable/shell/Wordmark'

const share = (() => {
  const url = encodeURIComponent(SITE_CONFIG.baseUrl)
  return [
    { label: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`, path: 'M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.7-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5ZM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1ZM7.1 20.5H3.5V9h3.6Z' },
    { label: 'Share on Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${url}`, path: 'M14 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5H17V4.3A21 21 0 0 0 14.7 4C12.4 4 10.9 5.4 10.9 8v2.4H8.3v3h2.6V21Z' },
    { label: 'Share on X', href: `https://x.com/intent/post?url=${url}`, path: 'M18.2 2.3h3.3l-7.2 8.2 8.5 11.3h-6.6l-5.2-6.8-6 6.8H1.7l7.7-8.8L1.3 2.3H8l4.7 6.2Zm-1.1 17.5h1.8L7.1 4.1h-2Z' },
  ]
})()

export function EditableFooter() {
  const pathname = usePathname()
  const cta = pagesContent.home.cta
  const showCta = !/^\/(login|signup|create|contact)/.test(pathname)

  return (
    <footer className="sky relative mx-2 mb-2 mt-2 overflow-hidden rounded-3xl sm:mx-3 sm:mb-3 sm:mt-3">
      {showCta ? (
        <div className="px-5 pb-16 pt-20 text-center sm:pb-24 sm:pt-28">
          <h2 className="mx-auto max-w-3xl text-balance text-4xl font-medium leading-[1.15] sm:text-[52px]">
            {cta.title} <em className="text-[var(--slot4-accent)]">{siteLabel}</em> {cta.titleEnd}
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[#3f4a5c]">{cta.description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={cta.primaryCta.href} className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--slot4-accent)] px-7 text-sm font-medium text-white transition-[filter] hover:brightness-90">
              <FileText className="h-4 w-4" /> {cta.primaryCta.label}
            </Link>
            <Link href={cta.secondaryCta.href} className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-7 text-sm font-medium transition-colors hover:text-[var(--slot4-accent)]">
              <Building2 className="h-4 w-4" /> {cta.secondaryCta.label}
            </Link>
          </div>
        </div>
      ) : null}

      <div className={`mx-2 rounded-[20px] bg-white px-6 pt-10 sm:mx-4 sm:px-10 sm:pt-14 ${showCta ? '' : 'mt-10'}`}>
        <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[2.2fr_1fr_1fr_1fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <Wordmark />
            <p className="mt-4 max-w-sm leading-7">{globalContent.footer.description}</p>
            <Link href={globalContent.nav.actions.primary.href} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[var(--slot4-accent)] px-6 text-sm font-medium text-white transition-[filter] hover:brightness-90">
              <ArrowRight className="h-4 w-4" /> {globalContent.nav.actions.primary.label}
            </Link>
          </div>
          {globalContent.footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-medium">{column.title}</h3>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="block py-2 text-sm text-[var(--slot4-muted-text)] transition-colors hover:text-[var(--slot4-accent)]">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h3 className="text-sm font-medium">Share</h3>
            <div className="mt-4 flex gap-2.5">
              {share.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label} className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--slot4-accent-soft)] text-[var(--slot4-accent)] transition-colors hover:bg-[var(--slot4-accent)] hover:text-white">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d={item.path} /></svg>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[var(--editable-border)] py-6 text-xs text-[var(--slot4-muted-text)] sm:flex-row">
          <p>© {new Date().getFullYear()} {siteLabel}. All rights reserved.</p>
          <p>{globalContent.footer.bottomNote}</p>
        </div>
      </div>
      <div className="h-14 sm:h-24" aria-hidden="true" />
    </footer>
  )
}
