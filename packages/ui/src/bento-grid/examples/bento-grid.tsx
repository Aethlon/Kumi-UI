import * as React from "react"

import { BentoGrid, BentoGridItem } from "@kumi/ui/bento-grid"
import { Button } from "@kumi/ui/button"

const tileData: Record<string, { title: string; meta: string; span: "1" | "2"; surface: "default" | "muted" | "accent" }> = {
  runs: { title: "Active runs", meta: "12 RUNNING", span: "2", surface: "default" },
  done: { title: "Completed", meta: "384 TODAY", span: "1", surface: "muted" },
  spend: { title: "Token spend", meta: "1.2M / MONTH", span: "1", surface: "accent" },
  health: { title: "Fleet health", meta: "99.98% UPTIME", span: "2", surface: "default" },
  queue: { title: "Queued", meta: "7 WAITING", span: "1", surface: "muted" },
  alerts: { title: "Needs you", meta: "3 OPEN", span: "1", surface: "default" },
}

const INITIAL_ORDER = Object.keys(tileData)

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

export default function BentoGridExample() {
  const [order, setOrder] = React.useState(INITIAL_ORDER)
  const [gap, setGap] = React.useState<"md" | "lg">("md")
  const [showAlerts, setShowAlerts] = React.useState(true)

  const rotate = () => setOrder(([first, ...rest]) => [...rest, first!])
  const loop = useLivingLoop(rotate)

  return (
    <div {...loop.loopProps} className="grid w-full gap-3 p-1">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={rotate}>Rotate tiles</Button>
        <Button size="sm" variant="outline" aria-pressed={gap === "lg"} onClick={() => setGap(gap === "md" ? "lg" : "md")}>
          Gap: {gap}
        </Button>
        <Button size="sm" variant="ghost" aria-pressed={showAlerts} onClick={() => setShowAlerts((value) => !value)}>
          Alerts tile: {showAlerts ? "on" : "off"}
        </Button>
      </div>
      <BentoGrid columns="4" gap={gap}>
        {order.map((key) => {
          if (key === "alerts" && !showAlerts) return null
          const tile = tileData[key]!
          return (
            <BentoGridItem key={key} colSpan={tile.span} surface={tile.surface}>
              <p className="text-sm font-normal">{tile.title}</p>
              <p className="mt-1 font-dotmatrix text-xs opacity-70">{tile.meta}</p>
            </BentoGridItem>
          )
        })}
      </BentoGrid>
      <p className="font-dotmatrix text-xs text-muted-foreground">ORDER: {order.join(" / ").toUpperCase()}</p>
    </div>
  )
}
