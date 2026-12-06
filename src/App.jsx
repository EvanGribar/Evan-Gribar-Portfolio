'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Separator } from '@ui-sdk/react/separator'
import { profile, work, education, leadership, elsewhere } from './content.js'

const SEEN_KEY = 'eg-seen'

/* ---------- Drop: a ui-sdk Collapsible whose panel animates via grid rows ---------- */

// While the height is changing, the panel's bottom edge is feathered with a
// mask, so the text appears to slide out from under a soft fold instead of a
// hard clip. `moving` covers the whole open or close, start to finish.
function useDrop() {
  const [open, setOpen] = useState(false)
  const [moving, setMoving] = useState(false)
  return {
    root: {
      open,
      onOpenChange: (next) => { setOpen(next); setMoving(true) },
      onOpenChangeComplete: () => setMoving(false),
    },
    panel: { className: 'drop', 'data-moving': moving ? '' : undefined },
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

/* ---------- Glide: one highlight that slides between hovered rows ---------- */

function useGlide() {
  const listRef = useRef(null)
  const markRef = useRef(null)

  useEffect(() => {
    const list = listRef.current
    const mark = markRef.current
    if (!list || !mark || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let visible = false
    const place = (line) => {
      const box = list.getBoundingClientRect()
      const r = line.getBoundingClientRect()
      mark.style.setProperty('--y', `${r.top - box.top}px`)
      mark.style.setProperty('--h', `${r.height}px`)
    }
    const over = (event) => {
      const line = event.target.closest('.line')
      if (!line || !list.contains(line)) return
      if (!visible) {
        // Appear in place, then glide from there on.
        mark.setAttribute('data-instant', '')
        place(line)
        mark.getBoundingClientRect()
        mark.removeAttribute('data-instant')
        mark.setAttribute('data-on', '')
        visible = true
      } else {
        place(line)
      }
    }
    const leave = () => { mark.removeAttribute('data-on'); visible = false }
    const blur = (event) => { if (!list.contains(event.relatedTarget)) leave() }

    list.addEventListener('pointerover', over)
    list.addEventListener('pointerleave', leave)
    list.addEventListener('focusin', over)
    list.addEventListener('focusout', blur)
    return () => {
      list.removeEventListener('pointerover', over)
      list.removeEventListener('pointerleave', leave)
      list.removeEventListener('focusin', over)
      list.removeEventListener('focusout', blur)
    }
  }, [])

  return { listRef, markRef }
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
  const { listRef, markRef } = useGlide()
  return (
    <section className="group" data-in style={{ '--i': index }} aria-labelledby={`g-${label}`}>
      <h2 id={`g-${label}`}>{label}</h2>
      <div className="list" ref={listRef}>
        <span className="mark" ref={markRef} aria-hidden="true" />
        <ul>{children}</ul>
      </div>
    </section>
  )
}

/* ---------- Header pieces ---------- */

function LocalTime() {
  const [now, setNow] = useState(null)
  useEffect(() => {
    let timer
    const tick = () => {
      setNow(new Date())
      timer = setTimeout(tick, 60000 - (Date.now() % 60000) + 50)
    }
    // A short delay lets the header settle first, then the time fades in.
    const start = setTimeout(tick, 250)
    return () => { clearTimeout(start); clearTimeout(timer) }
  }, [])

  const label = now
    ? new Intl.DateTimeFormat('en-US', { timeZone: profile.timeZone, hour: 'numeric', minute: '2-digit' }).format(now)
    : ''

  return (
    <span className="time" data-on={now ? '' : undefined} title={`Local time in ${profile.location}`}>
      <span className="place">{profile.location}</span>
      <span className="sr-only">, local time </span>
      <time>{label}</time>
    </span>
  )
}

// The bio is an "About" group, so it shares the label column with the lists
// below. The + after the intro opens the rest, like the + on the rows.
function Bio() {
  const { root, panel } = useDrop()
  return (
    <Collapsible {...root} render={<section />} className="group bio" data-in style={{ '--i': 1 }} aria-labelledby="g-About">
      <h2 id="g-About">About</h2>
      <div className="bio-body">
        <p>
          {profile.intro}{' '}
          <CollapsibleTrigger className="more"><Plus /><span className="sr-only">More about me</span></CollapsibleTrigger>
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
          <LocalTime />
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
