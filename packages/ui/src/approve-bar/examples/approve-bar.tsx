import { useState } from "react"

import { ApproveBar, type Approver } from "@kumi/ui/approve-bar"

const INITIAL: Approver[] = [
  { name: "Priya Nair", status: "approved" },
  { name: "Sam Ortiz", status: "pending" },
  { name: "Leo Chen", status: "pending" },
]

export function ApproveBarExample() {
  const [approvers, setApprovers] = useState(INITIAL)
  const approveNext = () =>
    setApprovers((current) => {
      const index = current.findIndex((approver) => approver.status === "pending")
      if (index < 0) return current
      return current.map((approver, i) => (i === index ? { ...approver, status: "approved" as const } : approver))
    })
  return (
    <div className="grid w-full max-w-md gap-4">
      <ApproveBar approvers={approvers} requiredApprovals={2} />
      <button
        type="button"
        onClick={approveNext}
        className="inline-flex h-8 w-fit items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        Next reviewer approves
      </button>
      <ApproveBar
        approvers={[
          { name: "Mina Park", status: "approved" },
          { name: "Tom Reid", status: "changes-requested" },
        ]}
        requiredApprovals={1}
      />
    </div>
  )
}

export default ApproveBarExample
