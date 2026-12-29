import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'

/** "moviecasthub.com" reads as "Moviecasthub" in the interface. */
export const siteLabel = (() => {
  const base = SITE_CONFIG.name.replace(/\.[a-z]{2,}$/i, '')
  return base.charAt(0).toUpperCase() + base.slice(1)
})()

export function Wordmark() {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center gap-2" aria-label={`${siteLabel} home`}>
      {/* Same artwork as public/favicon.ico, favicon.png and apple-icon.png. */}
      <svg viewBox="0 0 32 32" className="h-8 w-8 rounded-[7px]" aria-hidden="true">
        <path d="M0 0h32v32H0Z" fill="#176ff2" />
        <path d="M0 0h32v9.5H0Z" fill="#0b3f96" />
        <path d="M3 0h6L4.5 9.5h-6ZM15 0h6l-4.5 9.5h-6ZM27 0h6l-4.5 9.5h-6Z" fill="#fff" />
        <path d="M8.5 26V15l7.5 7.5 7.5-7.5v11" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-lg font-semibold tracking-tight">{siteLabel}</span>
    </Link>
  )
}
