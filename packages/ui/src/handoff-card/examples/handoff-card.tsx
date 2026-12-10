import * as React from "react"

import { HandoffCard, type HandoffStatus } from "@kumi/ui/handoff-card"

const STATUSES: HandoffStatus[] = ["pending", "working", "accepted"]
const LOOP_MS = 2600

/* Calm autoplay: cycles state every ~2.6s, pauses on hover/focus, hands over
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

export default function HandoffCardDemo() {
  const [index, setIndex] = React.useState(0)
  const { handOver, loopProps } = useLivingLoop(() => {
    setIndex((current) => (current + 1) % STATUSES.length)
  })
  const status = STATUSES[index] ?? "pending"

  return (
    <div
      className="grid gap-4"
      {...loopProps}
      onClickCapture={handOver}
    >
      <HandoffCard
        key={`live-${index}`}
        from="Explorer"
        to="Builder"
        task="Implement the settings consolidation from the mapped file list - start with the shared token store."
        status={status}
      />
      <HandoffCard
        from="Builder"
        to="Reviewer"
        task="Verify the patch against the quality gate and flag any token or type regressions."
        status="accepted"
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Live handoff · {status} · accept or hover to hold
      </p>
    </div>
  )
}
