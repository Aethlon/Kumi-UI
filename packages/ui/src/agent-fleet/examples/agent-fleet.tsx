import * as React from "react"

import { AgentFleet } from "@kumi/ui/agent-fleet"

const AGENTS = [
  {
    name: "Orchestrator",
    model: "Opus 4.5",
    role: "Plans and delegates",
    status: "running" as const,
    subagents: 4,
    cost: "$0.42",
    duration: "06:18",
    steps: [
      { label: "Researcher", detail: "DONE", status: "complete" as const },
      { label: "Coder", detail: "STEP 3/5", status: "running" as const },
      { label: "Reviewer", detail: "QUEUED", status: "idle" as const },
    ],
  },
  {
    name: "Researcher",
    model: "Sonnet 4.5",
    role: "Traces and runbooks",
    status: "complete" as const,
    subagents: 2,
    cost: "$0.18",
    duration: "02:41",
    steps: [
      { label: "Trace reader", detail: "1,284 CHUNKS", status: "complete" as const },
      { label: "Runbook summariser", detail: "RELAY-0420", status: "complete" as const },
    ],
  },
  {
    name: "Coder",
    model: "GPT-5",
    role: "Writes the patch",
    status: "running" as const,
    subagents: 3,
    cost: "$0.31",
    duration: "03:52",
    steps: [
      { label: "Editor", detail: "checkout/retry.ts", status: "running" as const },
      { label: "Test runner", detail: "QUEUED", status: "idle" as const },
    ],
  },
  {
    name: "Reviewer",
    model: "Gemini 2.5",
    role: "Checks the diff",
    status: "idle" as const,
    cost: "$0.00",
    duration: "00:00",
  },
]

/* Selecting a tile widens it and reveals its tree summary; selecting it again
   collapses the rail back. */
export default function AgentFleetDemo() {
  const [selected, setSelected] = React.useState("Orchestrator")

  return (
    <div className="flex w-full flex-col gap-3">
      <AgentFleet
        title="Run #A013F · RELAY-0420"
        agents={AGENTS}
        onSelect={(agent) => setSelected(agent?.name ?? "none")}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Expanded · {selected}
      </p>
    </div>
  )
}
