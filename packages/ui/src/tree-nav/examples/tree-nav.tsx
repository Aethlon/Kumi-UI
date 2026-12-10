import { useState } from "react"

import { TreeNav, type TreeNavNode } from "@kumi/ui/tree-nav"

const NODES: TreeNavNode[] = [
  {
    id: "workspace",
    label: "Workspace",
    badge: "4",
    children: [
      { id: "overview", label: "Overview" },
      { id: "runs", label: "Runs", badge: "12" },
      {
        id: "settings",
        label: "Settings",
        children: [
          { id: "team", label: "Team" },
          { id: "billing", label: "Billing", badge: "PRO" },
        ],
      },
    ],
  },
  { id: "archive", label: "Archive", disabled: true },
]

export default function TreeNavExample() {
  const [selected, setSelected] = useState<TreeNavNode | null>(null)
  const [openCount, setOpenCount] = useState(1)

  return (
    <div className="grid w-full min-w-0 gap-3">
      <TreeNav
        nodes={NODES}
        onSelect={setSelected}
        onExpandedChange={(ids) => setOpenCount(ids.length)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED · {selected ? selected.label.toUpperCase() : "—"} · OPEN BRANCHES · {openCount}
      </p>
    </div>
  )
}
