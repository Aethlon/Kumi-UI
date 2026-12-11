import * as React from "react"

import { ProgressNav } from "@kumi/ui/progress-nav"

const items = [
  { id: "workspace", label: "Workspace", description: "Name and region" },
  { id: "relay", label: "Relay", description: "Node and channel" },
  { id: "keys", label: "Keys", description: "API credentials" },
  { id: "launch", label: "Launch", description: "Review and enable" },
]

/* Living preview: calm 2.6s autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, static under
   prefers-reduced-motion, timers cleaned up on unmount. */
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
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function ProgressNavExample() {
  const [current, setCurrent] = React.useState(1)
  const stageRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % items.length
    setCurrent(stageRef.current)
  })

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-4">
      <ProgressNav
        items={items}
        current={current}
        label="Setup"
        onSelect={(index) => {
          stageRef.current = index
          setCurrent(index)
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        CURRENT / {items[current]?.id.toUpperCase()}
      </p>
    </div>
  )
}

export { ProgressNavExample }
