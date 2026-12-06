import { useEffect, useId, useRef, useState } from 'react'
import { profile, work, education, leadership, elsewhere } from './content.js'

const SEEN_KEY = 'eg-seen'

/* ---------- Drop: height animates via grid rows (0fr -> 1fr) ---------- */

function Drop({ open, id, children }) {
  const ref = useRef(null)
  const first = useRef(true)

  // While the height is changing, feather the bottom edge with a mask so the
  // text appears to slide out from under a soft fold instead of a hard clip.
  useEffect(() => {
    if (first.current) { first.current = false; return }
    const el = ref.current
    if (!el) return
    el.setAttribute('data-moving', '')
    const done = (event) => {
      if (event.target === el && event.propertyName === 'grid-template-rows') el.removeAttribute('data-moving')
    }
    const fallback = setTimeout(() => el.removeAttribute('data-moving'), 700)
    el.addEventListener('transitionend', done)
    return () => { clearTimeout(fallback); el.removeEventListener('transitionend', done) }
  }, [open])

  return (
    <div ref={ref} className="drop" id={id} data-open={open ? '' : undefined} inert={!open}>
      <div className="drop-inner">
        {children}
      </div>
    </div>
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

function When({ children, current }) {
  if (!children) return null
  return (
    <span className="when">
      {current && <span className="live" aria-label="Current role" role="img" />}
      {children}
    </span>
  )
}

function ExpandRow({ item }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <li data-open={open ? '' : undefined}>
      <div className="line">
        <button type="button" className="hit" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
          <Label name={item.name} note={item.note} trailing={<Plus />} />
        </button>
        <When current={item.current}>{item.when}</When>
      </div>
      <Drop open={open} id={id}>
        {item.detail.map((text, n) => <p key={n} style={{ '--n': n }}>{text}</p>)}
      </Drop>
    </li>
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
    <button type="button" className="when copy" onClick={copy} data-copied={copied ? '' : undefined}>
      <span className="swap" aria-hidden={copied}>Copy</span>
      <span className="swap" aria-hidden={!copied}>Copied</span>
      <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
    </button>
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
        {item.copy ? <CopyButton value={item.copy} /> : <span className="when arrow" aria-hidden="true">↗</span>}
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
    // A short delay lets the header settle first, then the time fades in
    // and the ring draws to how much of the local day has passed.
    const start = setTimeout(tick, 250)
    return () => { clearTimeout(start); clearTimeout(timer) }
  }, [])

  let label = ''
  let fraction = 0
  if (now) {
    label = new Intl.DateTimeFormat('en-US', { timeZone: profile.timeZone, hour: 'numeric', minute: '2-digit' }).format(now)
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: profile.timeZone, hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(now)
    const h = Number(parts.find((p) => p.type === 'hour').value)
    const m = Number(parts.find((p) => p.type === 'minute').value)
    fraction = (h * 60 + m) / 1440
  }
  const circumference = 37.7

  return (
    <span className="time" data-on={now ? '' : undefined} title={`Local time in ${profile.location}`}>
      <span className="place">{profile.location}</span>
      <svg className="ring" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
        <circle cx="8" cy="8" r="6" />
        <circle cx="8" cy="8" r="6" style={{ strokeDashoffset: circumference * (1 - fraction) }} />
      </svg>
      <span className="sr-only">Local time </span>
      <time>{label}</time>
    </span>
  )
}

function Bio() {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <section className="bio" data-in style={{ '--i': 1 }}>
      <p>
        {profile.intro}{' '}
        <button type="button" className="more" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
          <span>More</span>
          <span className="knob" aria-hidden="true"><i /></span>
        </button>
      </p>
      <Drop open={open} id={id}>
        {profile.more.map((text, n) => <p key={n} style={{ '--n': n }}>{text}</p>)}
      </Drop>
    </section>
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
          <span className="rule" aria-hidden="true" />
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

        <footer className="foot" data-in style={{ '--i': 11 }}>
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </main>
    </div>
  )
}
