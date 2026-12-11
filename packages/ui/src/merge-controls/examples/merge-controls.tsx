import * as React from "react"

import { MergeControls, type MergeStrategy } from "@kumi/ui/merge-controls"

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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export function MergeControlsExample() {
  const [canMerge, setCanMerge] = React.useState(true)
  const [lastMerge, setLastMerge] = React.useState("No merge requested yet")
  const onMerge = (strategy: MergeStrategy) => setLastMerge(`Merge requested: ${strategy}`)
  const loop = useLivingLoop(() => setCanMerge((value) => !value))

  return (
    <div {...loop} className="grid w-full max-w-md gap-4">
      <MergeControls
        canMerge={canMerge}
        blockedReason="1 check is still running"
        checksLabel={canMerge ? "6/6 CHECKS PASSING" : "5/6 CHECKS PASSING"}
        onMerge={onMerge}
      />
      <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground" role="status">
        LAST MERGE: {lastMerge.toUpperCase()}
      </p>
    </div>
  )
}

export default MergeControlsExample
