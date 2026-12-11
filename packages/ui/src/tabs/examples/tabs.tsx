import * as React from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kumi/ui/tabs"
import { useDemoValues } from "@kumi/ui/playground"

type TabsValues = { variant: "default" | "line" }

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

export default function TabsDemo() {
  const v = useDemoValues<TabsValues>("tabs")
  const [value, setValue] = React.useState<string>("overview")
  const valueRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    valueRef.current = (valueRef.current + 1) % ORDER.length
    setValue(ORDER[valueRef.current])
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <Tabs
        value={value}
        onValueChange={(next) => {
          if (typeof next !== "string") return
          setValue(next)
          const index = ORDER.indexOf(next as (typeof ORDER)[number])
          if (index >= 0) valueRef.current = index
        }}
        className="max-w-md"
      >
        <TabsList variant={v.variant}>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="telemetry">Telemetry</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-5">
          <p className="font-normal text-sm text-muted-foreground">
            System overview with live aggregate state.
          </p>
          <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
            NODES / 12 · RELAYS / 4
          </p>
        </TabsContent>
        <TabsContent value="telemetry" className="mt-5">
          <p className="font-normal text-sm text-muted-foreground">
            Streaming values from active relay channels.
          </p>
          <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
            UPLINK / 99.2% · JITTER / 0.4MS
          </p>
        </TabsContent>
        <TabsContent value="logs" className="mt-5">
          <p className="font-normal text-sm text-muted-foreground">
            Recent operator and system events.
          </p>
          <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
            LAST EVENT / 08:41:32
          </p>
        </TabsContent>
      </Tabs>
    </div>
  )
}
