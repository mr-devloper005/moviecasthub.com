'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, Menu, Search, X } from 'lucide-react'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { Wordmark } from '@/editable/shell/Wordmark'
import { globalContent } from '@/editable/content/global.content'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`))
  const links = globalContent.nav.primaryLinks
  const cta = globalContent.nav.actions.primary

  return (
    <header className="sticky top-0 z-50 bg-[var(--editable-nav-bg)]" onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}>
      <div className="mx-auto grid h-[72px] max-w-[1320px] grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <Wordmark />

        <nav aria-label="Main" className="hidden items-center rounded-full bg-white px-2 lg:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`px-4 py-3 text-sm transition-colors ${isActive(item.href) ? 'font-medium text-[var(--slot4-page-text)]' : 'text-[var(--slot4-muted-text)] hover:text-[var(--slot4-page-text)]'}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <Link href="/search" aria-label="Search" className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white">
            <Search className="h-[18px] w-[18px]" />
          </Link>
          {session ? (
            <button type="button" onClick={logout} className="hidden h-11 px-3 text-sm text-[var(--slot4-muted-text)] hover:text-[var(--slot4-page-text)] sm:block">Log out</button>
          ) : (
            <Link href="/login" className="hidden h-11 items-center px-3 text-sm text-[var(--slot4-muted-text)] hover:text-[var(--slot4-page-text)] sm:flex">Log in</Link>
          )}
          <Link href={cta.href} className="hidden h-11 items-center gap-2 rounded-full bg-[var(--slot4-accent)] px-6 text-sm font-medium text-white transition-[filter] hover:brightness-90 sm:inline-flex">
            <ArrowRight className="h-4 w-4" /> {cta.label}
          </Link>
          <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className="flex h-11 w-11 items-center justify-center rounded-full bg-white lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-menu" aria-label="Mobile" className="absolute inset-x-2 top-[68px] rounded-3xl bg-white p-3 shadow-[0_24px_60px_rgba(15,40,90,0.18)] lg:hidden">
          {links.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={isActive(item.href) ? 'page' : undefined} className={`block rounded-2xl px-4 py-3 ${isActive(item.href) ? 'bg-[var(--slot4-accent-soft)] font-medium text-[var(--slot4-accent)]' : ''}`}>
              {item.label}
            </Link>
          ))}
          {session ? (
            <button type="button" onClick={() => { logout(); setOpen(false) }} className="block w-full rounded-2xl px-4 py-3 text-left">Log out</button>
          ) : (
            <Link href="/login" onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3">Log in</Link>
          )}
          <Link href={cta.href} onClick={() => setOpen(false)} className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--slot4-accent)] font-medium text-white">
            <ArrowRight className="h-4 w-4" /> {cta.label}
          </Link>
        </nav>
      ) : null}
    </header>
  )
}
