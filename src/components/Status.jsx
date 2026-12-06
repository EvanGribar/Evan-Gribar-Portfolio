'use client'

import { useEffect, useState } from 'react'
import { profile, status } from '../content.js'
import { fetchConditions } from '../lib/weather.js'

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
// initial is what the server rendered the page with. The cached page can be
// older than that on a quiet day, so the browser loads them right away when
// initial is missing or stale, and drops stale ones if that load fails.
const REFRESH = 15 * 60 * 1000

function useConditions(wanted, initial) {
  const [conditions, setConditions] = useState(initial)

  useEffect(() => {
    if (!wanted) return
    const ctrl = new AbortController()
    const load = () => fetchConditions(profile.coords, profile.timeZone, ctrl.signal)
      .then((next) => { if (next) setConditions(next) })
    if (!initial || !(Date.now() - initial.at < REFRESH)) {
      fetchConditions(profile.coords, profile.timeZone, ctrl.signal)
        .then((next) => { if (!ctrl.signal.aborted) setConditions(next) })
    }
    const timer = setInterval(load, REFRESH)
    return () => { ctrl.abort(); clearInterval(timer) }
  // initial only seeds the first render
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wanted])

  return conditions
}

// The header's top-right status: the items in content.js, one at a time.
// Every item sits in the same grid cell, so the box is as wide as the widest
// one and nothing moves when they swap. It pauses while hovered and while the
// tab is hidden. Only the item showing is exposed to screen readers, and the
// swap isn't announced.
export default function Status({ initial = null }) {
  const time = useLocalTime()
  const conditions = useConditions(status.items.some((item) => item.kind && item.kind !== 'time'), initial)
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
