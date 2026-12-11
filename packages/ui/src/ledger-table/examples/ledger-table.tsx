import * as React from "react"

import { LedgerTable, type LedgerEntry } from "@kumi/ui/ledger-table"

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

const ALL_ENTRIES: LedgerEntry[] = [
  { id: "e1", date: "2026-12-01", description: "Opening transfer", account: "Cash", credit: 1000 },
  { id: "e2", date: "2026-12-02", description: "Service fee \u00b7 batch 118", account: "Fees", credit: 120 },
  { id: "e3", date: "2026-12-03", description: "Payout to supplier", account: "Payables", debit: 45.5 },
  { id: "e4", date: "2026-12-04", description: "Refund \u00b7 order 8841", account: "Revenue", debit: 19.99 },
]

export function LedgerTableExample() {
  const [count, setCount] = React.useState(1)
  const loop = useLivingLoop(() => {
    setCount((current) => (current >= ALL_ENTRIES.length ? 1 : current + 1))
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-full flex-col gap-3">
      <LedgerTable
        entries={ALL_ENTRIES.slice(0, count)}
        openingBalance={250}
        caption={"Operating account \u00b7 December"}
      />
    </div>
  )
}

export default LedgerTableExample
