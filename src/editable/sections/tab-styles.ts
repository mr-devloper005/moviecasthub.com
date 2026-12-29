/** Category bar shared by the home page (buttons) and the archives (links). */
export const tabBarClass = 'flex flex-col gap-2 rounded-[28px] bg-[var(--slot4-panel-bg)] p-1.5 lg:flex-row lg:items-center lg:rounded-full'

export const tabClass = (active: boolean) =>
  `inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 text-sm transition-colors ${
    active ? 'bg-[var(--slot4-accent)] font-medium text-white' : 'text-[var(--slot4-muted-text)] hover:text-[var(--slot4-page-text)]'
  }`
