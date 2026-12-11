import * as React from "react"

import { CollapseToggle } from "@kumi/ui/collapse-toggle"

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

export default function CollapseToggleExample() {
  const [expanded, setExpanded] = React.useState(false)
  const loop = useLivingLoop(() => setExpanded((value) => !value))

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 gap-2">
      <CollapseToggle
        label="Run details"
        expanded={expanded}
        onExpandedChange={(next) => {
          loop.handOver()
          setExpanded(next)
        }}
        controlsId="demo-details"
      />
      <div
        id="demo-details"
        data-slot="collapse-toggle-region"
        data-open={expanded || undefined}
        className="grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
        style={{ gridTemplateRows: expanded ? "1fr" : "0fr", opacity: expanded ? 1 : 0 }}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            aria-hidden={!expanded}
            className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground"
          >
            Duration <span className="font-dotmatrix text-xs text-foreground">08:42</span> · 3 steps ·
            finished clean.
          </div>
        </div>
      </div>
      <CollapseToggle label="Advanced options" defaultExpanded variant="quiet" size="sm" />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SECTION / {expanded ? "OPEN" : "CLOSED"}
      </p>
    </div>
  )
}

export { CollapseToggleExample }
