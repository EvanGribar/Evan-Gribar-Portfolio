const githubPages = process.env.GITHUB_PAGES === '1'

export default {
  devIndicators: false,
  ...(githubPages && {
    output: 'export',
    basePath: '/Evan-Gribar-Portfolio',
    trailingSlash: true,
  }),
}
