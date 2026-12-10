import * as React from "react"

import { ApprovalChain } from "@kumi/ui/approval-chain"
import type { Approver } from "@kumi/ui/approval-chain"

const INITIAL: Approver[] = [
  { id: "maya", name: "Maya Chen", role: "Tech lead", state: "approved", time: "09:14" },
  { id: "jonas", name: "Jonas Park", role: "Security", state: "waiting" },
  { id: "priya", name: "Priya Nair", role: "Release manager", state: "pending" },
]

export default function ApprovalChainDemo() {
  const [approvers, setApprovers] = React.useState(INITIAL)
  const [log, setLog] = React.useState("Waiting on Jonas Park.")

  function advance(id: string, state: "approved" | "denied") {
    const at = approvers.findIndex((a) => a.id === id)
    const next = approvers.map((a, i) =>
      i === at ? { ...a, state, time: "now" } : i === at + 1 && state === "approved" ? { ...a, state: "waiting" as const } : a,
    )
    setApprovers(next)
    const actor = next[at]
    setLog(state === "approved" ? `${actor.name} approved — ${next[at + 1]?.name ?? "chain complete"}.` : `${actor.name} denied — chain blocked.`)
  }

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <ApprovalChain
        approvers={approvers}
        subtitle="Deploy RELAY-0420 — three signatures required"
        onApprove={(id) => advance(id, "approved")}
        onDeny={(id) => advance(id, "denied")}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
