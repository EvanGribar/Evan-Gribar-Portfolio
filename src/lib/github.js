// A repo's star count from GitHub's public API (no key; 60 requests an hour
// per IP, and the page revalidates every 15 minutes, so that is plenty).
// Returns null if it can't load, and the row then shows its release instead.
export async function fetchStars(repo, signal) {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, { signal, headers: { Accept: 'application/vnd.github+json' } })
    if (!res.ok) return null
    const { stargazers_count: n } = await res.json()
    return typeof n === 'number' ? n : null
  } catch {
    return null
  }
}
