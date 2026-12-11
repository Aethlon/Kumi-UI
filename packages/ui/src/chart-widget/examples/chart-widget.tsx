import * as React from "react"

import { ChartWidget } from "@kumi/ui/chart-widget"

/* Living preview: the widget itself ticks on its own interval; this wrapper
   pauses those ticks on hover/focus and hands over permanently on the first
   interaction (the widget's pause button then owns the stream). The tick is
   deterministic and stops entirely under prefers-reduced-motion. */
export default function ChartWidgetDemo() {
  const [hoverPaused, setHoverPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  const pausedForHover = hoverPaused && !engaged
  const autoplay = engaged ? "handed-over" : reduced ? "static" : pausedForHover ? "paused" : "on"

  return (
    <div
      data-autoplay={autoplay}
      onPointerEnter={() => setHoverPaused(true)}
      onPointerLeave={() => setHoverPaused(false)}
      onFocusCapture={() => setHoverPaused(true)}
      onBlurCapture={() => setHoverPaused(false)}
      onPointerDown={() => setEngaged(true)}
      onKeyDown={(event) => {
        if (event.key !== "Tab") setEngaged(true)
      }}
      className="w-full min-w-0"
    >
      <ChartWidget
        title="Runs per minute"
        data={[42, 45, 43, 48, 52, 50, 55, 58, 56, 61]}
        intervalMs={pausedForHover ? 0 : 2600}
        maxPoints={24}
      />
    </div>
  )
}
