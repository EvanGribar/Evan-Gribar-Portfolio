import { profile } from '../content.js'

export default function sitemap() {
  return [
    { url: profile.url, changeFrequency: 'monthly', priority: 1 },
    { url: new URL('llms.txt', profile.url).href, changeFrequency: 'monthly', priority: 0.5 },
  ]
}
