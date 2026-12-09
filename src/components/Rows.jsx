'use client'

import { useEffect, useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'

// The + after a row's label, which turns into × while the row is open.
export function Plus() {
  return (
    <svg className="plus" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M5 1.5v7M1.5 5h7" />
    </svg>
  )
}

// A Collapsible panel of paragraphs. Its height, soft bottom edge and the
// text's fade all animate in CSS (see .drop in globals.css). hiddenUntilFound
// keeps a closed panel's text in the server HTML, so crawlers and agents that
// read the page without opening rows still get it, and the browser's find in
// page can match it and open the row.
export function Drop({ paragraphs }) {
  return (
    <CollapsiblePanel className="drop" hiddenUntilFound>
      <div className="drop-inner">
        {paragraphs.map((text, n) => <p key={n} style={{ '--n': n }}>{text}</p>)}
      </div>
    </CollapsiblePanel>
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

export function Group({ label, index, children }) {
  return (
    <section className="group" data-in style={{ '--i': index }} aria-labelledby={`g-${label}`}>
      <h2 id={`g-${label}`}>{label}</h2>
      <div className="list">
        <ul>{children}</ul>
      </div>
    </section>
  )
}

// A row that opens to show item.detail.
export function ExpandRow({ item }) {
  return (
    <Collapsible render={<li />}>
      <div className="line">
        <CollapsibleTrigger className="hit">
          <Label name={item.name} note={item.note} trailing={<Plus />} />
        </CollapsibleTrigger>
        {item.when && <span className="when">{item.when}</span>}
      </div>
      <Drop paragraphs={item.detail} />
    </Collapsible>
  )
}

// A row that links out, with an optional Copy button for item.copy.
export function LinkRow({ item }) {
  const external = item.href.startsWith('http')
  return (
    <li>
      <div className="line">
        <a className="hit" href={item.href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          <Label name={item.name} note={item.note} />
        </a>
        {item.when && <span className="when">{item.when}</span>}
        {item.copy && <CopyButton value={item.copy} />}
      </div>
    </li>
  )
}

// Its visible text is just Copy or Copied, so the label says what it copies,
// for screen readers and for agents that pick a button by its name.
// copied counts the clicks since it last showed Copy, so every click restarts
// the 1.6 s hold: a second click just before it ends keeps Copied up instead
// of flipping back to Copy straight away.
function CopyButton({ value }) {
  const [copied, setCopied] = useState(0)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(0), 1600)
    return () => clearTimeout(t)
  }, [copied])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied((n) => n + 1)
    } catch {
      window.location.href = `mailto:${value}`
    }
  }
  return (
    <Button className="when copy" onClick={copy} aria-label="Copy email address" pendingAnnouncement="" data-copied={copied ? '' : undefined}>
      <span className="swap" aria-hidden={copied > 0}>Copy</span>
      <span className="swap" aria-hidden={copied === 0}>Copied</span>
      <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
    </Button>
  )
}
