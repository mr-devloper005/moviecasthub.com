import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { PageIntro } from '@/editable/sections/PageIntro'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export default function ContactPage() {
  const { contact } = pagesContent
  return (
    <EditableSiteShell>
      <main className="px-3 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
        <PageIntro note={contact.eyebrow} title={contact.title} accent={contact.accent} description={contact.description} />
        <div className="mx-auto mt-12 max-w-2xl">
          <h2 className="sr-only">{contact.formTitle}</h2>
          <EditableContactLeadForm />
        </div>
      </main>
    </EditableSiteShell>
  )
}
