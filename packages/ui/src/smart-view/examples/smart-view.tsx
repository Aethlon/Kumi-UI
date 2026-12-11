import * as React from "react"

import { SmartView } from "@kumi/ui/smart-view"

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

const HIGHLIGHTS = [
  {
    id: "traffic",
    title: "Traffic recovered",
    tone: "emerald" as const,
    detail: "Visits returned to baseline within six hours of the retry patch landing.",
  },
  {
    id: "billing",
    title: "Billing exports clean",
    tone: "sky" as const,
    detail: "All 40 export jobs finished inside their windows; two ran late but delivered.",
  },
  {
    id: "search",
    title: "Search shard lagging",
    tone: "amber" as const,
    detail: "Shard 7 is 14 minutes behind on merges. No user-visible errors yet.",
  },
  {
    id: "errors",
    title: "Error rate flat",
    tone: "violet" as const,
    detail: "The 5xx rate held at 0.2% all week, inside the usual band.",
  },
]

export default function SmartViewDemo() {
  const [stage, setStage] = React.useState(0)
  const [selectedId, setSelectedId] = React.useState<string | undefined>(undefined)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % HIGHLIGHTS.length))

  return (
    <div {...loop.loopProps} className="w-full max-w-lg">
      <SmartView
        title="Weekly workspace digest"
        meta="12 sources"
        confidence={0.84}
        summary="Traffic recovered after Tuesday, billing exports finished cleanly, and one search shard is still catching up. Select a highlight to read the detail."
        highlights={HIGHLIGHTS}
        selectedId={selectedId ?? HIGHLIGHTS[stage].id}
        onHighlightSelect={(highlight) => {
          loop.handOver()
          setSelectedId(highlight.id)
        }}
      />
    </div>
  )
}
