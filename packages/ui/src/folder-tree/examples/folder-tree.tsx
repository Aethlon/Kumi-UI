import { useState } from "react"

import { FolderTree, type FolderTreeNode } from "@kumi/ui/folder-tree"

const NODES: FolderTreeNode[] = [
  {
    id: "design",
    label: "Design",
    count: 24,
    children: [
      { id: "tokens", label: "Tokens", count: 96 },
      {
        id: "screens",
        label: "Screens",
        count: 12,
        children: [
          { id: "onboarding", label: "Onboarding", count: 5 },
          { id: "settings-ui", label: "Settings" },
        ],
      },
    ],
  },
  {
    id: "docs",
    label: "Docs",
    count: 48,
    children: [{ id: "guides", label: "Guides", count: 9 }],
  },
]

export default function FolderTreeExample() {
  const [active, setActive] = useState<FolderTreeNode | null>(null)

  return (
    <div className="grid w-full min-w-0 gap-3">
      <FolderTree nodes={NODES} onSelect={setActive} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        FOLDER · {active ? active.label.toUpperCase() : "—"}
        {active?.count !== undefined ? ` · ${active.count} ITEMS` : ""}
      </p>
    </div>
  )
}
