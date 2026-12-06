import '@ui-sdk/core/web.css'
import '../index.css'
import { SpeedInsights } from '@vercel/speed-insights/next'

const title = 'Evan Gribar | Business & Technology'
const description = 'Evan Gribar is an MIS student interested in product management, technology consulting, and business strategy.'
const social = 'Professional experience in business technology, operations, and strategy.'
const url = 'https://evan-gribar-portfolio.vercel.app/'

export const metadata = {
  metadataBase: new URL(url),
  title,
  description,
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  alternates: { canonical: url },
  openGraph: { title, description: social, type: 'website', url, images: ['/og.png'] },
  twitter: { card: 'summary_large_image', title, description: social, images: ['/og.png'] },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fdfdfc' },
    { media: '(prefers-color-scheme: dark)', color: '#111110' },
  ],
}

// The entrance animation plays once per browser session. This runs before the
// first paint so a return visit never flashes the animation's starting frame.
// Loaded with a link rather than a CSS @import, which only works at the very top
// of a stylesheet and Next.js bundles the ui-sdk styles ahead of ours.
const font = 'https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..600&display=swap'

const seen = "try{if(sessionStorage.getItem('eg-seen'))document.documentElement.classList.add('seen')}catch(e){}"

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: seen }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={font} />
      </head>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
