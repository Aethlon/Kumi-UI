import * as React from "react"

import { FileExplorer, type FileNode } from "@kumi/ui/file-explorer"

const TREE: FileNode[] = [
  {
    name: "src",
    type: "folder",
    children: [
      { name: "App.tsx", type: "file" },
      {
        name: "components",
        type: "folder",
        children: [
          { name: "button.tsx", type: "file" },
          { name: "dialog.tsx", type: "file" },
        ],
      },
      { name: "index.css", type: "file" },
    ],
  },
  { name: "package.json", type: "file" },
]

const PATHS = ["src/App.tsx", "src/components/button.tsx", "src/components/dialog.tsx", "src/index.css", "package.json"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function FileExplorerDemo() {
  const [selected, setSelected] = React.useState("src/App.tsx")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setSelected((current) => {
        const index = PATHS.indexOf(current)
        return PATHS[(index + 1) % PATHS.length]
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
      <FileExplorer
        defaultExpanded={["src", "src/components"]}
        selected={selected}
        onSelect={(path) => setSelected(path)}
        onLongPress={(path) => setSelected(path)}
        tree={TREE}
      />
      <p aria-live="polite" className="mt-2 font-dotmatrix text-xs text-muted-foreground">
        SELECTED · {selected.toUpperCase()}
      </p>
    </div>
  )
}
