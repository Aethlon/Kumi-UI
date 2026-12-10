import * as React from "react"

import { WorkspacePanel, type WorkspacePanelMember } from "@kumi/ui/workspace-panel"

const INITIAL: WorkspacePanelMember[] = [
  { id: "jenit", name: "Jenit Patel", role: "Owner" },
  { id: "atlas", name: "Atlas", role: "Indexer" },
  { id: "beacon", name: "Beacon", role: "Reviewer" },
]

export default function WorkspacePanelExample() {
  const [members, setMembers] = React.useState(INITIAL)
  const [opened, setOpened] = React.useState<string | null>(null)

  const invite = () => {
    const next = members.length + 1
    setMembers((list) => [...list, { id: `member-${next}`, name: `Member ${next}`, role: "Contributor" }])
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <WorkspacePanel
        name="Aethlon"
        slug="aethlon/core"
        plan="Team"
        members={members}
        projects={12}
        storageUsed="4.2 GiB"
        storageTotal="of 25 GiB"
        onInvite={invite}
        onOpenMember={(member) => setOpened(member.name)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        MEMBERS / {members.length} · OPENED / {opened ? opened.toUpperCase() : "NONE"}
      </p>
    </div>
  )
}
