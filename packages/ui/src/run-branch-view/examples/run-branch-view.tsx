import * as React from "react"

import { RunBranchView } from "@kumi/ui/run-branch-view"
import type { RunBranch } from "@kumi/ui/run-branch-view"

const INITIAL: RunBranch[] = [
  { id: "main", label: "main", agent: "Atlas", status: "current", head: "cp_42", updatedAt: "09:41", detail: "Main line — settings consolidation in progress." },
  { id: "beta", label: "beta-try", agent: "Bea", status: "running", head: "cp_38", updatedAt: "09:36", detail: "Trying the compact layout variant." },
  { id: "docs", label: "docs-pass", agent: "Atlas", status: "done", head: "cp_35", updatedAt: "09:12", detail: "Documentation pass, merged back at cp_35." },
]

export default function RunBranchViewDemo() {
  const [branches, setBranches] = React.useState(INITIAL)
  const [log, setLog] = React.useState("Select a branch, or fork one to add it here.")

  function fork(id: string) {
    const source = branches.find((b) => b.id === id)
    if (!source) return
    const label = `${source.label}-fork`
    setBranches((prev) => [
      ...prev.map((b) => (b.status === "current" ? { ...b, status: "running" as const } : b)),
      { id: `fork-${label}`, label, agent: source.agent, status: "current" as const, head: source.head, updatedAt: "now", detail: `Forked from ${source.label} at ${source.head ?? "its head"}.` },
    ])
    setLog(`Forked ${source.label} → ${label} is now the current branch.`)
  }

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <RunBranchView branches={branches} currentBranchId={branches.find((b) => b.status === "current")?.id} onForkBranch={fork} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
