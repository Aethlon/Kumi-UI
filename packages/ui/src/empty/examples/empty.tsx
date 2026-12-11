import * as React from "react"
import { LayersIcon as Stack } from "@kumi/icons"

import { Button } from "@kumi/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@kumi/ui/empty"
import { useDemoValues } from "@kumi/ui/playground"

type EmptyValues = { variant: "default" | "icon" }

const SCENARIOS = [
  {
    title: "No telemetry yet",
    description: "Runs will appear here once the agent fleet reports in.",
  },
  {
    title: "No relays connected",
    description: "Pair a relay to start collecting live values.",
  },
  {
    title: "Nothing scheduled",
    description: "New windows appear here as soon as they are booked.",
  },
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

export default function EmptyDemo() {
  const v = useDemoValues<EmptyValues>("empty")
  const [cycle, setCycle] = React.useState(0)
  const loop = useLivingLoop(() => setCycle((current) => (current + 1) % SCENARIOS.length))
  const scenario = SCENARIOS[cycle] ?? SCENARIOS[0]

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <Empty className="h-64">
        <EmptyHeader>
          <EmptyMedia variant={v.variant}>
            <Stack size={16} weight="light" />
          </EmptyMedia>
          <EmptyTitle>{scenario?.title}</EmptyTitle>
        </EmptyHeader>
        <EmptyContent>
          <EmptyDescription>{scenario?.description}</EmptyDescription>
          <Button
            size="sm"
            variant="outline"
            className="min-h-11 active:scale-[0.98]"
            onClick={() => loop.handOver()}
          >
            Configure source
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}
