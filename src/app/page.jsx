import Home from '../components/Home.jsx'
import { profile, projects } from '../content.js'
import { fetchConditions } from '../lib/weather.js'
import { fetchRepo } from '../lib/github.js'
import { jsonLdScript, profileJsonLd } from '../lib/about.js'

// The page is static, rebuilt in the background at most every 15 minutes
// (Open-Meteo's own update interval), so the weather is in the HTML and
// visitors' browsers don't call Open-Meteo on load. If the fetch fails, the
// header status falls back to fetching in the browser, as it did before.
export const revalidate = 900

export default async function Page() {
  // Weather and the repos load in parallel, so the page waits for the slowest
  // one, not the sum.
  const [conditions, repoEntries] = await Promise.all([
    fetchConditions(profile.coords, profile.timeZone, AbortSignal.timeout(3000)),
    Promise.all(projects.items.map(async (p) => [p.repo, await fetchRepo(p.repo, AbortSignal.timeout(3000))])),
  ])
  const repos = Object.fromEntries(repoEntries)
  return (
    <>
      {/* Who this page is about, for search engines and AI crawlers. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(profileJsonLd()) }} />
      <Home conditions={conditions} repos={repos} />
    </>
  )
}
