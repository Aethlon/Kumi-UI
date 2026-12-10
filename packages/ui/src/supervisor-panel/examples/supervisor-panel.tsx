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

  function decide(approval: SupervisorApproval, approved: boolean) {
    setApprovals((current) => current.filter((item) => item.id !== approval.id))
    setLastDecision(`${approved ? "Approved" : "Rejected"} · ${approval.title}`)
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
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
        {lastDecision || `${approvals.length} approvals pending`}
      </p>
    </div>
  )
}
