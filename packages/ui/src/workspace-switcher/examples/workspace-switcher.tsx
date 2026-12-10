import * as React from "react"

import { WorkspaceSwitcher, type WorkspaceSwitcherWorkspace } from "@kumi/ui/workspace-switcher"

const INITIAL: WorkspaceSwitcherWorkspace[] = [
  { id: "acme", name: "Acme Labs", plan: "Team" },
  { id: "personal", name: "Personal", plan: "Free" },
]

export default function WorkspaceSwitcherDemo() {
  const [workspaces, setWorkspaces] = React.useState(INITIAL)
  const [current, setCurrent] = React.useState("acme")

  const createWorkspace = () => {
    const id = `workspace-${workspaces.length + 1}`
    setWorkspaces((list) => [...list, { id, name: `Workspace ${list.length + 1}`, plan: "Free" }])
    setCurrent(id)
  }

  return (
    <div className="flex flex-col gap-3">
      <WorkspaceSwitcher workspaces={workspaces} value={current} onValueChange={(id) => setCurrent(id)} onCreate={createWorkspace} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        WORKSPACE / {workspaces.find((workspace) => workspace.id === current)?.name.toUpperCase() ?? "NONE"} · {workspaces.length} TOTAL
      </p>
    </div>
  )
}
