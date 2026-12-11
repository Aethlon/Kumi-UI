import * as React from "react"

import { SidebarToggle } from "@kumi/ui/sidebar-toggle"

/* Living preview: a calm autoplay of the primary state change (expanded /
   collapsed). It pauses on hover/focus, hands over permanently on the first
   user interaction, and stays static under prefers-reduced-motion. */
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

export default function SidebarToggleExample() {
  const [expanded, setExpanded] = React.useState(true)
  const loop = useLivingLoop(() => setExpanded((value) => !value))

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <SidebarToggle expanded={expanded} onExpandedChange={setExpanded} controlsId="demo-sidebar" />
        <SidebarToggle showLabel expanded={expanded} onExpandedChange={setExpanded} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          SIDEBAR / {expanded ? "OPEN" : "CLOSED"}
        </span>
      </div>
      <div className="flex min-w-0 gap-2">
        <div
          className="grid transition-[grid-template-columns,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{
            gridTemplateColumns: expanded ? "1fr" : "0fr",
            opacity: expanded ? 1 : 0,
          }}
        >
          <div className="min-w-0 overflow-hidden">
            <div
              id="demo-sidebar"
              className="w-36 rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground"
            >
              Sidebar content
            </div>
          </div>
        </div>
        <div className="min-w-0 flex-1 rounded-lg border border-border/35 bg-muted/40 px-3 py-2 text-sm font-normal text-muted-foreground">
          Main content {expanded ? "with" : "without"} the sidebar visible.
        </div>
      </div>
      <SidebarToggle defaultExpanded={false} variant="quiet" size="sm" label="Small sidebar toggle" />
    </div>
  )
}
