import * as React from "react"

import { ReportCard } from "@kumi/ui/report-card"
import type { ReportStatus } from "@kumi/ui/report-card"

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

const STATUS_STAGES: ReportStatus[] = ["ready", "processing", "draft"]

export default function ReportCardExample() {
  const [opened, setOpened] = React.useState(0)
  const [downloaded, setDownloaded] = React.useState(0)
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STATUS_STAGES.length))
  const status = STATUS_STAGES[stage % STATUS_STAGES.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <ReportCard
        title="Q3 revenue audit"
        description="Reconciled against billing exports and the general ledger."
        kind="audit"
        status={status}
        meta={["Finance", "Updated Thu 17:00", "12 pages"]}
        onOpen={() => setOpened((value) => value + 1)}
        onDownload={() => setDownloaded((value) => value + 1)}
      />
      <ReportCard
        title="Weekly rollup"
        description="Automated rollup of the last seven days."
        kind="report"
        status="processing"
        meta={["Data platform", "Started 08:31"]}
        onOpen={() => setOpened((value) => value + 1)}
        onDownload={() => setDownloaded((value) => value + 1)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Opened: {opened} · Downloaded: {downloaded}
      </p>
    </div>
  )
}
