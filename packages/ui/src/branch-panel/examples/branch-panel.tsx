import * as React from "react"

import { BranchPanel, type BranchPanelBranch } from "@kumi/ui/branch-panel"

const BRANCHES: BranchPanelBranch[] = [
  { id: "main", name: "main", current: true, ahead: 0, behind: 0, upstream: "origin/main", updatedAt: "2h ago" },
  { id: "feat-diff", name: "feat/diff-viewer-pro", ahead: 3, behind: 1, upstream: "origin/feat/diff-viewer-pro", updatedAt: "12m ago" },
  { id: "fix-tests", name: "fix/flaky-tests", ahead: 1, behind: 4, upstream: "origin/fix/flaky-tests", updatedAt: "1d ago" },
  { id: "docs", name: "docs/agents", ahead: 0, behind: 0, updatedAt: "3d ago" },
]

export default function BranchPanelDemo() {
  const [selected, setSelected] = React.useState<BranchPanelBranch>(BRANCHES[0])

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <BranchPanel branches={BRANCHES} onSelect={setSelected} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Selected · {selected.name}
      </p>
    </div>
  )
}
