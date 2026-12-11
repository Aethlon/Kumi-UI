import * as React from "react"

import { AuditTrail, type AuditTrailEntry } from "@kumi/ui/audit-trail"

/* Living preview: appends one deterministic entry every 2.6s, then resets.
   Pauses on hover/focus, hands over permanently on the first interaction,
   and stays static under prefers-reduced-motion. */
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

const BASE: AuditTrailEntry[] = [
  { id: "e1", actor: { name: "Mara Jensen", role: "Data steward" }, action: "created dataset", target: "cohort_q3 · 4,182 rows", timestamp: "2026-09-14 · 08:42 UTC", hash: "sha256 · 9f2c7a…a41b", kind: "creation", location: "eu-west-1" },
  { id: "e2", actor: { name: "Dev Patel", role: "Analyst" }, action: "changed schema", target: "added column region_code", timestamp: "2026-09-14 · 09:02 UTC", hash: "sha256 · 77d0…04be", kind: "change" },
  { id: "e3", actor: { name: "Priya Nair", role: "Approver" }, action: "approved export", target: "cohort_q3.csv", timestamp: "2026-09-14 · 09:15 UTC", hash: "sha256 · b3e8…19f0", kind: "approval", status: "verified" },
  { id: "e4", actor: { name: "System policy", role: "Automation" }, action: "flagged access", target: "unusual sign-in location", timestamp: "2026-09-14 · 09:31 UTC", hash: "sha256 · cc33…d201", kind: "flag", status: "flagged" },
]

const APPENDED: AuditTrailEntry[] = [
  { id: "e5", actor: { name: "Dev Patel", role: "Analyst" }, action: "exported dataset", target: "cohort_q3.csv", timestamp: "2026-09-14 · 09:44 UTC", hash: "sha256 · 51aa…e903", kind: "export" },
  { id: "e6", actor: { name: "Mara Jensen", role: "Data steward" }, action: "viewed lineage", target: "cohort_q3 upstream sources", timestamp: "2026-09-14 · 09:48 UTC", hash: "sha256 · 8d10…77c2", kind: "change" },
]

const STAGES: AuditTrailEntry[][] = [BASE, [...BASE, APPENDED[0]], [...BASE, ...APPENDED]]

export function AuditTrailExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-lg flex-col gap-3">
      <AuditTrail
        title="cohort_q3 lineage"
        description="Newest last. Verify any hash inline to confirm the chain."
        entries={STAGES[stage % STAGES.length]}
      />
    </div>
  )
}

export default AuditTrailExample
