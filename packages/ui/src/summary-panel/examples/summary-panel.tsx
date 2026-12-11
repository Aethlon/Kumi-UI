import * as React from "react"

import { SummaryPanel, type SummarySection } from "@kumi/ui/summary-panel"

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

const SECTIONS: SummarySection[] = [
  {
    id: "highlights",
    title: "Highlights",
    body: "Revenue grew 8% quarter over quarter while churn fell to its lowest level this year.",
    bullets: ["Revenue +8% QoQ.", "Churn at 1.9%.", "Support backlog cleared."],
  },
  {
    id: "risks",
    title: "Risks",
    body: "Two enterprise deals slipped into Q4, leaving the annual target dependent on a strong close.",
    bullets: ["Two enterprise deals slipped.", "Pricing change lands next week."],
  },
  {
    id: "decisions",
    title: "Decisions",
    body: "Frozen hiring until March; the saved budget funds the support expansion.",
    bullets: ["Frozen hiring until March.", "Support expansion funded from savings."],
  },
]

export default function SummaryPanelExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % SECTIONS.length))
  const active = SECTIONS[stage] ?? SECTIONS[0]

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <SummaryPanel
        title="Quarter summary"
        subtitle="Finance review · Q3 · updated 08:42"
        sections={SECTIONS}
        activeId={active?.id}
        onSectionChange={(id) => {
          const index = SECTIONS.findIndex((section) => section.id === id)
          if (index >= 0) setStage(index)
        }}
      />
    </div>
  )
}
