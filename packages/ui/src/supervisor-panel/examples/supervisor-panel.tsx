import * as React from "react"

import { SupervisorPanel, type SupervisorApproval } from "@kumi/ui/supervisor-panel"

const WORKERS = [
  { id: "builder", name: "Builder", status: "running" as const, task: "settings.tsx" },
  { id: "explorer", name: "Explorer", status: "running" as const, task: "call graph" },
  { id: "reviewer", name: "Reviewer", status: "waiting" as const, task: "handoff review" },
]

const INITIAL_APPROVALS: SupervisorApproval[] = [
  {
    id: "deploy-staging",
    title: "Deploy preview to staging",
    requester: "Builder",
    detail: "2 files · no secrets",
  },
  {
    id: "merge-pr-214",
    title: "Merge PR #214",
    requester: "Reviewer",
    detail: "CI green · 3 checks",
  },
]

export default function SupervisorPanelExample() {
  const [approvals, setApprovals] = React.useState(INITIAL_APPROVALS)
  const [lastDecision, setLastDecision] = React.useState("")
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)
  const approvalsRef = React.useRef(approvals)
  approvalsRef.current = approvals

  function decide(approval: SupervisorApproval, approved: boolean) {
    setApprovals((current) => current.filter((item) => item.id !== approval.id))
    setLastDecision(`${approved ? "Approved" : "Rejected"} · ${approval.title}`)
  }

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (paused.current) return
      const first = approvalsRef.current[0]
      if (!first) {
        setApprovals(INITIAL_APPROVALS)
        setLastDecision("")
        return
      }
      setApprovals((current) => current.filter((item) => item.id !== first.id))
      setLastDecision(`Approved · ${first.title}`)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
      onFocusCapture={() => {
        paused.current = true
      }}
      onBlurCapture={() => {
        paused.current = false
      }}
      onPointerDown={() => setAuto(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") setAuto(false)
      }}
    >
      <SupervisorPanel
        workers={WORKERS}
        approvals={approvals}
        onApprove={(approval) => decide(approval, true)}
        onReject={(approval) => decide(approval, false)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {lastDecision || `${approvals.length} approvals pending`} · {auto ? "AUTO" : "MANUAL"}
      </p>
    </div>
  )
}
