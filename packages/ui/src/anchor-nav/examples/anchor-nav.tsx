import * as React from "react"

import { AnchorNav, type AnchorNavItem } from "@kumi/ui/anchor-nav"

const ITEMS: AnchorNavItem[] = [
  { id: "summary", label: "Summary" },
  { id: "details", label: "Details" },
  { id: "comments", label: "Comments" },
]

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

export default function AnchorNavDemo() {
  const [index, setIndex] = React.useState(0)
  const current = ITEMS[index].id
  const loop = useLivingLoop(() => setIndex((value) => (value + 1) % ITEMS.length))

  return (
    <div {...loop.loopProps} className="flex max-w-full flex-col gap-3">
      <AnchorNav
        items={ITEMS}
        variant="panel"
        activeId={current}
        onSelect={(item) => {
          loop.handOver()
          setIndex(ITEMS.findIndex((entry) => entry.id === item.id))
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ANCHOR / #{current}
      </p>
    </div>
  )
}
