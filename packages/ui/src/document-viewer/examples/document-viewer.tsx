import * as React from "react"

import { DocumentViewer } from "@kumi/ui/document-viewer"

const PAGES = [
  "Section 1 · Heartbeats arrive every 30 seconds from each relay channel. Two consecutive misses mark the relay offline and page the operator on call.",
  "Section 2 · Throttle is reported as a percentage of the link budget. Values above 90% for five minutes trigger an automatic mirror failover.",
  "Section 3 · Frames are checksummed before storage. Corrupt frames are quarantined and counted in the nightly integrity report.",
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

export default function DocumentViewerDemo() {
  const [page, setPage] = React.useState(0)
  const loop = useLivingLoop(() =>
    setPage((current) => (current + 1) % PAGES.length),
  )

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <DocumentViewer
        title="Relay telemetry handbook"
        pages={PAGES}
        defaultPage={page}
      />
    </div>
  )
}
