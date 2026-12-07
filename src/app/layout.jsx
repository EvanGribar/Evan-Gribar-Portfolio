import '@ui-sdk/core/layer.css'
import './globals.css'
import localFont from 'next/font/local'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/next'
import { seenScript } from '../lib/entrance.js'
import { profile } from '../content.js'

const title = 'Evan Gribar | Business & Technology'
const description = profile.summary
const social = 'Professional experience in business technology, operations, and strategy.'
const url = profile.url

export const metadata = {
  metadataBase: new URL(url),
  title,
  description,
  // The page as Markdown, for language models and agents (app/llms.txt).
  alternates: { canonical: url, types: { 'text/markdown': '/llms.txt' } },
  authors: [{ name: profile.name, url }],
  openGraph: { title, description: social, type: 'website', url },
  twitter: { card: 'summary_large_image', title, description: social },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fdfdfc' },
    { media: '(prefers-color-scheme: dark)', color: '#111110' },
  ],
}

// Inter, self-hosted. inter-latin.woff2 is the exact file Google Fonts served
// for the latin subset of Inter (opsz 14..32, wght 400..600) in Dec 2026, so
// it renders the same, but the page no longer waits on a stylesheet from
// another origin, and next/font preloads it. It's latin only, like the one
// subset the page ever used. Inter is under the SIL Open Font License.
const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '400 600',
  display: 'swap',
  variable: '--font-inter',
  declarations: [{
    prop: 'unicode-range',
    value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  }],
})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: seenScript }} />
      </head>
      <body>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
