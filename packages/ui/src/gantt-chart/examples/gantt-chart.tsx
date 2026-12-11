import * as React from "react"

import { GanttChart } from "@kumi/ui/gantt-chart"
import type { GanttTask } from "@kumi/ui/gantt-chart"

/* A four-phase product plan with real dates. Today (Dec 2026) falls inside
   the range, so the chart renders its today line. Each living stage advances
   the in-flight work one step. */
function tasksForStage(stage: number): GanttTask[] {
  const designProgress = [62, 81, 100][stage]
  const buildProgress = [34, 34, 52][stage]
  return [
    {
      label: "Discovery",
      start: "2026-11-16",
      end: "2026-12-04",
      progress: 100,
      status: "complete",
      assignee: "Mira Chen",
    },
    {
      label: "Design system",
      start: "2026-12-07",
      end: "2026-12-24",
      progress: designProgress,
      status: stage === 2 ? "complete" : "on-track",
      dependencies: ["Discovery"],
      assignee: "Ari Okafor",
    },
    {
      label: "Build core",
      start: "2027-01-04",
      end: "2027-02-12",
      progress: buildProgress,
      status: stage === 2 ? "on-track" : "at-risk",
      dependencies: ["Design system"],
      assignee: "Atlas squad",
    },
    {
      label: "Beta rollout",
      start: "2027-02-15",
      end: "2027-03-12",
      progress: 0,
      status: "pending",
      assignee: "Nadia Park",
    },
    {
      label: "Launch",
      start: "2027-03-19",
      milestone: true,
      status: "pending",
    },
  ]
}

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

export default function GanttChartDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((s) => (s + 1) % 3))

  return (
    <div {...loop}>
      <GanttChart tasks={tasksForStage(stage)} />
    </div>
  )
}
