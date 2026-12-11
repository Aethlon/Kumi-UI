import * as React from "react"

import { DateDivider } from "@kumi/ui/date-divider"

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
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const LABELS = ["Today", "Yesterday", "Tue, Jun 9"] as const

export function DateDividerExample() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() =>
    setIndex((value) => (value + 1) % LABELS.length),
  )

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <p className="text-sm font-normal text-muted-foreground">
        Priya: Draft is in the shared folder, comments welcome.
      </p>
      <DateDivider date="Yesterday" />
      <p className="text-sm font-normal text-foreground">Marcus: Left two comments on section three.</p>
      <DateDivider key={LABELS[index]} date={LABELS[index]} />
      <p className="text-sm font-normal text-muted-foreground">You: Resolved both — thank you.</p>
    </div>
  )
}

export default DateDividerExample
