import * as React from "react"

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

const ORDER: FolderTreeNode[] = [
  NODES[0].children![0],
  NODES[0].children![1].children![0],
  NODES[0].children![1],
  NODES[0],
  NODES[1].children![0],
  NODES[1],
]
const IDS = ORDER.map((node) => node.id)

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function FolderTreeExample() {
  const [active, setActive] = React.useState<FolderTreeNode | null>(null)
  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setSelectedId((current) => {
        const index = IDS.indexOf(current ?? "")
        const next = IDS[(index + 1) % IDS.length]
        setActive(ORDER.find((entry) => entry.id === next) ?? null)
        return next
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  function handleSelect(node: FolderTreeNode) {
    setStopped(true)
    setSelectedId(node.id)
    setActive(node)
  }

  return (
    <div
      className="grid w-full min-w-0 gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <FolderTree
        nodes={NODES}
        expandedIds={["design", "screens", "docs"]}
        selectedId={selectedId}
        onSelect={handleSelect}
        onLongPress={handleSelect}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        FOLDER · {active ? active.label.toUpperCase() : "—"}
        {active?.count !== undefined ? ` · ${active.count} ITEMS` : ""}
      </p>
    </div>
  )
}
