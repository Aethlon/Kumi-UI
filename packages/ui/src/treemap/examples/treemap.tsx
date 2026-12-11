import * as React from "react"

import { Treemap } from "@kumi/ui/treemap"

const STAGES = [
  [
    { label: "Files", value: 25600 },
    { label: "Conversation", value: 15400 },
    { label: "Memory", value: 17900 },
    { label: "Tools", value: 9500 },
    { label: "System", value: 4200 },
  ],
  [
    { label: "Files", value: 18200 },
    { label: "Conversation", value: 22100 },
    { label: "Memory", value: 12400 },
    { label: "Tools", value: 14800 },
    { label: "System", value: 5100 },
  ],
  [
    { label: "Files", value: 22400 },
    { label: "Conversation", value: 9800 },
    { label: "Memory", value: 21300 },
    { label: "Tools", value: 7600 },
    { label: "System", value: 6300 },
  ],
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living preview: a calm autoplay cycles the source mix so the partition
   rebalances every few seconds. It pauses on hover/focus, hands over
   permanently on the first interaction, and stays static under
   prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (paused || handedOver || prefersReducedMotion()) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, intervalMs])

  const loopProps = {
    "data-autoplay": handedOver ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
  }
  return { loopProps, handOver: () => setHandedOver(true) }
}

export default function TreemapDemo() {
  const [index, setIndex] = React.useState(0)
  const { loopProps } = useLivingLoop(() => setIndex((current) => (current + 1) % STAGES.length))

  return (
    <div {...loopProps} className="w-full">
      <Treemap title="Context by source" items={STAGES[index]} />
    </div>
  )
}
