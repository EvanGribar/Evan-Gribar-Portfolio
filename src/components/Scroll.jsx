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
const H = 32

// The pill is a lens: in Chromium its backdrop is blurred, then refracted at
// the rim with an SVG displacement map, then lifted with contrast, brightness
// and saturation (the CSS is in callsign.css). The map is drawn here for the
// pill's own size, as a rounded-rectangle distance field: near the edge the
// backdrop is sampled from a little further out, so what is behind the rim
// seems bent into the glass. Other browsers can't use an SVG filter inside
// backdrop-filter, and keep a plain frosted blur.
const lens = () => /Chrome\//.test(navigator.userAgent) && !/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)

function lensMap(w, h = H, rim = 11, strength = 0.85) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const img = ctx.createImageData(w, h)
  const r = h / 2
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5
      const py = y + 0.5
      const cx = Math.min(Math.max(px, r), w - r)
      const dx = px - cx
      const dy = py - r
      const dist = Math.hypot(dx, dy) || 1
      const depth = Math.max(0, r - dist)
      const t = Math.min(1, depth / rim)
      const f = (1 - t * t * (3 - 2 * t)) * strength
      const i = (y * w + x) * 4
      img.data[i] = 128 + 127 * f * (dx / dist)
      img.data[i + 1] = 128 + 127 * f * (dy / dist)
      img.data[i + 2] = 128
      img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL()
}

export default function Scroll({ title }) {
  const [label, setLabel] = useState(title)
  const [shown, setShown] = useState(false)
  const ring = useRef(null)
  const pill = useRef(null)
  const map = useRef(null)
  const [glass, setGlass] = useState(false)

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

  // Redraw the lens map whenever the label changes the pill's width.
  useEffect(() => {
    if (!lens() || !pill.current || !map.current) return
    const w = Math.round(pill.current.offsetWidth)
    if (!w) return
    map.current.setAttribute('width', w)
    map.current.setAttribute('height', H)
    map.current.setAttribute('href', lensMap(w))
    setGlass(true)
  }, [label])

  return (
    <>
    <svg className="lens" width="0" height="0" aria-hidden="true" focusable="false">
      <filter id="cs-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="0.5" result="soft" />
        <feImage ref={map} preserveAspectRatio="none" x="0" y="0" width="1" height="1" result="map" />
        <feDisplacementMap in="soft" in2="map" scale="34" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
    <button
      ref={pill}
      type="button"
      className="island"
      data-lens={glass ? '' : undefined}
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
    </>
  )
}
