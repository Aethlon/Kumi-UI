import * as React from "react"

import { CancelActions } from "@kumi/ui/cancel-actions"

const STATUSES = [
  "Editing in progress — nothing discarded yet",
  "Unsaved changes will be lost if you discard",
  "Draft is backed up — safe to cancel",
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function CancelActionsDemo() {
  const [outcome, setOutcome] = React.useState(STATUSES[0] as string)
  const [discards, setDiscards] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setOutcome((current) => STATUSES[(STATUSES.indexOf(current) + 1) % STATUSES.length] as string)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="grid w-full max-w-lg gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <CancelActions
        cancelLabel="Keep editing"
        discardLabel="Discard draft"
        status={outcome}
        onCancel={() => setOutcome("Cancelled — edits kept in this demo")}
        onDiscard={() => {
          setOutcome("Draft discarded")
          setDiscards((value) => value + 1)
        }}
      />
      <p className="flex flex-wrap items-center gap-2 text-xs font-normal text-muted-foreground">
        Discard arms on the first press and only fires on the confirming press.
        <span className="font-dotmatrix tabular-nums">discarded ×{discards}</span>
      </p>
    </div>
  )
}
