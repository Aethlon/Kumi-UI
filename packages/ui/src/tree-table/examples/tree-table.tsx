import * as React from "react"

import { TreeTable, type TreeTableNode } from "@kumi/ui/tree-table"

const NODES: TreeTableNode[] = [
  {
    id: "hall-a",
    label: "Hall A",
    values: { kind: "Area", devices: "12" },
    children: [
      {
        id: "oven",
        label: "Reflow oven M2",
        values: { kind: "Device", devices: "—" },
        children: [
          { id: "zones", label: "Heating zones", values: { kind: "Subsystem", devices: "8" } },
          { id: "belt", label: "Conveyor belt", values: { kind: "Subsystem", devices: "1" } },
        ],
      },
      { id: "press", label: "Press station 9", values: { kind: "Device", devices: "—" } },
    ],
  },
  {
    id: "hall-b",
    label: "Hall B",
    values: { kind: "Area", devices: "7" },
    children: [{ id: "lathe", label: "Lathe spindle S2", values: { kind: "Device", devices: "—" } }],
  },
]

const STAGES: string[][] = [["hall-a"], ["hall-a", "oven"], ["hall-a", "oven", "hall-b"], ["hall-b"]]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function TreeTableExample() {
  const [expanded, setExpanded] = React.useState<string[]>(STAGES[0])
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setExpanded((current) => {
        const index = STAGES.findIndex((stage) => stage.join(",") === current.join(","))
        return STAGES[(index + 1) % STAGES.length]
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      data-autoplay={stopped ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <TreeTable
        caption="Plant hierarchy"
        columns={[
          { key: "label", label: "Node" },
          { key: "kind", label: "Kind" },
          { key: "devices", label: "Count", align: "right" },
        ]}
        nodes={NODES}
        expandedIds={expanded}
        onExpandedChange={(ids) => {
          setStopped(true)
          setExpanded(ids)
        }}
      />
    </div>
  )
}

export default TreeTableExample
