import * as React from "react"

import { HandoffPanel, type HandoffState } from "@kumi/ui/handoff-panel"

const STATES: HandoffState[] = ["pending", "accepted", "declined"]
const LOOP_MS = 2800

/* Calm autoplay: cycles state every ~2.8s, pauses on hover/focus, hands over
   permanently on interaction, and never runs under reduced motion. */
function useLivingLoop(tick: () => void) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  React.useEffect(() => {
    tickRef.current = tick
  })
  React.useEffect(() => {
    if (paused || handedOver) return
    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null
    if (media?.matches) return
    const timer = window.setInterval(() => tickRef.current(), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [paused, handedOver])
  return {
    handOver: () => setHandedOver(true),
    loopProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function HandoffPanelDemo() {
  const [state, setState] = React.useState<HandoffState>("pending")
  const { handOver, loopProps } = useLivingLoop(() => {
    setState((current) => STATES[(STATES.indexOf(current) + 1) % STATES.length] ?? "pending")
  })

  return (
    <div
      className="flex w-full max-w-lg flex-col gap-3"
      {...loopProps}
      onClickCapture={handOver}
    >
      <HandoffPanel
        fromName="Atlas"
        fromRole="planner"
        toName="Scout"
        toRole="executor"
        summary="Plan for the checkout refactor is ready. Three files are already migrated; the payment step still needs a closer look before deploy."
        meta="#H-221 · 09:41"
        state={state}
        onAccept={() => setState("accepted")}
        onDecline={() => setState("declined")}
      />
      <button
        type="button"
        onClick={() => setState("pending")}
        className="min-h-11 w-fit text-xs font-normal text-muted-foreground underline-offset-4 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:min-h-7"
      >
        Reset demo
      </button>
    </div>
  )
}
