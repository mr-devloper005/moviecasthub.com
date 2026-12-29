import { Inter } from 'next/font/google'

// Self-hosted by Next at build time: the site's Content-Security-Policy blocks
// stylesheets from fonts.googleapis.com, so a CSS @import never loads.
export const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-inter',
})
