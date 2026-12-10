import { useState } from "react"

import { MergeRequestCard, type MergeRequestStatus } from "@kumi/ui/merge-request-card"

const OPTIONS: { value: MergeRequestStatus; label: string }[] = [
  { value: "open", label: "Open" },
  { value: "draft", label: "Draft" },
  { value: "merged", label: "Merged" },
]

export function MergeRequestCardExample() {
  const [status, setStatus] = useState<MergeRequestStatus>("open")
  return (
    <div className="grid w-full max-w-md gap-4">
      <MergeRequestCard
        title="Add bundle budget checks to CI"
        number={482}
        authorName="Mina Park"
        sourceBranch="feat/bundle-budget"
        targetBranch="main"
        status={status}
        checksPassed={status === "merged" ? 6 : 5}
        checksTotal={6}
        approvalsLabel="2 approvals"
        updatedLabel="2h ago"
      />
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Request status">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={status === option.value}
            onClick={() => setStatus(option.value)}
            className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
          >
            {option.label}
          </button>
        ))}
      </div>
      <MergeRequestCard
        title="Bump icons peer range"
        authorName="Leo Chen"
        sourceBranch="chore/icons"
        targetBranch="main"
        status="closed"
      />
    </div>
  )
}

export default MergeRequestCardExample
