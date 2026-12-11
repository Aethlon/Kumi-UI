import * as React from "react"

import { CircleCheckIcon, GitBranchIcon, ZapIcon, ActivityIcon, StarIcon } from "@kumi/icons"

import { IconStack, type IconStackItem } from "@kumi/ui/icon-stack"

const ITEMS: IconStackItem[] = [
  { label: "Checks passed", tone: "emerald", icon: <CircleCheckIcon size={16} /> },
  { label: "Branch main", tone: "sky", icon: <GitBranchIcon size={16} /> },
  { label: "Latency nominal", tone: "brand", icon: <ActivityIcon size={16} /> },
  { label: "Fast lane", tone: "amber", icon: <ZapIcon size={16} /> },
  { label: "Starred", tone: "violet", icon: <StarIcon size={16} /> },
]

const MAX_STAGES = [2, 3, 5] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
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

export default function IconStackExample() {
  const [stage, setStage] = React.useState(1)
  const loop = useLivingLoop(() => setStage((current) => (current + 1) % MAX_STAGES.length))
  const max = MAX_STAGES[stage]

  return (
    <div {...loop} className="flex w-full flex-col items-center gap-4">
      <IconStack items={ITEMS} max={max} size="default" label="Run signals" />
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {ITEMS.length} signals - showing {max}
      </p>
    </div>
  )
}
