import * as React from "react"

import { InlineGroup, type InlineGroupSeparator } from "@kumi/ui/inline-group"

const SEPARATORS: InlineGroupSeparator[] = ["dot", "slash", "dash", "pipe", "none"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2400) {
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

export default function InlineGroupExample() {
  const [separatorIndex, setSeparatorIndex] = React.useState(0)
  const loop = useLivingLoop(() =>
    setSeparatorIndex((index) => (index + 1) % SEPARATORS.length),
  )
  const separator = SEPARATORS[separatorIndex]

  return (
    <div className="flex w-full max-w-md flex-col gap-3" {...loop}>
      <InlineGroup separator={separator} align="start" label="Run facts">
        <span className="text-sm font-normal">Run A013F</span>
        <span className="font-dotmatrix text-xs text-muted-foreground">08:42</span>
        <span className="text-sm font-normal text-muted-foreground">3 checks</span>
        <span className="font-dotmatrix text-xs text-rx-emerald">PASS</span>
      </InlineGroup>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Separator {separator} - align start
      </p>
    </div>
  )
}
