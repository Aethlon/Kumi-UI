import * as React from "react"

import { Button } from "@kumi/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@kumi/ui/card"
import { useDemoValues } from "@kumi/ui/playground"

type CardValues = { size: "default" | "sm" }

const STAGES = [
  { state: "ACTIVE", throttle: "62%", updated: "08:41:32" },
  { state: "ACTIVE", throttle: "74%", updated: "08:42:10" },
  { state: "PAUSED", throttle: "0%", updated: "08:43:05" },
  { state: "ACTIVE", throttle: "81%", updated: "08:44:48" },
] as const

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

export default function CardDemo() {
  const v = useDemoValues<CardValues>("card")
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage]

  return (
    <div {...loop.loopProps} className="w-full max-w-sm">
      <Card size={v.size} className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="font-normal">Relay 0420</CardTitle>
          <CardDescription>Primary uplink channel</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-1 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
            <p>STATE / {current.state}</p>
            <p>THROTTLE / {current.throttle}</p>
            <p>UPDATED / {current.updated}</p>
          </div>
        </CardContent>
        <CardFooter className="gap-2">
          <Button variant="ghost" size="sm" className="min-h-11">
            Inspect
          </Button>
          <Button size="sm" className="min-h-11">
            Deploy
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
