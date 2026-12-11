import * as React from "react"

import { GroupedTable, type GroupedTableGroup } from "@kumi/ui/grouped-table"

const GROUPS: GroupedTableGroup[] = [
  {
    id: "hall-a",
    label: "Hall A",
    meta: "2 devices",
    rows: [
      { id: "r1", values: { name: "Reflow oven M2", status: "Online", uptime: "99.2%" } },
      { id: "r2", values: { name: "Press station 9", status: "Standby", uptime: "61.8%" } },
    ],
  },
  {
    id: "hall-b",
    label: "Hall B",
    meta: "1 device",
    rows: [{ id: "r3", values: { name: "Lathe spindle S2", status: "Online", uptime: "87.4%" } }],
  },
]

const STAGES: string[][] = [[], ["hall-b"], ["hall-a", "hall-b"]]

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
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export function GroupedTableExample() {
  const [collapsedIds, setCollapsedIds] = React.useState<string[]>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setCollapsedIds(STAGES[stageRef.current])
  })

  return (
    <div className="w-full" {...loop}>
      <GroupedTable
        caption="Relays by hall · headers collapse"
        columns={[
          { key: "name", label: "Name" },
          { key: "status", label: "Status" },
          { key: "uptime", label: "Uptime", align: "right" },
        ]}
        groups={GROUPS}
        collapsedIds={collapsedIds}
        onCollapsedChange={setCollapsedIds}
      />
    </div>
  )
}

export default GroupedTableExample
