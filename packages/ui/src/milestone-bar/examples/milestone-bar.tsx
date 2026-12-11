import * as React from "react"

import { MilestoneBar } from "@kumi/ui/milestone-bar"
import type { MilestoneItem } from "@kumi/ui/milestone-bar"

const MILESTONES: MilestoneItem[] = [
  { id: "kickoff", label: "Kickoff", date: "02 Jan", status: "complete", position: 0 },
  { id: "prototype", label: "Prototype", date: "06 Feb", status: "complete", position: 28 },
  { id: "beta", label: "Closed beta", date: "20 Mar", status: "current", position: 55 },
  { id: "launch", label: "Public launch", date: "02 May", status: "upcoming", position: 82 },
  { id: "review", label: "Launch review", date: "30 May", status: "upcoming", position: 100 },
]

/* Living preview: walks the selected milestone every 2.6s so the detail
   panel follows. Pauses on hover/focus, hands over permanently on the first
   diamond interaction, static under prefers-reduced-motion. */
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

function MilestoneBarExample() {
  const [selectedId, setSelectedId] = React.useState<string>("beta")
  const indexRef = React.useRef(MILESTONES.findIndex((m) => m.id === "beta"))
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % MILESTONES.length
    setSelectedId(MILESTONES[indexRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-2xl gap-4">
      <MilestoneBar
        label="Product launch"
        milestones={MILESTONES}
        selectedId={selectedId}
        onSelect={(milestone) => {
          loop.handOver()
          setSelectedId(milestone.id)
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SELECT A DIAMOND FOR DETAIL
      </p>
    </div>
  )
}

export { MilestoneBarExample }
export default MilestoneBarExample
