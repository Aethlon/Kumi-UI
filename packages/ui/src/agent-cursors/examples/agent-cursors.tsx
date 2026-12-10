import * as React from "react"

import { AgentCursors } from "@kumi/ui/agent-cursors"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentCursorsDemo() {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const buttons =
      rootRef.current?.querySelectorAll<HTMLButtonElement>('[data-slot="agent-cursor"] button') ?? []
    if (buttons.length === 0) return
    stepRef.current = (stepRef.current + 1) % buttons.length
    buttons[stepRef.current].click()
  })

  return (
    <div ref={rootRef} {...loop}>
      <AgentCursors
        title="RELAY-0420 · Postmortem draft"
        text={`Latency on checkout spiked to 1.8s at 08:41 UTC after the retry policy shipped without a backoff cap. The orchestrator routed run #A013F to the researcher first, who traced the storm to a tight retry loop in checkout/retry.ts.

The coder's patch caps backoff at two seconds with jitter and adds a circuit breaker after five consecutive failures. Reviewer sign-off is still pending on the rollback note, which needs to land before this ships to production.`}
        cursors={[
          {
            name: "Researcher",
            x: 14,
            y: 20,
            comment: "Trace matches the 08:41 spike in RELAY-0420 — see telemetry/export.csv.",
          },
          {
            name: "Coder",
            x: 52,
            y: 48,
            comment: "Backoff cap landed in checkout/retry.ts. Tests green on run #A013F.",
          },
          {
            name: "Reviewer",
            x: 72,
            y: 12,
            comment: "Needs a rollback note before this ships.",
          },
        ]}
      />
    </div>
  )
}
