import * as React from "react"

import { ApprovalGates } from "@kumi/ui/approval-gates"
import type { ApprovalGateDecision, ApprovalGateItem } from "@kumi/ui/approval-gates"

const GATE_A: ApprovalGateItem = {
  id: "g1",
  agent: "Growth agent",
  tool: "mailer.send",
  action: "Email 1,284 trial users",
  args: '{ "segment": "trial-14d", "template": "pricing-v2", "batch": 500 }',
  risk: "high",
  holdsSteps: 2,
  beforeThis: [
    "Updated enterprise & pro copy in pricing.ts",
    "Verified Stripe checkout webhook events in staging",
  ],
  touches: ["campaigns/trial-14d", "mailer/pricing-v2.mjml"],
}

const GATE_B: ApprovalGateItem = {
  id: "g2",
  agent: "Coder",
  tool: "git.apply",
  action: "Change prices in pricing.ts",
  args: '{ "file": "src/config/pricing.ts", "proMonthly": 49 }',
  risk: "medium",
  holdsSteps: 1,
  beforeThis: ["Ran billing unit suite (18/18 green)"],
  touches: ["src/config/pricing.ts", "tests/pricing.test.ts"],
}

const DECIDED: ApprovalGateDecision[] = [
  {
    id: "d-prev",
    agent: "Coder",
    action: "Run the database migration",
    decision: "approved",
    time: "6m ago",
    args: '{ "migration": "20261209_add_tier_limits", "concurrent": true }',
  },
]

const PHASES: ApprovalGateItem[][] = [
  [GATE_A, GATE_B],
  [GATE_B, GATE_A],
]
const INTERVAL = 2800

/* Living example: the top gate alternates so both cards are seen. Hover or
   focus pauses, deciding hands over for good, reduced motion pins the first
   order. */
function useLivingCycle(length: number, interval = INTERVAL) {
  const [phase, setPhase] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || held || reduced) return undefined
    const id = window.setInterval(() => setPhase((value) => (value + 1) % length), interval)
    return () => window.clearInterval(id)
  }, [paused, held, reduced, length, interval])

  const rootProps: React.HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | number> = {
    "data-living-example": "",
    "data-phase": phase,
    "data-loop": held ? "held" : reduced ? "reduced" : paused ? "paused" : "playing",
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDown: () => setHeld(true),
    onKeyDown: (event) => {
      if (["Enter", " ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
        setHeld(true)
      }
    },
  }

  return { phase, rootProps }
}

export default function ApprovalGatesDemo() {
  const { phase, rootProps } = useLivingCycle(PHASES.length)

  return (
    <div className="w-full" {...rootProps}>
      <ApprovalGates
        title="Approvals"
        subtitle="Launch the new pricing page"
        gates={PHASES[phase]}
        decided={DECIDED}
      />
    </div>
  )
}
