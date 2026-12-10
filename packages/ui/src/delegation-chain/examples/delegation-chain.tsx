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
  const [handoff, setHandoff] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const active = CHAIN.find((node) => node.id === activeId)

  React.useEffect(() => {
    if (handoff || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      setActiveId((value) => {
        const index = CHAIN.findIndex((node) => node.id === value)
        return CHAIN[(index + 1) % CHAIN.length]?.id ?? "root"
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [handoff, paused])

  return (
    <div
      className="flex w-full flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <DelegationChain
        chain={CHAIN}
        activeId={activeId}
        onSelect={(node) => {
          setHandoff(true)
          setActiveId(node.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {active ? active.agent.toUpperCase() : "NONE"} · {CHAIN.length} NODES
      </p>
    </div>
  )
}
