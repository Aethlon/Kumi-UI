import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ResearcherPanel, type ResearcherSource } from "@kumi/ui/researcher-panel"

const INITIAL: ResearcherSource[] = [
  {
    id: "src1",
    title: "Pricing engine specification",
    source: "Internal handbook",
    domain: "handbook.internal",
    excerpt: "Rounding is half-up at the line-total step, before tax is applied.",
    status: "done",
    confidence: "high",
  },
  {
    id: "src2",
    title: "Currency rounding announcement",
    source: "Finance bulletin",
    domain: "finance.example.com",
    excerpt: "Totals may shift by a cent on multi-line orders after the patch.",
    status: "running",
    confidence: "medium",
  },
  {
    id: "src3",
    title: "Legacy invoice archive sample",
    source: "Archive export",
    domain: "archive.internal",
    excerpt: "Invoices pre-dating the migration use banker's rounding instead.",
    status: "pending",
    confidence: "low",
  },
]

const SEQUENCE: ResearcherSource["status"][] = ["pending", "running", "failed", "done"]

function nextStatus(status: ResearcherSource["status"]): ResearcherSource["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "pending"
}

/* Living example: a calm deterministic loop of the primary state change.
   Pauses on hover/focus, hands over permanently on interaction, and never
   runs under prefers-reduced-motion (the static phase renders instead). */
function useLivingLoop(tick: (() => void) | null, intervalMs = 2600) {
  const [held, setHeld] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  React.useEffect(() => {
    if (!tick || held || handedOver || reducedMotion) return
    const id = window.setInterval(tick, intervalMs)
    return () => window.clearInterval(id)
  }, [tick, held, handedOver, reducedMotion, intervalMs])

  return {
    loopProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocusCapture: () => setHeld(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false)
      },
      onPointerDown: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export function ResearcherPanelExample() {
  const [sources, setSources] = React.useState(INITIAL)

  const advance = (id: string) =>
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: nextStatus(s.status) } : s)),
    )

  const tick = React.useCallback(() => {
    setSources((prev) => {
      const target = prev.find((s) => s.status !== "done") ?? prev[0]
      return target
        ? prev.map((s) => (s.id === target.id ? { ...s, status: nextStatus(s.status) } : s))
        : prev
    })
  }, [])
  const { loopProps } = useLivingLoop(tick)

  return (
    <div className="flex w-full max-w-xl flex-col gap-2" {...loopProps}>
      <ResearcherPanel
        title="Rounding research"
        subtitle="Advance a source to cycle unread, reading, failed, read"
        sources={sources}
        onAdvanceSource={advance}
      />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setSources(INITIAL)}>
          Reset sources
        </Button>
      </div>
    </div>
  )
}

export default ResearcherPanelExample
