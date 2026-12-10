import * as React from "react"

import { Bell, Copy } from "@phosphor-icons/react"

import { IconButton } from "@kumi/ui/icon-button"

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

export default function IconButtonDemo() {
  const [watching, setWatching] = React.useState(false)
  const loop = useLivingLoop(() => setWatching((value) => !value))

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        <IconButton label="Copy run link" icon={<Copy size={16} weight="light" />} />
        <IconButton
          label={watching ? "Stop watching run" : "Watch run"}
          variant={watching ? "secondary" : "ghost"}
          pressed={watching}
          onClick={() => setWatching((value) => !value)}
          icon={<Bell size={16} weight={watching ? "fill" : "light"} />}
        />
      </div>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {watching ? "Watching run" : "Not watching"}
      </p>
    </div>
  )
}
