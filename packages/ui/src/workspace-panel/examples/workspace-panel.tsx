import * as React from "react"

import { Button } from "@kumi/ui/button"
import { WorkspacePanel, type WorkspacePanelMember } from "@kumi/ui/workspace-panel"

const INITIAL: WorkspacePanelMember[] = [
  { id: "jenit", name: "Jenit Patel", role: "Owner" },
  { id: "atlas", name: "Atlas", role: "Indexer" },
  { id: "beacon", name: "Beacon", role: "Reviewer" },
  { id: "cinder", name: "Cinder", role: "Builder" },
  { id: "delta", name: "Delta", role: "Tester" },
  { id: "echo", name: "Echo", role: "Docs" },
]

const TOTAL_GIB = 25
const STEP_GIB = 4.2

export default function WorkspacePanelExample() {
  const [members, setMembers] = React.useState(INITIAL)
  const [opened, setOpened] = React.useState<string | null>(null)
  const [usedGib, setUsedGib] = React.useState(4.2)

  const invite = () => {
    setMembers((list) => {
      const next = list.length + 1
      return [...list, { id: `member-${next}`, name: `Member ${next}`, role: "Contributor" }]
    })
  }

  const cycleStorage = () => {
    setUsedGib((used) =>
      used + STEP_GIB > TOTAL_GIB ? 0 : Math.round((used + STEP_GIB) * 10) / 10,
    )
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <WorkspacePanel
        name="Aethlon"
        slug="aethlon/core"
        plan="Team"
        members={members}
        projects={12}
        storageUsed={`${usedGib.toFixed(1)} GiB`}
        storageTotal={`of ${TOTAL_GIB} GiB`}
        onInvite={invite}
        onOpenMember={(member) => setOpened(member.name)}
      />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={cycleStorage}
          className="min-h-11 sm:min-h-7"
        >
          Cycle storage
        </Button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        MEMBERS / {members.length} · OPENED / {opened ? opened.toUpperCase() : "NONE"} · STORAGE
        / {usedGib.toFixed(1)} GIB
      </p>
    </div>
  )
}
