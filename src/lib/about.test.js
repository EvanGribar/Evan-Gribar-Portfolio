import { describe, expect, it } from 'vitest'
import { jsonLdScript, llmsTxt, profileJsonLd } from './about.js'
import { profile, work, elsewhere } from '../content.js'
import { callsign } from '../callsign.js'

describe('llms.txt', () => {
  const text = llmsTxt()

  it('starts with the name and the intro', () => {
    expect(text.startsWith(`# ${profile.name}\n\n> ${profile.intro}\n`)).toBe(true)
  })

  it('includes the detail behind every row and every link', () => {
    for (const item of work) for (const line of item.detail) expect(text).toContain(line)
    for (const item of elsewhere) expect(text).toContain(item.href)
  })

  it('links the Callsign page with an absolute address and explains it', () => {
    expect(text).toContain(`(${new URL(callsign.path, profile.url).href})`)
    expect(text).toContain(callsign.intro)
    expect(text).toContain(callsign.repo)
  })
})

describe('JSON-LD', () => {
  const data = profileJsonLd()

  it('describes the person on the page', () => {
    expect(data['@type']).toBe('ProfilePage')
    expect(data.mainEntity).toMatchObject({ '@type': 'Person', name: profile.name, url: profile.url })
    expect(data.mainEntity.sameAs).toContain('https://github.com/EvanGribar')
    expect(data.mainEntity.worksFor.map((org) => org.name)).toContain('Target')
  })

  it('cannot close its script tag', () => {
    expect(jsonLdScript({ a: '</script>' })).not.toContain('</')
  })
})
