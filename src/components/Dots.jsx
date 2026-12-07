'use client'

import { useEffect, useRef } from 'react'

// The not-found page's "404": the text drawn in Inter, sampled onto a grid of
// dots. On load the dots lie in one dotted line along the text's baseline,
// which draws in from the left, then rise into place, left to right, on a
// spring. Afterwards they part around the cursor (or a finger) and settle
// back, and a click or tap knocks them outward from that point.
//
// It's one canvas and one animation frame loop, which stops whenever every
// dot is at rest, so an idle page does no work. With reduced motion the dots
// are drawn in place once and don't react.

const STEP = 1000 / 60 // physics runs in fixed 60 Hz steps
const SPRING = 0.045 // pull back toward home, per step
const DAMP = 0.84 // velocity kept per step; under 1 so it settles, high enough to overshoot a little
const REACH = 68 // px, how far the cursor's push reaches
const PUSH = 2.4 // strength of that push at its center
const BURST = 150 // px, reach of a click or tap
const KICK = 13 // its strength
const LEVELS = 5 // dots are drawn in a few opacity steps, one path each

export default function Dots({ text }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext?.('2d')
    if (!ctx) return undefined

    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const dark = window.matchMedia('(prefers-color-scheme: dark)')
    let dots = []
    let width = 0
    let height = 0
    let bleed = 0
    let radius = 1.3
    let ink = '#111'
    let frame = 0
    let born = 0
    let last = 0
    let spare = 0
    let pointer = null
    let ready = false
    let active = false // whether the last physics step saw anything move
    let closed = false

    const family = () => getComputedStyle(canvas).fontFamily

    // Lays the text out to fill the box inside the canvas's bleed, and makes
    // one dot per grid point that lands on a letter.
    function build(entrance) {
      const box = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = box.width
      height = box.height
      bleed = parseFloat(getComputedStyle(canvas).getPropertyValue('--bleed')) || 0
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const innerW = width - bleed * 2
      const innerH = height - bleed * 2
      const off = document.createElement('canvas')
      off.width = Math.ceil(width)
      off.height = Math.ceil(height)
      const o = off.getContext('2d', { willReadFrequently: true })
      const font = (size) => {
        o.font = `600 ${size}px ${family()}`
        if ('letterSpacing' in o) o.letterSpacing = `${-0.045 * size}px`
        const m = o.measureText(text)
        return { m, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent }
      }
      const probe = font(100)
      const size = Math.min((100 * innerW) / probe.w, (100 * innerH) / probe.h)
      const { m, h } = font(size)
      const top = bleed + (innerH - h) / 2
      const baseline = top + m.actualBoundingBoxAscent
      o.fillStyle = '#000'
      o.fillText(text, bleed + m.actualBoundingBoxLeft, baseline)

      const gap = Math.max(4.25, Math.min(6.5, innerW / 88))
      radius = gap * 0.22
      const data = o.getImageData(0, 0, off.width, off.height).data
      const span = innerW || 1
      dots = []
      for (let y = top + gap / 2; y < top + h; y += gap) {
        for (let x = bleed + gap / 2; x < bleed + innerW; x += gap) {
          if (data[(Math.round(y) * off.width + Math.round(x)) * 4 + 3] < 128) continue
          const along = (x - bleed) / span
          dots.push({
            hx: x,
            hy: y,
            x,
            y: entrance ? baseline : y,
            vx: 0,
            vy: 0,
            // when the dot appears on the line, and when it lifts off
            show: along * 300,
            rise: entrance ? 380 + along * 460 + Math.random() * 120 : 0,
          })
        }
      }
      born = performance.now() - (entrance ? 0 : 10000)
    }

    function step(age) {
      let moving = false
      const p = pointer
      for (const d of dots) {
        if (age < d.rise) { moving = true; continue }
        let ax = (d.hx - d.x) * SPRING
        let ay = (d.hy - d.y) * SPRING
        if (p) {
          const dx = d.x - p.x
          const dy = d.y - p.y
          const dist = Math.hypot(dx, dy)
          if (dist < REACH && dist > 0.01) {
            const f = (1 - dist / REACH) ** 2 * PUSH
            ax += (dx / dist) * f
            ay += (dy / dist) * f
          }
        }
        d.vx = (d.vx + ax) * DAMP
        d.vy = (d.vy + ay) * DAMP
        d.x += d.vx
        d.y += d.vy
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.02 || Math.abs(d.hx - d.x) + Math.abs(d.hy - d.y) > 0.05) moving = true
      }
      return moving
    }

    function draw(age) {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = ink
      const paths = Array.from({ length: LEVELS }, () => new Path2D())
      for (const d of dots) {
        const shown = Math.min(1, Math.max(0, (age - d.show) / 220))
        if (shown === 0) continue
        // a dot pushed away from home fades a little, so the parting reads as depth
        const away = Math.min(1, Math.hypot(d.x - d.hx, d.y - d.hy) / 70)
        const level = Math.round(shown * (1 - away * 0.55) * (LEVELS - 1))
        if (level === 0) continue
        const path = paths[level]
        path.moveTo(d.x + radius, d.y)
        path.arc(d.x, d.y, radius, 0, Math.PI * 2)
      }
      for (let i = 1; i < LEVELS; i++) {
        ctx.globalAlpha = i / (LEVELS - 1)
        ctx.fill(paths[i])
      }
      ctx.globalAlpha = 1
    }

    function tick(now) {
      frame = 0
      spare = Math.min(spare + (now - last), STEP * 4)
      last = now
      const age = now - born
      // On a display faster than 60 Hz some frames run no step at all, so
      // keep the last step's answer rather than reading those as "at rest".
      while (spare >= STEP) {
        active = step(age)
        spare -= STEP
      }
      draw(age)
      if (active || age < 1200) frame = requestAnimationFrame(tick)
    }

    function wake() {
      if (frame || still.matches || !ready) return
      active = true
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    function paint() {
      if (!ready) return
      ink = getComputedStyle(canvas).color
      if (!frame) draw(performance.now() - born)
    }

    const at = (e) => {
      const box = canvas.getBoundingClientRect()
      return { x: e.clientX - box.left, y: e.clientY - box.top }
    }
    const move = (e) => { pointer = at(e); wake() }
    const leave = () => { pointer = null; wake() }
    const down = (e) => {
      if (still.matches) return
      const p = at(e)
      for (const d of dots) {
        const dx = d.x - p.x
        const dy = d.y - p.y
        const dist = Math.hypot(dx, dy)
        if (dist < BURST && dist > 0.01) {
          const f = (1 - dist / BURST) * KICK
          d.vx += (dx / dist) * f
          d.vy += (dy / dist) * f
        }
      }
      pointer = e.pointerType === 'mouse' ? p : null
      wake()
    }
    const up = (e) => { if (e.pointerType !== 'mouse') leave() }

    let lastWidth = 0
    const resize = new ResizeObserver(() => {
      const w = canvas.getBoundingClientRect().width
      if (!ready || Math.abs(w - lastWidth) < 1) return
      lastWidth = w
      build(false)
      paint()
    })

    const font = `600 100px ${family()}`
    const loaded = document.fonts?.load ? document.fonts.load(font, text).catch(() => {}) : Promise.resolve()
    loaded.then(() => {
      if (closed) return
      ready = true
      lastWidth = canvas.getBoundingClientRect().width
      build(!still.matches)
      ink = getComputedStyle(canvas).color
      canvas.dataset.ready = ''
      if (still.matches) draw(Infinity)
      else wake()
    })

    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)
    canvas.addEventListener('pointercancel', leave)
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointerup', up)
    resize.observe(canvas)
    dark.addEventListener('change', paint)
    still.addEventListener('change', paint)

    return () => {
      closed = true
      cancelAnimationFrame(frame)
      resize.disconnect()
      dark.removeEventListener('change', paint)
      still.removeEventListener('change', paint)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('pointercancel', leave)
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointerup', up)
    }
  }, [text])

  return (
    <div className="dots" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  )
}
