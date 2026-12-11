import * as React from "react"

import { CompliancePanel, type ComplianceControl } from "@kumi/ui/compliance-panel"

/* Living preview: control statuses advance deterministically, the score bar
   tweens, and selection is user-driven. The loop pauses on hover/focus,
   hands over permanently on the first interaction, and stays static under
   prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const BASE: ComplianceControl[] = [
  { id: "c1", label: "MFA enforced for admins", framework: "SOC 2 · CC6.1", status: "pass", detail: "Verified 12 days ago" },
  { id: "c2", label: "Session timeout ≤ 15 min", framework: "SOC 2 · CC6.6", status: "fail", detail: "Currently 60 min" },
  { id: "c3", label: "Quarterly access review", framework: "ISO 27001 · A.9.2", status: "warning", detail: "Due Friday" },
  { id: "c4", label: "Vendor risk reassessment", framework: "GDPR · Art. 28", status: "pending" },
  { id: "c5", label: "Encryption at rest", framework: "SOC 2 · CC6.7", status: "pass", detail: "AES-256 · KMS managed" },
]

const STAGES: ComplianceControl[][] = [
  BASE,
  BASE.map((control) =>
    control.id === "c2"
      ? { ...control, status: "pass" as const, detail: "Remediated just now" }
      : control,
  ),
  BASE.map((control) =>
    control.id === "c3"
      ? { ...control, status: "pass" as const, detail: "Review signed off" }
      : control.id === "c5"
        ? { ...control, status: "warning" as const, detail: "Key rotation due" }
        : control,
  ),
]

export function CompliancePanelExample() {
  const [stage, setStage] = React.useState(0)
  const [lastSelected, setLastSelected] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => setStage((prev) => (prev + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <CompliancePanel
        title="Q3 readiness"
        description="Controls are scored live as their status changes."
        controls={STAGES[stage] ?? BASE}
        onControlSelect={(control) => setLastSelected(control.label)}
      />
      <span aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
        {lastSelected ? `SELECTED · ${lastSelected.toUpperCase()}` : "SELECT A CONTROL"}
      </span>
    </div>
  )
}

export default CompliancePanelExample
