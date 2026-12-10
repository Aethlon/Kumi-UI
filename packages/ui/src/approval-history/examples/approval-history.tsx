import * as React from "react"

import { ApprovalHistory } from "@kumi/ui/approval-history"
import type { ApprovalDecision } from "@kumi/ui/approval-history"

const BASE: ApprovalDecision[] = [
  { id: "d1", title: "Deploy RELAY-0420", decision: "approved", actor: "Maya Chen", time: "09:14", detail: "Production restart queued for 09:30." },
  { id: "d2", title: "Write settings.json", decision: "denied", actor: "Jonas Park", time: "08:57", detail: "Denied - secret rotation still pending." },
  { id: "d3", title: "Purge stale branches", decision: "expired", actor: "System", time: "08:40", detail: "No response within the 15 minute window." },
  { id: "d4", title: "Publish release notes", decision: "pending", actor: "Priya Nair", time: "09:31", detail: "Waiting on the final changelog entry." },
]

const LIVE_PENDING: ApprovalDecision = {
  id: "live",
  title: "Rotate API keys",
  decision: "pending",
  actor: "Priya Nair",
  time: "now",
  detail: "Waiting on the on-call signature.",
}

const LIVE_APPROVED: ApprovalDecision = {
  ...LIVE_PENDING,
  decision: "approved",
  detail: "Approved - keys rotated and archived.",
}

const PHASES: ApprovalDecision[][] = [BASE, [LIVE_PENDING, ...BASE], [LIVE_APPROVED, ...BASE]]
const INTERVAL = 2800

/* Living example: a new decision arrives and is then resolved. Hover/focus
   pauses, selecting a row hands over, reduced motion pins the first frame. */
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

export default function ApprovalHistoryDemo() {
  const { phase, rootProps } = useLivingCycle(PHASES.length)
  const [log, setLog] = React.useState("Select a decision to inspect it.")

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...rootProps}>
      <ApprovalHistory
        subtitle="Every gate on this run, newest first"
        decisions={PHASES[phase]}
        onSelect={(decision) =>
          setLog(`Selected: ${decision.title} - ${decision.decision} by ${decision.actor} at ${decision.time}.`)
        }
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
