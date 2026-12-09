'use client'

import { useEffect, useRef } from 'react'

// Wraps a demo and lets its CSS animations run once, when it first scrolls
// into view. Until then they sit paused on their first frame (see .demo in
// globals.css). Without script or with reduced motion, the demo just shows
// its finished state.
export default function Reveal({ className = '', children, ...rest }) {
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
  return <div ref={ref} className={`demo ${className}`} {...rest}>{children}</div>
}
