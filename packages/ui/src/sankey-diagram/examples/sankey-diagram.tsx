import { useEffect, useRef, useState, type KeyboardEvent } from "react"

import { SankeyDiagram } from "@kumi/ui/sankey-diagram"

const RUNS = [
  { source: "Search", target: "Done", value: 40 },
  { source: "Search", target: "Review", value: 10 },
  { source: "Draft", target: "Done", value: 25 },
  { source: "Draft", target: "Review", value: 15 },
]

const TOKENS = [
  { source: "Input", target: "Used", value: 62 },
  { source: "Input", target: "Cached", value: 18 },
  { source: "Tools", target: "Used", value: 12 },
  { source: "Tools", target: "Cached", value: 8 },
]

const VIEWS = [
  { key: "runs", title: "Run flow", links: RUNS },
  { key: "tokens", title: "Token flow", links: TOKENS },
] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [handedOver, setHandedOver] = useState(false)
  const stepRef = useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  useEffect(() => {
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
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key !== "Tab") setHandedOver(true)
    },
  }
}

export default function SankeyDiagramDemo() {
  const [viewIndex, setViewIndex] = useState(0)
  const stageRef = useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % VIEWS.length
    setViewIndex(stageRef.current)
  })
  const view = VIEWS[viewIndex]

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <SankeyDiagram links={[...view.links]} title={view.title} />
    </div>
  )
}
