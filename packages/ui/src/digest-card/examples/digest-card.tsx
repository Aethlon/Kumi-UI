import * as React from "react"

import { DigestCard, type DigestItem } from "@kumi/ui/digest-card"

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

function itemsWith(read: string[]): DigestItem[] {
  return [
    { id: "launch", title: "Launch checklist is ready for review", category: "Release", meta: "Product · 08:12", unread: read.includes("launch") ? false : undefined },
    { id: "metrics", title: "Weekly metrics: activation up 3 points", category: "Metrics", meta: "Data · 07:40", unread: read.includes("metrics") ? false : undefined },
    { id: "incident", title: "Incident retro published", category: "Ops", meta: "Infra · 07:05", unread: read.includes("incident") ? false : undefined },
    { id: "old", title: "Office move announcement", category: "People", meta: "Mon · 09:00", unread: false },
  ]
}

const SNAPSHOTS: DigestItem[][] = [
  itemsWith([]),
  itemsWith(["launch"]),
  itemsWith(["launch", "metrics"]),
  itemsWith(["launch", "metrics", "incident"]),
]

export default function DigestCardExample() {
  const [index, setIndex] = React.useState(0)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % SNAPSHOTS.length
    setIndex(indexRef.current)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <DigestCard
        key={index}
        title="Morning digest"
        periodLabel="Today"
        subtitle="Everything that landed since yesterday's digest."
        items={SNAPSHOTS[index]}
      />
    </div>
  )
}
