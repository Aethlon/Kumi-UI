import * as React from "react"

import { TabList } from "@kumi/ui/tab-list"

const ORDER = ["overview", "telemetry", "logs"] as const

/* Living preview: a calm autoplay moving the active tab and panel. It pauses
   on hover/focus, hands over permanently on the first user interaction, and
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

export default function TabListExample() {
  const [value, setValue] = React.useState<string>("overview")
  const valueRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    valueRef.current = (valueRef.current + 1) % ORDER.length
    setValue(ORDER[valueRef.current])
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <TabList
        value={value}
        onValueChange={(next) => {
          setValue(next)
          const index = ORDER.indexOf(next as (typeof ORDER)[number])
          if (index >= 0) valueRef.current = index
        }}
        items={[
          { id: "overview", label: "Overview" },
          { id: "telemetry", label: "Telemetry" },
          { id: "logs", label: "Logs" },
          { id: "archived", label: "Archived", disabled: true },
        ]}
        panels={[
          {
            id: "overview",
            content: (
              <div className="rounded-lg border border-border/35 bg-card p-3">
                <p className="font-normal text-muted-foreground">
                  System overview with live aggregate state.
                </p>
                <p className="mt-2 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  NODES / 12 - RELAYS / 4
                </p>
              </div>
            ),
          },
          {
            id: "telemetry",
            content: (
              <div className="rounded-lg border border-border/35 bg-card p-3">
                <p className="font-normal text-muted-foreground">
                  Streaming values from active relay channels.
                </p>
                <p className="mt-2 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  UPLINK / 99.2% - JITTER / 0.4MS
                </p>
              </div>
            ),
          },
          {
            id: "logs",
            content: (
              <div className="rounded-lg border border-border/35 bg-card p-3">
                <p className="font-normal text-muted-foreground">
                  Last operator events across the workspace.
                </p>
                <p className="mt-2 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  LAST EVENT / 08:41:32
                </p>
              </div>
            ),
          },
        ]}
      />
    </div>
  )
}

export { TabListExample }
