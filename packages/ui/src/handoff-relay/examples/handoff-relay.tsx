import * as React from "react"

import { HandoffRelay, type RelayHop } from "@kumi/ui/handoff-relay"

const HOPS: RelayHop[] = [
  { id: "h1", agent: "Triage", role: "Intake", log: "Classified ticket SEV-2 and pulled trace", duration: "0.4s" },
  { id: "h2", agent: "Scout", role: "Lookup", log: "Isolated retry spike to checkout/retry.ts", duration: "1.8s" },
  { id: "h3", agent: "Patcher", role: "Edit", log: "Added jittered exponential backoff cap", duration: "2.3s" },
  { id: "h4", agent: "Verifier", role: "QA", log: "Verified 42/42 regression specs", duration: "1.5s" },
]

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

export default function HandoffRelayDemo() {
  const relayRef = React.useRef<HTMLDivElement>(null)
  const step = React.useRef(0)
  const { handOver, loopProps } = useLivingLoop(() => {
    const buttons = relayRef.current?.querySelectorAll<HTMLButtonElement>("[data-hop]")
    if (!buttons || buttons.length === 0) return
    step.current = (step.current + 1) % HOPS.length
    buttons[step.current]?.click()
  })

  return (
    <div
      ref={relayRef}
      className="flex w-full flex-col gap-3"
      {...loopProps}
      onPointerDownCapture={handOver}
      onKeyDownCapture={handOver}
    >
      <HandoffRelay hops={HOPS} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Relay autoplays hop by hop · interact to take over
      </p>
    </div>
  )
}
