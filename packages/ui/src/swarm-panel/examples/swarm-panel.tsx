import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SwarmPanel, type SwarmPanelMember } from "@kumi/ui/swarm-panel"

const INITIAL: SwarmPanelMember[] = [
  { id: "scout", name: "Scout", role: "RESEARCH", status: "running", task: "Mapping the workspace", meta: "R-1042 · 02:18" },
  { id: "builder", name: "Builder", role: "CODER", status: "running", task: "Patching the meter", meta: "R-1042 · 01:47" },
  { id: "checker", name: "Checker", role: "REVIEWER", status: "waiting", task: "Awaiting a diff to review", meta: "R-1042 · 00:31" },
  { id: "scribe", name: "Scribe", role: "RESEARCHER", status: "done", task: "Drafted the release note", meta: "R-1042 · 03:02" },
]

const SEQUENCE: SwarmPanelMember["status"][] = ["idle", "running", "waiting", "done"]

function nextStatus(status: SwarmPanelMember["status"]): SwarmPanelMember["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "idle"
}

export function SwarmPanelExample() {
  const [members, setMembers] = React.useState(INITIAL)

  const advance = (id: string) =>
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: nextStatus(m.status) } : m)),
    )

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <SwarmPanel
        title="Release swarm"
        subtitle="Four agents on run R-1042 — advance a member to cycle its status"
        members={members}
        onAdvanceMember={advance}
      />
      <div className="flex gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setMembers(INITIAL)}
        >
          Reset swarm
        </Button>
      </div>
    </div>
  )
}

export function SwarmPanelEmptyExample() {
  return (
    <SwarmPanel title="Release swarm" subtitle="No agents have joined this run yet" members={[]} />
  )
}
