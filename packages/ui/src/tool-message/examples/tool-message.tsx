import * as React from "react"

import { ToolMessage, type ToolMessageStatus } from "@kumi/ui/tool-message"

/* Living example: the tool status advances running → done → error → done on
   a calm 2.6s loop; hover/focus pauses it, any interaction (including the
   header toggle) hands over permanently, and reduced motion pins running. */
const SEQUENCE: ToolMessageStatus[] = ["running", "done", "error", "done"]

function useCalmLoop(steps: number, intervalMs = 2600) {
  const [tick, setTick] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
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
    if (handedOver || paused || reduced || steps < 2) return
    const timer = window.setInterval(() => setTick((value) => (value + 1) % steps), intervalMs)
    return () => window.clearInterval(timer)
  }, [handedOver, paused, reduced, steps, intervalMs])

  const loopActive = !handedOver && !paused && !reduced
  return {
    tick,
    loopActive,
    handedOver,
    holdProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setHandedOver(true),
      onKeyDownCapture: () => setHandedOver(true),
    },
  }
}

export default function ToolMessageExample() {
  const { tick, loopActive, handedOver, holdProps } = useCalmLoop(SEQUENCE.length)
  const status = SEQUENCE[tick % SEQUENCE.length] as ToolMessageStatus

  return (
    <div
      data-example="tool-message"
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      {...holdProps}
      className="flex w-full min-w-0 max-w-md flex-col gap-3"
    >
      <ToolMessage toolName="search_docs" status={status} time="08:41">
        12 hits in 84ms — top hit: relay-heartbeat.md
      </ToolMessage>
      <span aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        status: {status}
      </span>
    </div>
  )
}
