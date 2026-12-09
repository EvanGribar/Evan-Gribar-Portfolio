'use client'

import { useEffect, useRef, useState } from 'react'

// The two bits of script the Callsign page runs besides each demo's Replay:
//
// 1. Reveal: blocks below the first screen ([data-reveal]) wait 8px low and
//    transparent, then rise in, a little apart from each other, as they
//    scroll into view. Anything already on screen is never hidden, so the
//    first paint is untouched, and without script nothing is hidden at all.
// 2. A small pill at the bottom that names the section being read and draws
//    how far down the page it is. Pressing it goes back to the top.
const R = 7.5
const CIRC = 2 * Math.PI * R

export default function Scroll({ title }) {
  const [label, setLabel] = useState(title)
  const [shown, setShown] = useState(false)
  const ring = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let io
    if (!reduce && 'IntersectionObserver' in window) {
      const vh = window.innerHeight
      const waiting = [...document.querySelectorAll('[data-reveal]')].filter((el) => el.getBoundingClientRect().top > vh * 0.92)
      waiting.forEach((el) => el.setAttribute('data-pending', ''))
      io = new IntersectionObserver((entries) => {
        entries.filter((e) => e.isIntersecting).forEach((e, i) => {
          e.target.style.transitionDelay = `${i * 70}ms`
          e.target.removeAttribute('data-pending')
          io.unobserve(e.target)
          setTimeout(() => { e.target.style.transitionDelay = '' }, 900)
        })
      }, { rootMargin: '0px 0px -8% 0px' })
      waiting.forEach((el) => io.observe(el))
    }

    const heads = [...document.querySelectorAll('article h2')]
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      ring.current?.style.setProperty('--p', max > 0 ? Math.min(1, Math.max(0, y / max)) : 0)
      setShown(y > 240)
      let current = title
      for (const h of heads) if (h.getBoundingClientRect().top < window.innerHeight * 0.4) current = h.textContent
      setLabel(current)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      io?.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [title])

  return (
    <button
      type="button"
      className="island"
      data-on={shown ? '' : undefined}
      aria-label="Back to top"
      tabIndex={shown ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r={R} className="ring-track" />
        <circle ref={ring} cx="10" cy="10" r={R} className="ring" strokeDasharray={CIRC} transform="rotate(-90 10 10)" />
      </svg>
      <span className="island-label" key={label}>{label}</span>
    </button>
  )
}
