import * as React from "react"

import { ToolActivity } from "@kumi/ui/tool-activity"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const BASE_TOOLS = [
  { name: "web_search", color: "brand", calls: [3, 5, 2, 6, 4, 1, 0, 5, 7, 4, 6, 3, 2, 5] },
  { name: "read_file", color: "sky", calls: [4, 3, 6, 2, 5, 0, 1, 4, 3, 6, 5, 4, 3, 6] },
  { name: "shell", color: "violet", calls: [1, 2, 4, 3, 6, 2, 2, 3, 5, 4, 7, 5, 4, 6] },
  { name: "browser", color: "amber", calls: [0, 1, 2, 1, 3, 0, 0, 2, 1, 3, 2, 1, 0, 2] },
]

export default function ToolActivityDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % 3))
  const tools = BASE_TOOLS.map((tool) => ({
    ...tool,
    calls: tool.calls.map((calls, index) =>
      index === tool.calls.length - 1 ? Math.min(8, calls + stage) : calls,
    ),
  }))

  return (
    <div {...loop.loopProps} className="w-full">
      <ToolActivity
        days={[
          "Mon 24",
          "Tue 25",
          "Wed 26",
          "Thu 27",
          "Fri 28",
          "Sat 29",
          "Sun 30",
          "Mon 1",
          "Tue 2",
          "Wed 3",
          "Thu 4",
          "Fri 5",
          "Sat 6",
          "Sun 7",
        ]}
        tools={tools}
      />
    </div>
  )
}
