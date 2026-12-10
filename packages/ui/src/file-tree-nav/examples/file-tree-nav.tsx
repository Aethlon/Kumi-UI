import * as React from "react"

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

const ORDER: FileTreeNode[] = [NODES[0].children![0], NODES[0].children![1], NODES[0].children![2], NODES[1].children![0], NODES[2]]
const IDS = ORDER.map((node) => node.id)

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function FileTreeNavExample() {
  const [active, setActive] = React.useState<FileTreeNode | null>(ORDER[0])
  const [activeId, setActiveId] = React.useState<string | null>("button")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setActiveId((current) => {
        const index = IDS.indexOf(current ?? "")
        const next = IDS[(index + 1) % IDS.length]
        const node = ORDER.find((entry) => entry.id === next) ?? null
        setActive(node)
        return next
      })
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  function handleActive(node: FileTreeNode) {
    setStopped(true)
    setActiveId(node.id)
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
      <FileTreeNav
        nodes={NODES}
        expandedIds={["src", "assets"]}
        activeId={activeId}
        onActiveChange={handleActive}
        onLongPress={handleActive}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE · {active ? active.label.toUpperCase() : "BUTTON.TSX"}
      </p>
    </div>
  )
}
