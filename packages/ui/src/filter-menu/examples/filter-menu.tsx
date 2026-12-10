import * as React from "react"

import { FilterMenu } from "@kumi/ui/filter-menu"

const STAGES: string[][] = [
  ["failed", "auth"],
  ["running"],
  ["failed", "running", "auth"],
  [],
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
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function FilterMenuDemo() {
  const [value, setValue] = React.useState<string[]>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })

  return (
    <div {...loop}>
      <FilterMenu
        groups={[
          {
            id: "status",
            label: "Status",
            options: [
              { value: "failed", label: "Failed", count: 12 },
              { value: "running", label: "Running", count: 4 },
              { value: "completed", label: "Completed", count: 128 },
            ],
          },
          {
            id: "source",
            label: "Source",
            options: [
              { value: "auth", label: "Auth service", count: 9 },
              { value: "billing", label: "Billing", count: 3 },
              { value: "telemetry", label: "Telemetry", count: 21 },
            ],
          },
          {
            id: "window",
            label: "Window",
            options: [
              { value: "1h", label: "Last hour" },
              { value: "24h", label: "Last 24 hours" },
              { value: "7d", label: "Last 7 days" },
            ],
          },
        ]}
        value={value}
        onChange={setValue}
      />
    </div>
  )
}
