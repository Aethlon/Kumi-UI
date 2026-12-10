import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SwarmStatus, type SwarmStatusMember } from "@kumi/ui/swarm-status"

const INITIAL: SwarmStatusMember[] = [
  { id: "scout", name: "Scout", status: "running", task: "Mapping the workspace" },
  { id: "builder", name: "Builder", status: "running", task: "Patching the meter" },
  { id: "checker", name: "Checker", status: "waiting", task: "Awaiting a diff to review" },
  { id: "scribe", name: "Scribe", status: "done", task: "Drafted the release note" },
]

const SEQUENCE: SwarmStatusMember["status"][] = ["idle", "running", "waiting", "done"]

function nextStatus(status: SwarmStatusMember["status"]): SwarmStatusMember["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "idle"
}

export function SwarmStatusExample() {
  const [members, setMembers] = React.useState(INITIAL)

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <SwarmStatus
        label="Release swarm"
        meta="UPDATED 08:42 · RUN R-1042"
        members={members}
        onAdvanceMember={(id) =>
          setMembers((prev) =>
            prev.map((m) => (m.id === id ? { ...m, status: nextStatus(m.status) } : m)),
          )
        }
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
