// Next.js sends the icons and the social image with max-age=0, so browsers
// check them again on every visit. They rarely change, and the page links
// them with a content hash, so browsers may keep them for a day and refresh
// them in the background for a week after that.
const assets = ['/icon.svg', '/apple-icon.png', '/opengraph-image.png', '/favicon.ico']

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return assets.map((source) => ({
      source,
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    }))
  },
}

export default nextConfig
