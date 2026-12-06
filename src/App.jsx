'use client'

import { useEffect, useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Separator } from '@ui-sdk/react/separator'
import { profile, status, work, education, leadership, elsewhere } from './content.js'
import { fetchConditions } from './lib/weather.js'

const SEEN_KEY = 'eg-seen'

/* ---------- Drop: a ui-sdk Collapsible whose panel animates its height ---------- */

// The soft bottom edge and the fade are all CSS (see .drop in index.css), so
// the open and close run as one transition with no state change midway.
function useDrop() {
  const [open, setOpen] = useState(false)
  return {
    root: { open, onOpenChange: setOpen },
    panel: { className: 'drop' },
  }
}

function DropPanel({ panel, children }) {
  return (
    <CollapsiblePanel {...panel}>
      <div className="drop-inner">
        {children}
      </div>
    </CollapsiblePanel>
  )
}

/* ---------- Rows ---------- */

function Plus() {
  return (
    <svg className="plus" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M5 1.5v7M1.5 5h7" />
    </svg>
  )
}

function Label({ name, note, trailing = null }) {
  return (
    <>
      <span className="name">{name}</span>
      {note && <><span className="comma">, </span><span className="note">{note}{trailing}</span></>}
    </>
  )
}

function When({ children }) {
  if (!children) return null
  return <span className="when">{children}</span>
}

function ExpandRow({ item }) {
  const { root, panel } = useDrop()
  return (
    <Collapsible {...root} render={<li />}>
      <div className="line">
        <CollapsibleTrigger className="hit">
          <Label name={item.name} note={item.note} trailing={<Plus />} />
        </CollapsibleTrigger>
        <When>{item.when}</When>
      </div>
      <DropPanel panel={panel}>
        {item.detail.map((text, n) => <p key={n} style={{ '--n': n }}>{text}</p>)}
      </DropPanel>
    </Collapsible>
  )
}

