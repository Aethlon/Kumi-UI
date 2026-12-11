import * as React from "react"

import { ReportHeader } from "@kumi/ui/report-header"
import type { ReportHeaderStatus } from "@kumi/ui/report-header"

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

const STATUS_STAGES: ReportHeaderStatus[] = ["ready", "processing", "draft"]

export default function ReportHeaderExample() {
  const [last, setLast] = React.useState("none")
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STATUS_STAGES.length))
  const status = STATUS_STAGES[stage % STATUS_STAGES.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-2xl flex-col gap-3">
      <ReportHeader
        title="Q3 revenue audit"
        subtitle="Reconciled against billing exports and the general ledger; two deals carried into Q4 with revised probabilities."
        kind="audit"
        status={status}
        meta={["Finance — Mina Rao", "Updated Thu 17:00", "Coverage: Jul–Sep"]}
        onShare={() => setLast("Share")}
        onDownload={() => setLast("Download")}
        onPrint={() => setLast("Print")}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Last header action: {last} clicked
      </p>
    </div>
  )
}
