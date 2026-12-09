// A repo's star count and latest release tag from GitHub's public API (no key;
// 60 requests an hour per IP, and the page revalidates every 15 minutes, so
// two calls per repo is plenty). The two calls run in parallel, and either
// can be null if it can't load (or the repo has no release yet): the row then
// falls back to the version written in content.js.
async function get(path, signal) {
  try {
    const res = await fetch(`https://api.github.com/${path}`, { signal, headers: { Accept: 'application/vnd.github+json' } })
    return res.ok ? await res.json() : null
  } catch {
    return null
  }
}

export async function fetchRepo(repo, signal) {
  const [info, release] = await Promise.all([
    get(`repos/${repo}`, signal),
    get(`repos/${repo}/releases/latest`, signal),
  ])
  return {
    stars: typeof info?.stargazers_count === 'number' ? info.stargazers_count : null,
    version: typeof release?.tag_name === 'string' ? release.tag_name : null,
  }
}
