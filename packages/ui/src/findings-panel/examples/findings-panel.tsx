import * as React from "react"

import {
  FindingsPanel,
  type FindingsPanelFilter,
  type FindingsPanelItem,
} from "@kumi/ui/findings-panel"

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

const FINDINGS: FindingsPanelItem[] = [
  {
    id: "f1",
    title: "Payment webhook deliveries failing",
    description: "Three consecutive deliveries returned 5xx.",
    severity: "critical",
    time: "08:12",
    source: "RUN #A013F",
    evidenceHref: "#evidence",
  },
  {
    id: "f2",
    title: "Checkout retries rose after deploy",
    description: "Retry volume climbed 18% in one gateway region.",
    severity: "warning",
    time: "08:42",
    source: "RUN #A013F",
    evidenceHref: "#evidence",
  },
  {
    id: "f3",
    title: "Stale feature flags detected",
    description: "Four flags untouched for 30 days.",
    severity: "warning",
    time: "09:05",
    source: "RUN #A0142",
  },
  {
    id: "f4",
    title: "Cache hit rate dipped slightly",
    description: "91% during the morning peak; within tolerance.",
    severity: "info",
    time: "09:30",
    source: "RUN #A0144",
  },
  {
    id: "f5",
    title: "Nightly report completed 4m early",
    severity: "info",
    time: "06:00",
    source: "RUN #A0120",
  },
]

const FILTERS: FindingsPanelFilter[] = ["all", "critical", "warning", "info"]

export default function FindingsPanelDemo() {
  const [filter, setFilter] = React.useState<FindingsPanelFilter>("all")
  const [lastAck, setLastAck] = React.useState("none")
  const loop = useLivingLoop(() =>
    setFilter((value) => FILTERS[(FILTERS.indexOf(value) + 1) % FILTERS.length] ?? "all"),
  )

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <FindingsPanel
        title="Findings"
        subtitle="Grouped by severity, latest run"
        findings={FINDINGS}
        filter={filter}
        onFilterChange={setFilter}
        onAcknowledge={(id, ack) => setLastAck(`${id} ${ack ? "acknowledged" : "reopened"}`)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase"
      >
        Last action: {lastAck}
      </p>
    </div>
  )
}
