'use client'

import { useEffect } from 'react'
import { SEEN_KEY } from '../lib/entrance.js'

// Marks the entrance animation as played for this browser session, once it
// has had time to run (see lib/entrance.js).
export default function Seen() {
  useEffect(() => {
    const t = setTimeout(() => {
      try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* storage may be blocked */ }
    }, 1200)
    return () => clearTimeout(t)
  }, [])
  return null
}
