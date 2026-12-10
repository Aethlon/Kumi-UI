import * as React from "react"

import { HandoffSwimlanes } from "@kumi/ui/handoff-swimlanes"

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

export default function HandoffSwimlanesDemo() {
  const [cycle, setCycle] = React.useState(0)
  const board = React.useRef<HTMLDivElement>(null)
  const { handOver, loopProps } = useLivingLoop(() => {
    const gate = board.current?.querySelector<HTMLButtonElement>("[aria-label^='Approve gate']")
    if (gate && gate.getAttribute("aria-pressed") === "false") gate.click()
    else setCycle((current) => current + 1)
  })

  return (
    <div
      ref={board}
      className="flex w-full flex-col gap-3"
      {...loopProps}
      onPointerDownCapture={handOver}
      onKeyDownCapture={handOver}
    >
      <HandoffSwimlanes
        key={cycle}
        title="Execution swimlanes"
        subtitle="Click the diamond gate to approve"
        lanes={["Operator", "Orchestrator", "Patcher", "Shell"]}
        steps={[
          { id: "s1", lane: "Operator", label: "Prompt run", col: 0, nextIds: ["s2"] },
          { id: "s2", lane: "Orchestrator", label: "Plan DAG", col: 1, nextIds: ["s3"] },
          { id: "s3", lane: "Patcher", label: "Edit retry.ts", col: 2, nextIds: ["s4"] },
          { id: "s4", lane: "Operator", label: "Prod gate", col: 3, kind: "approval", nextIds: ["s5"] },
          { id: "s5", lane: "Shell", label: "Deploy canary", col: 4 },
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Gate cycle {cycle + 1} · approve it yourself to take over
      </p>
    </div>
  )
}
