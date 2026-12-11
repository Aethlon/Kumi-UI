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

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
    onKeyDownCapture: () => setHandedOver(true),
  }
}

export default function TreeViewDemo() {
  const [selected, setSelected] = React.useState("app")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % IDS.length
    setSelected(IDS[stageRef.current]!)
  })

  return (
    <div {...loop} className="w-full min-w-0">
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
