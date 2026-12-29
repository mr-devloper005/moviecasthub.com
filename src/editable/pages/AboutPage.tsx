import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { pagesContent } from '@/editable/content/pages.content'
import { PageIntro } from '@/editable/sections/PageIntro'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export default function AboutPage() {
  const { about } = pagesContent
  return (
    <EditableSiteShell>
      <main className="px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
        <PageIntro note={about.badge} title={about.title} accent={about.accent} description={about.description} />
        <div className="mx-auto mt-14 grid max-w-4xl gap-6 text-lg leading-8 md:grid-cols-2 md:gap-12">
          {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="mx-auto mt-16 grid max-w-[var(--editable-container)] gap-4 md:grid-cols-3">
          {about.values.map((value) => (
            <Link key={value.title} href={value.href} className="group flex flex-col rounded-2xl bg-[var(--slot4-panel-bg)] p-7 transition-colors hover:bg-[var(--slot4-accent-soft)]">
              <h2 className="text-2xl font-medium">{value.title}</h2>
              <p className="mt-2 leading-7 text-[var(--slot4-muted-text)]">{value.description}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--slot4-accent)]">{value.action} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </main>
    </EditableSiteShell>
  )
}
