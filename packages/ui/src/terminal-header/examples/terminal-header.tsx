import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TerminalHeader, type TerminalHeaderStatus } from "@kumi/ui/terminal-header"

const STATUSES: TerminalHeaderStatus[] = ["running", "done", "idle", "error"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function TerminalHeaderExample() {
  const [index, setIndex] = React.useState(0)
  const [closed, setClosed] = React.useState(false)
  const status = STATUSES[index % STATUSES.length]
  const loop = useLivingLoop(() => {
    setIndex((value) => value + 1)
  })

  if (closed) {
    return (
      <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
        <p className="rounded-2xl border border-border/35 bg-card px-4 py-6 text-center text-sm font-normal text-muted-foreground">
          Terminal closed.
        </p>
        <Button type="button" size="sm" variant="secondary" onClick={() => setClosed(false)} className="self-start">
          Reopen terminal
        </Button>
      </div>
    )
  }

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <TerminalHeader
        title="kumi — zsh"
        subtitle="~/grid"
        branch="main"
        status={status}
        onClose={() => {
          loop.handOver()
          setClosed(true)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Status: {status}
      </p>
    </div>
  )
}
