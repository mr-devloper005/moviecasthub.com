import type { ReactNode } from 'react'
import { EditableNavbar } from '@/editable/shell/EditableNavbar'
import { EditableFooter } from '@/editable/shell/EditableFooter'
import { EditablePageMotion } from '@/editable/shell/EditablePageMotion'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'

/** Grey frame, white rounded page panel, sky footer. */
export function EditableSiteShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`editable-site-root ${dc.shell.page} flex min-h-screen flex-col ${className}`}>
      {/* React moves these into <head>. Raise the version when the icon files change. */}
      <link rel="icon" href="/favicon.ico?v=3" sizes="48x48" />
      <link rel="icon" href="/favicon.png?v=3" type="image/png" sizes="512x512" />
      <link rel="apple-touch-icon" href="/apple-icon.png?v=3" />
      <EditableNavbar />
      <div className="mx-2 flex flex-1 flex-col overflow-clip rounded-3xl bg-white sm:mx-3">
        <EditablePageMotion>{children}</EditablePageMotion>
      </div>
      <EditableFooter />
    </div>
  )
}
