import * as React from "react"

import { UrlInput } from "@kumi/ui/url-input"

/* Deterministic 2.6s loop (4 × 650ms) through the field's primary states:
   empty, invalid, valid, then a second valid address. */
const VALUES = ["", "example.com/docs", "https://example.com/docs", "https://acme.dev/pricing"] as const
const STEP_MS = 650

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function UrlInputDemo() {
  const [value, setValue] = React.useState<string>(() => (prefersReducedMotion() ? VALUES[2] : VALUES[0]))
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setValue((current) => {
        const at = VALUES.indexOf(current as (typeof VALUES)[number])
        return VALUES[(at + 1) % VALUES.length] ?? VALUES[0]
      })
    }, STEP_MS)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  const host = (() => {
    try {
      return new URL(value).hostname
    } catch {
      return "—"
    }
  })()

  return (
    <div
      className="grid w-full max-w-sm gap-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <UrlInput
        label="Website"
        hint="Include the protocol — https:// works best."
        value={value}
        onValueChange={(next) => {
          setStopped(true)
          setValue(next)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span key={host + value.length} className="s02-pop-in inline-block motion-reduce:animate-none">
          HOST {host} · {value.length} CHARS
        </span>
      </p>
      <p className="text-xs font-normal text-muted-foreground">
        Valid addresses earn the emerald tick; invalid ones shake once and explain themselves.
      </p>
    </div>
  )
}
