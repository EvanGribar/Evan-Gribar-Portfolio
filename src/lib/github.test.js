import { afterEach, expect, test, vi } from 'vitest'
import { fetchRepo } from './github.js'

afterEach(() => vi.unstubAllGlobals())

const json = (body, ok = true) => ({ ok, json: async () => body })

test('returns the star count and latest release tag', async () => {
  vi.stubGlobal('fetch', vi.fn(async (url) => String(url).endsWith('/releases/latest')
    ? json({ tag_name: 'v0.4.0' })
    : json({ stargazers_count: 12 })))
  expect(await fetchRepo('a/b')).toEqual({ stars: 12, version: 'v0.4.0' })
})

test('leaves out whatever fails, such as a repo with no release', async () => {
  vi.stubGlobal('fetch', vi.fn(async (url) => String(url).endsWith('/releases/latest')
    ? json({}, false)
    : json({ stargazers_count: 2 })))
  expect(await fetchRepo('a/b')).toEqual({ stars: 2, version: null })
})

test('is all null when GitHub is unreachable', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('offline') }))
  expect(await fetchRepo('a/b')).toEqual({ stars: null, version: null })
})
