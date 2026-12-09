'use client'

import { useEffect } from 'react'
import { Separator } from '@ui-sdk/react/separator'
import { profile, work, education, projects, elsewhere } from '../content.js'
import { ENTRANCE_MS, SEEN_KEY, endEntrance } from '../lib/entrance.js'
import Bio from './Bio.jsx'
import Status from './Status.jsx'
import { ExpandRow, Group, LinkRow } from './Rows.jsx'

// The date slot: the star count once there are enough of them, otherwise the
// latest release (or the version in content.js if it couldn't be fetched).
function projectWhen(item, repo) {
  if (repo?.stars >= projects.starsFrom) return `★ ${repo.stars}`
  return repo?.version ?? item.when
}

// conditions is the weather the page was built with, if it loaded (see
// app/page.jsx).
export default function Home({ conditions = null, repos = {} }) {
  useEffect(() => {
    const t = setTimeout(() => {
      try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* storage may be blocked */ }
      endEntrance()
    }, ENTRANCE_MS)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="frame">
      <a className="skip-link" href="#main">Skip to content</a>
      <main className="home" id="main">
        <header className="head" data-in style={{ '--i': 0 }}>
          <Separator decorative className="rule" />
          <h1>{profile.name}</h1>
          <Status initial={conditions} />
        </header>

        <Bio />

        <Group label="Work" index={3}>
          {work.map((item) => <ExpandRow key={item.name} item={item} />)}
        </Group>

        <Group label="Education" index={5}>
          {education.map((item) => <ExpandRow key={item.name} item={item} />)}
        </Group>

        <Group label="Projects" index={7}>
          {projects.items.map((item) => (
            <LinkRow
              key={item.name}
              item={{ ...item, when: projectWhen(item, repos[item.repo]) }}
            />
          ))}
        </Group>

        <Group label="Elsewhere" index={9}>
          {elsewhere.map((item) => <LinkRow key={item.name} item={item} />)}
        </Group>
      </main>
    </div>
  )
}
