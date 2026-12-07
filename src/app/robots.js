import { profile } from '../content.js'

// Every crawler is welcome, AI crawlers included, and is pointed at the
// sitemap. To keep AI training crawlers out, add a rule such as
// { userAgent: ['GPTBot', 'ClaudeBot', 'Google-Extended'], disallow: '/' }.
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('sitemap.xml', profile.url).href,
  }
}
