import { useState } from "react"

import { FileTreeNav, type FileTreeNode } from "@kumi/ui/file-tree-nav"

const NODES: FileTreeNode[] = [
  {
    id: "src",
    label: "src",
    kind: "folder",
    count: 3,
    children: [
      { id: "button", label: "button.tsx", kind: "code" },
      { id: "theme", label: "theme.css", kind: "code" },
      { id: "readme", label: "README.md", kind: "doc" },
    ],
  },
  {
    id: "assets",
    label: "assets",
    kind: "folder",
    count: 2,
    children: [
      { id: "hero", label: "hero.png", kind: "image" },
      { id: "logo", label: "logo.svg", kind: "image" },
    ],
  },
  { id: "notes", label: "notes.txt", kind: "file" },
]

export default function FileTreeNavExample() {
  const [active, setActive] = useState<FileTreeNode | null>(null)

  return (
    <div className="grid w-full min-w-0 gap-3">
      <FileTreeNav nodes={NODES} defaultActiveId="button" onActiveChange={setActive} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE · {active ? active.label.toUpperCase() : "BUTTON.TSX"}
      </p>
    </div>
  )
}
