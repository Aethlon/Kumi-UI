import * as React from "react"

import { DelegationChain, type DelegationChainNode } from "@kumi/ui/delegation-chain"

const CHAIN: DelegationChainNode[] = [
  { id: "root", agent: "Orchestrator", task: "Ship the settings consolidation", status: "running", runId: "A100", elapsed: "08:42" },
  { id: "builder", agent: "Builder", task: "Rewrite the settings panels", status: "running", runId: "A101", elapsed: "04:10" },
  { id: "reviewer", agent: "Reviewer", task: "Verify keyboard traversal", status: "waiting", runId: "A102" },
  { id: "docs", agent: "Scribe", task: "Document the new controls", status: "done", runId: "A099", elapsed: "01:57" },
]

export default function DelegationChainExample() {
  const [activeId, setActiveId] = React.useState("builder")
  const active = CHAIN.find((node) => node.id === activeId)
  return (
    <div className="flex w-full flex-col gap-3">
      <DelegationChain chain={CHAIN} activeId={activeId} onSelect={(node) => setActiveId(node.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {active ? active.agent.toUpperCase() : "NONE"} · {CHAIN.length} NODES
      </p>
    </div>
  )
}
