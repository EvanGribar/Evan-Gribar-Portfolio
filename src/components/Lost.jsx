'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Separator } from '@ui-sdk/react/separator'
import { notFound, profile } from '../content.js'
import { ENTRANCE_MS, endEntrance } from '../lib/entrance.js'
import Dots from './Dots.jsx'
import { Group, LinkRow } from './Rows.jsx'

// The not-found page: the site's header, a "404" drawn in dots that rises out
// of a dotted line and shies away from the cursor, and one row back home.
export default function Lost() {
  useEffect(() => {
    const t = setTimeout(endEntrance, ENTRANCE_MS)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="frame">
      <a className="skip-link" href="#main">Skip to content</a>
      <main className="home lost" id="main">
        <header className="head" data-in style={{ '--i': 0 }}>
          <Separator decorative className="rule" />
          <Link className="title" href="/">{profile.name}</Link>
          <span className="code">{notFound.code}</span>
        </header>

        <h1 className="sr-only">{notFound.code}, page not found</h1>
        <Dots text={notFound.code} />

        <Group label={notFound.label} index={2}>
          <LinkRow item={notFound.home} />
        </Group>
      </main>
    </div>
  )
}
