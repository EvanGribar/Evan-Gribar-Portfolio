'use client'

import { useEffect, useRef } from 'react'

// A demo in its tinted panel, with a caption. Its CSS animations run once,
// when it first scrolls into view (they sit paused on their first frame until
// then, see .demo in callsign.css), and "Replay" runs them again. Without
// script, or with reduced motion, the demo just shows its finished state.
export default function Reveal({ className = '', caption, crop = false, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { el.dataset.play = ''; return }
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.dataset.play = ''
      io.disconnect()
    }, { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const replay = () => {
    const el = ref.current
    el.dataset.play = ''
    for (const a of el.getAnimations({ subtree: true })) { a.cancel(); a.play() }
  }
  return (
    <figure ref={ref} className={`demo ${className}`}>
      <div className={`panel${crop ? ' crop' : ''}`} {...rest}>
        {children}
        <button type="button" className="replay" onClick={replay}>Replay</button>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
