import { GeistSans } from 'geist/font/sans'
import './globals.css'

const site = 'https://evan-gribar-portfolio.vercel.app'
const title = 'Evan Gribar | Business & Technology'
const description = 'Evan Gribar is an MIS student interested in product management, technology consulting, and business strategy.'

export const metadata = {
  metadataBase: new URL(site),
  title,
  description,
  alternates: { canonical: '/' },
  icons: { icon: `${process.env.GITHUB_PAGES === '1' ? '/Evan-Gribar-Portfolio' : ''}/favicon.svg` },
  openGraph: {
    type: 'website',
    title,
    description,
    url: '/',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Evan Gribar, Pittsburgh, PA' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
}

export const viewport = { themeColor: '#fafafa' }

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  )
}
