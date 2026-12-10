import * as React from "react"

import { CharCount } from "@kumi/ui/char-count"

const PRESETS = [
  "Ship the weekly digest at nine.",
  "Short note",
  "A longer update that walks through the launch checklist, the migration window, and who owns the rollback call before Friday.",
  "x".repeat(295),
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function CharCountExample() {
  const [text, setText] = React.useState(PRESETS[0] as string)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setText((current) => PRESETS[(PRESETS.indexOf(current) + 1) % PRESETS.length] as string)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <CharCount
        value={text}
        onChange={(next) => {
          setStopped(true)
          setText(next)
        }}
        maxLength={280}
        label="Message"
      />
      <CharCount showInput={false} count={text.length} maxLength={280} variant="quiet" size="sm" />
      <p className="text-sm font-normal text-muted-foreground">
        The bar fills toward the limit, turns amber near it and rose over it — always beside the printed
        count. Readout-only mode mirrors the same count without a second field.
      </p>
    </div>
  )
}

export default CharCountExample
