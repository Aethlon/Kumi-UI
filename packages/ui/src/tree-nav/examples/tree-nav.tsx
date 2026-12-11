import * as React from "react"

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

const LABELS: Record<string, string> = {
  overview: "Overview",
  runs: "Runs",
  settings: "Settings",
  team: "Team",
  billing: "Billing",
}

/* Deterministic stage the living example steps through: selection advances
   and the Settings branch opens midway so the reveal is visible. */
const STAGES: Array<{ selected: string; expanded: string[] }> = [
  { selected: "overview", expanded: ["workspace"] },
  { selected: "runs", expanded: ["workspace"] },
  { selected: "settings", expanded: ["workspace", "settings"] },
  { selected: "team", expanded: ["workspace", "settings"] },
  { selected: "billing", expanded: ["workspace", "settings"] },
]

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

export default function TreeNavExample() {
  const [selectedId, setSelectedId] = React.useState<string | null>(STAGES[0]!.selected)
  const [expandedIds, setExpandedIds] = React.useState<string[]>(STAGES[0]!.expanded)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    const stage = STAGES[stageRef.current]!
    setSelectedId(stage.selected)
    setExpandedIds(stage.expanded)
  })

  return (
    <div {...loop} className="grid w-full min-w-0 gap-3">
      <TreeNav
        nodes={NODES}
        selectedId={selectedId}
        expandedIds={expandedIds}
        onSelect={(node) => setSelectedId(node.id)}
        onExpandedChange={setExpandedIds}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED · {(selectedId ? (LABELS[selectedId] ?? selectedId) : "—").toUpperCase()} · OPEN
        BRANCHES · {expandedIds.length}
      </p>
    </div>
  )
}
