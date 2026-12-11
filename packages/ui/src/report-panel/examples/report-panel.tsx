import * as React from "react"

import { ReportPanel, type ReportSection } from "@kumi/ui/report-panel"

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

const SECTIONS: ReportSection[] = [
  {
    id: "exec",
    title: "Executive summary",
    meta: "Page 1 · Finance",
    body: (
      <>
        <p>
          Revenue grew 8% quarter over quarter and churn fell to 1.9%, the
          lowest reading this year. Two enterprise deals slipped into Q4.
        </p>
        <p>
          Cash position remains healthy; the hiring freeze funds the support
          expansion without touching the runway plan.
        </p>
      </>
    ),
  },
  {
    id: "findings",
    title: "Findings",
    meta: "Pages 2–5 · Finance",
    body: (
      <>
        <p>
          Growth came from existing accounts expanding seats, not new logos.
          Activation on the new onboarding flow rose three points.
        </p>
        <p>
          The two slipped deals share one cause: procurement cycles longer
          than ninety days. Both remain weighted in the Q4 forecast.
        </p>
      </>
    ),
  },
  {
    id: "appendix",
    title: "Appendix",
    meta: "Page 6 · Finance",
    body: (
      <p>
        Reconciliation tables, billing-export extracts, and the churn cohort
        definition live here for audit traceability.
      </p>
    ),
  },
]

export default function ReportPanelExample() {
  const [activeId, setActiveId] = React.useState("exec")
  const loop = useLivingLoop(() =>
    setActiveId((current) => {
      const index = SECTIONS.findIndex((section) => section.id === current)
      return SECTIONS[(index + 1) % SECTIONS.length].id
    }),
  )
  const index = SECTIONS.findIndex((section) => section.id === activeId)

  return (
    <div {...loop.loopProps} className="flex w-full max-w-2xl flex-col gap-3">
      <ReportPanel
        title="Q3 revenue audit"
        subtitle="Finance · read in place, section by section"
        sections={SECTIONS}
        activeId={activeId}
        onSectionChange={(id) => {
          loop.handOver()
          setActiveId(id)
        }}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Section {index + 1} of {SECTIONS.length} · {SECTIONS[index]?.title}
      </p>
    </div>
  )
}
