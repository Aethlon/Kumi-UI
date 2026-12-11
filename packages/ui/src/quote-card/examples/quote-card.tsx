import * as React from "react"

import { QuoteCard } from "@kumi/ui/quote-card"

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

const QUOTES = [
  {
    quote: "Deletion worked first try in staging, which never happens. The purge job respected the legal hold flag exactly as documented.",
    attribution: { name: "Priya Nair", role: "Platform lead" },
    source: "INTERVIEW · 2026-09-11",
    context: "Priya was reviewing the retention purge on staging ahead of the Q3 audit.",
  },
  {
    quote: "Short signpost: the new schedule is finally readable by the people who have to follow it.",
    attribution: { name: "Dev Patel", role: "Support engineer" },
    source: "TICKET #4821",
    context: "",
  },
]

export function QuoteCardExample() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => setIndex((value) => (value + 1) % QUOTES.length))
  const current = QUOTES[index % QUOTES.length] ?? QUOTES[0]

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <QuoteCard
        key={current.attribution.name}
        quote={current.quote}
        attribution={current.attribution}
        source={current.source}
        context={current.context || undefined}
      />
    </div>
  )
}

export default QuoteCardExample