function PlainRow({ item }) {
  return (
    <li>
      <div className="line">
        <span className="hit is-static"><Label name={item.name} note={item.note} /></span>
        <When>{item.when}</When>
      </div>
      {item.children && (
        <ul className="made">
          {item.children.map((child) => (
            <li key={child.name}>
              <div className="line">
                <span className="hit is-static"><Label name={child.name} note={child.note} /></span>
                <When>{child.when}</When>
              </div>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(t)
  }, [copied])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${value}`
    }
  }
  return (
    <Button className="when copy" onClick={copy} pendingAnnouncement="" data-copied={copied ? '' : undefined}>
      <span className="swap" aria-hidden={copied}>Copy</span>
      <span className="swap" aria-hidden={!copied}>Copied</span>
      <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
    </Button>
  )
}

function LinkRow({ item }) {
  const external = item.href.startsWith('http')
  return (
    <li>
      <div className="line">
        <a className="hit" href={item.href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          <Label name={item.name} note={item.note} />
        </a>
        {item.copy && <CopyButton value={item.copy} />}
      </div>
    </li>
  )
}

function Group({ label, index, children }) {
  return (
    <section className="group" data-in style={{ '--i': index }} aria-labelledby={`g-${label}`}>
      <h2 id={`g-${label}`}>{label}</h2>
      <div className="list">
        <ul>{children}</ul>
      </div>
    </section>
  )
}

/* ---------- Header pieces ---------- */

function useLocalTime() {
  const [now, setNow] = useState(null)
  useEffect(() => {
    let timer
    const tick = () => {
      setNow(new Date())
      timer = setTimeout(tick, 60000 - (Date.now() % 60000) + 50)
    }
    // A short delay lets the header settle first, then the status fades in.
    const start = setTimeout(tick, 250)
    return () => { clearTimeout(start); clearTimeout(timer) }
  }, [])
  return now
    ? new Intl.DateTimeFormat('en-US', { timeZone: profile.timeZone, hour: 'numeric', minute: '2-digit' }).format(now)
    : null
}

// Weather, wind and sun times for the status, refreshed every 15 minutes.
function useConditions(wanted) {
  const [conditions, setConditions] = useState(null)
  useEffect(() => {
    if (!wanted) return
    const ctrl = new AbortController()
    const load = () => fetchConditions(profile.coords, profile.timeZone, ctrl.signal)
      .then((next) => { if (next) setConditions(next) })
    load()
    const timer = setInterval(load, 15 * 60 * 1000)
    return () => { ctrl.abort(); clearInterval(timer) }
  }, [wanted])
  return conditions
}

// The header's top-right status: the items in content.js, one at a time.
// Every item sits in the same grid cell, so the box is as wide as the widest
// one and nothing moves when they swap. It pauses while hovered and while the
// tab is hidden. Only the item showing is exposed to screen readers, and the
// swap isn't announced.
function Status() {
  const time = useLocalTime()
  const conditions = useConditions(status.items.some((item) => item.kind && item.kind !== 'time'))
  const [index, setIndex] = useState(0)
  const [prev, setPrev] = useState(null)
  const [hovered, setHovered] = useState(false)
  const [hidden, setHidden] = useState(false)

  const ready = (item) => !item.kind || item.kind === 'time' || conditions?.[item.kind] != null
  const shown = status.items[index]

  useEffect(() => {
    if (!time || hovered || hidden || status.items.length < 2) return
    const t = setTimeout(() => {
      let next = index
      do { next = (next + 1) % status.items.length } while (!ready(status.items[next]) && next !== index)
      if (next === index) return
      setPrev(index)
      setIndex(next)
    }, shown.hold ?? status.hold)
    return () => clearTimeout(t)
  // ready() only changes when conditions do
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [time != null, hovered, hidden, index, conditions])

  // Once the leaving item has lifted away, drop it back to its resting place
  // below, so it enters from underneath again next time (with two items, the
  // one that just left is always next).
  useEffect(() => {
    if (prev == null) return
    const t = setTimeout(() => setPrev(null), 800)
    return () => clearTimeout(t)
  }, [prev])

  useEffect(() => {
    const onChange = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [])

  const render = (item) => {
    if (item.kind === 'time') {
      return (
        <>
          <span className="place">{profile.location}</span>
          <span className="sr-only">, local time </span>
          <time>{time}</time>
        </>
      )
    }
    // A line from conditions is either text or { label, text }, as with sun.
    const value = item.kind ? conditions[item.kind] : item.text
    const label = value?.label ?? item.label
    const text = value?.text ?? value
    return (
      <>
        {label && <span className="label">{label}</span>}
        {label && <span className="sr-only">: </span>}
        {text}
      </>
    )
  }

  return (
    <span
      className="status"
      data-on={time ? '' : undefined}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(true) }}
      onPointerLeave={() => setHovered(false)}
    >
      {status.items.map((item, i) => ready(item) && (
        <span
          key={i}
          className="status-item"
          data-active={i === index ? '' : undefined}
          data-leaving={i === prev && i !== index ? '' : undefined}
          aria-hidden={i === index ? undefined : true}
        >
          {render(item)}
        </span>
      ))}
    </span>
  )
}

// The bio is an "About" group, so it shares the label column with the lists
// below. Like a job row, the whole intro is the button that opens the rest.
function Bio() {
  const { root, panel } = useDrop()
  return (
    <Collapsible {...root} render={<section />} className="group bio" data-in style={{ '--i': 1 }} aria-labelledby="g-About">
      <h2 id="g-About">About</h2>
      <div className="bio-body">
        <p>
          <CollapsibleTrigger className="more">{profile.intro}<Plus /></CollapsibleTrigger>
        </p>
        <DropPanel panel={panel}>
          {profile.more.map((text, n) => <p key={n} style={{ '--n': n }}>{text}</p>)}
        </DropPanel>
      </div>
    </Collapsible>
  )
}

/* ---------- Page ---------- */

export default function App() {
  useEffect(() => {
    // The entrance animation plays once per browser session.
    const t = setTimeout(() => {
      try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* storage may be blocked */ }
    }, 1200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="frame">
      <a className="skip-link" href="#main">Skip to content</a>
      <main className="home" id="main">
        <header className="head" data-in style={{ '--i': 0 }}>
          <Separator decorative className="rule" />
          <h1>{profile.name}</h1>
          <Status />
        </header>

        <Bio />

        <Group label="Work" index={3}>
          {work.map((item) => <ExpandRow key={item.name} item={item} />)}
        </Group>

        <Group label="Education" index={5}>
          {education.map((item) => <PlainRow key={item.name} item={item} />)}
        </Group>

        <Group label="Leadership" index={7}>
          {leadership.map((item) => <ExpandRow key={item.name} item={item} />)}
        </Group>

        <Group label="Elsewhere" index={9}>
          {elsewhere.map((item) => <LinkRow key={item.name} item={item} />)}
        </Group>
      </main>
    </div>
  )
}
