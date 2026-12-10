import * as React from "react"

import { TreeView, type TreeNode } from "@kumi/ui/tree-view"

const NODES: TreeNode[] = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "app", label: "App.tsx" },
      { id: "lib", label: "lib", children: [{ id: "utils", label: "utils.ts" }] },
    ],
  },
  { id: "pkg", label: "package.json" },
]

const IDS = ["app", "utils", "lib", "pkg", "src"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function TreeViewDemo() {
  const [selected, setSelected] = React.useState("app")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setSelected((current) => {
        const index = IDS.indexOf(current)
        return IDS[(index + 1) % IDS.length]
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <TreeView
        defaultExpanded={["src", "lib"]}
        selected={selected}
        onSelect={(id) => setSelected(id)}
        onLongPress={(id) => setSelected(id)}
        nodes={NODES}
      />
      <p aria-live="polite" className="mt-2 font-dotmatrix text-xs text-muted-foreground">
        SELECTED · {selected.toUpperCase()}
      </p>
    </div>
  )
}
