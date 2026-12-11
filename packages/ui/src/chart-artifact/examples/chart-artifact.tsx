import * as React from "react"

import { ChartArtifact } from "@kumi/ui/chart-artifact"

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

export default function ChartArtifactDemo() {
  const [kind, setKind] = React.useState<"bar" | "line">("bar")
  const loop = useLivingLoop(() => setKind((current) => (current === "bar" ? "line" : "bar")))

  return (
    <div {...loop.loopProps} className="flex w-full flex-col gap-4">
      <ChartArtifact
        title="Weekly active relays"
        version="V2"
        kind={kind}
        data={[
          { label: "MON", value: 118 },
          { label: "TUE", value: 134 },
          { label: "WED", value: 129 },
          { label: "THU", value: 147 },
          { label: "FRI", value: 162 },
          { label: "SAT", value: 158 },
          { label: "SUN", value: 171 },
        ]}
      />
      <ChartArtifact
        title="Latency p95 by hour"
        kind="line"
        data={[
          { label: "00", value: 182 },
          { label: "04", value: 164 },
          { label: "08", value: 171 },
          { label: "12", value: 205 },
          { label: "16", value: 198 },
          { label: "20", value: 176 },
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        WEEKLY RELAYS AS {kind.toUpperCase()} CHART
      </p>
    </div>
  )
}
