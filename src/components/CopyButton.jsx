'use client'

import { useEffect, useState } from 'react'
import { Button } from '@ui-sdk/react/button'

export default function CopyButton({ value }) {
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
