import * as React from "react"

import { SummaryCard } from "@kumi/ui/summary-card"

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

export default function SummaryCardExample() {
  const [autoExpanded, setAutoExpanded] = React.useState(false)
  const [userExpanded, setUserExpanded] = React.useState<boolean | undefined>(undefined)
  const loop = useLivingLoop(() => setAutoExpanded((value) => !value))
  const expanded = userExpanded ?? autoExpanded

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <SummaryCard
        key={userExpanded !== undefined ? "user" : autoExpanded ? "open" : "closed"}
        title="Q3 in brief"
        summary="A steadier quarter: core revenue grew, churn eased, and two enterprise closes slipped into Q4."
        bullets={[
          "Revenue grew 8% quarter over quarter.",
          "Churn fell to 1.9%, the lowest this year.",
          "Two enterprise deals slipped into Q4.",
          "Support backlog cleared ahead of the pricing change.",
          "Hiring freezes until March.",
        ]}
        defaultExpanded={expanded}
        meta="Finance · 08:42"
        onExpandedChange={setUserExpanded}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {expanded ? "Expanded — all points visible" : "Collapsed — lead points only"}
      </p>
    </div>
  )
}
