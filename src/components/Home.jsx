'use client'

import { useEffect } from 'react'
import { Separator } from '@ui-sdk/react/separator'
import { profile, work, education, leadership, projects, elsewhere } from '../content.js'
import { ENTRANCE_MS, SEEN_KEY, endEntrance } from '../lib/entrance.js'
import Bio from './Bio.jsx'
import Status from './Status.jsx'
import { ExpandRow, Group, LinkRow } from './Rows.jsx'

// conditions is the weather the page was built with, if it loaded (see
// app/page.jsx).
export default function Home({ conditions = null, stars = {} }) {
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

        <Group label="Leadership" index={7}>
          {leadership.map((item) => <ExpandRow key={item.name} item={item} />)}
        </Group>

        <Group label="Projects" index={9}>
          {projects.items.map((item) => (
            <LinkRow
              key={item.name}
              item={{ ...item, when: stars[item.repo] >= projects.starsFrom ? `★ ${stars[item.repo]}` : item.when }}
            />
          ))}
        </Group>

        <Group label="Elsewhere" index={11}>
          {elsewhere.map((item) => <LinkRow key={item.name} item={item} />)}
        </Group>
      </main>
    </div>
  )
}
