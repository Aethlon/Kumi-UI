import * as React from "react"
import { useReducedMotion } from "motion/react"
import { ArrowClockwiseIcon as ArrowClockwise } from "@kumi/icons"

import { Button } from "@kumi/ui/button"
import { AgentBadge } from "@kumi/ui/agent-badge"
import { AgentPanelHeader, type AgentPanelHeaderStatus } from "@kumi/ui/agent-panel-header"

const STATUS_CYCLE: AgentPanelHeaderStatus[] = ["running", "complete", "paused", "error", "idle"]

/* Calm autoplay: advances status + count every 2.6s, pauses on hover/focus and
   hands over for good once the user acts. Reduced motion stays static. */
function useLivingDemo(tick: () => void, intervalMs = 2600) {
  const reduceMotion = useReducedMotion()
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver, intervalMs])

  return {
    "data-living": reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentPanelHeaderExample() {
  const [refreshes, setRefreshes] = React.useState(0)
  const [statusIndex, setStatusIndex] = React.useState(0)
  const [sticky, setSticky] = React.useState(false)
  const status = STATUS_CYCLE[statusIndex]
  const living = useLivingDemo(() => {
    setStatusIndex((current) => (current + 1) % STATUS_CYCLE.length)
    setRefreshes((current) => current + 1)
  })

  return (
    <div {...living} className="flex w-full max-w-lg flex-col gap-3">
      <div className="overflow-hidden rounded-xl border border-border/35 bg-card">
        <AgentPanelHeader
          title="Atlas"
          agentName="Atlas"
          subtitle="Indexer · workspace sources"
          meta="RUN #A013F · 00:04:12"
          count={14 + refreshes}
          status={status}
          sticky={sticky}
          badges={<AgentBadge model="ATLAS-2" tone="sky" size="sm" />}
          actions={
            <Button
              type="button"
              size="sm"
              variant="secondary"
              className="min-h-9 sm:min-h-7"
              onClick={() => setRefreshes((current) => current + 1)}
            >
              <ArrowClockwise data-icon="inline-start" weight="light" />
              Refresh
            </Button>
          }
        />
        <p className="px-3.5 py-3 text-sm font-normal text-muted-foreground sm:px-4">
          Panel body sits below the header hairline. Refreshes so far: {refreshes}.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={sticky ? "default" : "secondary"}
          aria-pressed={sticky}
          className="min-h-9 sm:min-h-7"
          onClick={() => setSticky((current) => !current)}
        >
          Sticky header
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          Refreshes / {refreshes} · Status / {status}
        </span>
      </div>
    </div>
  )
}
