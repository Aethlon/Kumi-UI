import * as React from "react"
import { ArrowClockwise, Copy } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { Toolbar, ToolbarSeparator } from "@kumi/ui/toolbar"
import { CheckIcon } from "@kumi/icons"

const ACTIONS = [
  { id: "approve", label: "Approve" },
  { id: "duplicate", label: "Duplicate" },
  { id: "retry", label: "Retry" },
] as const

/* Living preview: a calm autoplay moving the pressed action (the active
   button fills). It pauses on hover/focus, hands over permanently on the
   first user interaction, and stays static under prefers-reduced-motion. */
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

export default function ToolbarDemo() {
  const [active, setActive] = React.useState<string>("approve")
  const activeRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    activeRef.current = (activeRef.current + 1) % ACTIONS.length
    setActive(ACTIONS[activeRef.current].id)
  })

  function select(id: string) {
    setActive(id)
    activeRef.current = ACTIONS.findIndex((entry) => entry.id === id)
  }

  return (
    <div {...loop.loopProps} className="flex flex-col gap-3">
      <Toolbar label="Selection actions">
        <Button
          type="button"
          variant={active === "approve" ? "default" : "ghost"}
          size="sm"
          aria-pressed={active === "approve"}
          onClick={() => select("approve")}
        >
          <CheckIcon />
          Approve
        </Button>
        <Button
          type="button"
          variant={active === "duplicate" ? "default" : "ghost"}
          size="sm"
          aria-pressed={active === "duplicate"}
          onClick={() => select("duplicate")}
        >
          <Copy weight="light" />
          Duplicate
        </Button>
        <ToolbarSeparator />
        <Button
          type="button"
          variant={active === "retry" ? "default" : "ghost"}
          size="sm"
          aria-pressed={active === "retry"}
          onClick={() => select("retry")}
        >
          <ArrowClockwise weight="light" />
          Retry
        </Button>
      </Toolbar>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ACTION / {active.toUpperCase()}
      </p>
    </div>
  )
}
