// Machine-readable versions of the copy in content.js, for search engines,
// AI crawlers and agents: the JSON-LD in the page and /llms.txt. Both are
// built from content.js, so they never drift from what the page says.
import { profile, work, education, projects, elsewhere } from '../content.js'
import { callsign } from '../callsign.js'

const current = (item) => /present/i.test(item.when ?? '')
const [city, region] = profile.location.split(',').map((part) => part.trim())
const links = elsewhere.filter((item) => item.href.startsWith('http'))
const email = elsewhere.find((item) => item.href.startsWith('mailto:'))

// schema.org ProfilePage about a Person: https://schema.org/ProfilePage
export function profileJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: profile.url,
    mainEntity: {
      '@type': 'Person',
      name: profile.name,
      url: profile.url,
      description: profile.summary,
      ...(email ? { email: email.href } : {}),
      address: { '@type': 'PostalAddress', addressLocality: city, addressRegion: region, addressCountry: 'US' },
      affiliation: education.map((item) => ({ '@type': 'CollegeOrUniversity', name: item.name })),
      worksFor: work.filter(current).map((item) => ({ '@type': 'Organization', name: item.name })),
      sameAs: links.map((item) => item.href),
    },
  }
}

// JSON for a <script type="application/ld+json">, with < escaped so the copy
// can never close the script tag.
export function jsonLdScript(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

const entries = (items) => items.map((item) => [
  `### ${item.name}, ${item.note}${item.when ? ` (${item.when})` : ''}`,
  '',
  ...item.detail.flatMap((text) => [text, '']),
].join('\n')).join('\n')

// The page as Markdown, following https://llmstxt.org: a title, a one-line
// summary, then the details that sit behind the page's expanding rows.
export function llmsTxt() {
  return [
    `# ${profile.name}`,
    '',
    `> ${profile.intro}`,
    '',
    `Based in ${profile.location}. Website: ${profile.url}`,
    '',
    '## About',
    '',
    ...profile.more.flatMap((text) => [text, '']),
    '## Work',
    '',
    entries(work),
    '## Education',
    '',
    entries(education),
    '## Projects',
    '',
    ...projects.items.map((item) => `- [${item.name}](${new URL(item.href, profile.url).href}): ${item.summary} Source: ${callsign.repo}`),
    '',
    `## Callsign, in plain language (${new URL(callsign.path, profile.url).href})`,
    '',
    callsign.intro,
    '',
    ...callsign.sections.flatMap((section) => [
      `### ${section.label}`, '',
      ...section.text.flatMap((text) => [text, '']),
      ...(section.code ? ['```', ...section.code.lines, '```', ''] : []),
      ...(section.after ?? []).flatMap((text) => [text, '']),
    ]),
    `${callsign.closing.before}${callsign.closing.link} (${callsign.repo})${callsign.closing.after}`,
    '',
    `Footnote: ${callsign.footnote.text}`,
    '',
    '## Contact',
    '',
    ...elsewhere.map((item) => `- [${item.name}](${item.href}): ${item.note}`),
    '',
  ].join('\n')
}
