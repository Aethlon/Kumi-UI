import * as React from "react"

import { EvidenceList, type EvidenceListItem } from "@kumi/ui/evidence-list"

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

const BASE: EvidenceListItem[] = [
  { id: "e1", title: "Retention schedule v9 §4.2", source: { label: "Records policy", host: "policy.example.com" }, excerpt: "Seven-year retention, then anonymisation.", confidence: 90, kind: "document" },
  { id: "e2", title: "Median consent-withdrawal latency: 41 min", source: { label: "Warehouse query", host: "metrics.internal" }, excerpt: "p50 across processors, trailing 30 days.", confidence: 62, kind: "dataset" },
  { id: "e3", title: "“Deletion worked first try in staging.”", source: { label: "Interviews", host: "research notes" }, confidence: 45, kind: "quote" },
  { id: "e4", title: "Observed: purge job skipped two partitions", source: { label: "Run log 2026-09-11" }, confidence: 74, kind: "observation" },
]

const SNAPSHOTS: EvidenceListItem[][] = [
  BASE,
  [
    ...BASE,
    { id: "e5", title: "New run-log observation", source: { label: "Run log 2026-09-14" }, confidence: 55, kind: "observation" },
  ],
  [
    ...BASE,
    { id: "e5", title: "New run-log observation", source: { label: "Run log 2026-09-14" }, confidence: 55, kind: "observation" },
    { id: "e6", title: "Vendor retention whitepaper", source: { label: "Vendor docs", host: "vendor.example.com" }, confidence: 81, kind: "web" },
  ],
]

export function EvidenceListExample() {
  const [index, setIndex] = React.useState(0)
  const indexRef = React.useRef(0)
  const [last, setLast] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % SNAPSHOTS.length
    setIndex(indexRef.current)
  })

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-lg flex-col gap-3">
      <EvidenceList
        title="Evidence for retention claim"
        description="Verify items to narrow the set a reviewer must check."
        items={SNAPSHOTS[index]}
        onVerifiedChange={(item, verified) => {
          loop.handOver()
          setLast(`${verified ? "VERIFIED" : "UNVERIFIED"} · ${item.title.toUpperCase()}`)
        }}
      />
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
        {last ?? "NO CHANGES YET"}
      </p>
    </div>
  )
}

export default EvidenceListExample
