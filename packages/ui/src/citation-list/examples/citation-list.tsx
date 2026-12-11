import * as React from "react"

import { CitationList } from "@kumi/ui/citation-list"

/* Living preview: steps real keyboard focus through each citation's toggle
   on a 2.6s loop, so the claim marker and dimming follow the same path a
   keyboard user takes. Pauses on hover/focus, hands over permanently on the
   first interaction, and stays static under prefers-reduced-motion. */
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

const CITATIONS = [
  { id: "c1", title: "Relay telemetry handbook", source: "Handbook", excerpt: "Heartbeats arrive every 30 seconds; two consecutive misses mark a relay offline.", locator: "§2", url: "https://example.com/telemetry" },
  { id: "c2", title: "Vector search: scoring", source: "Handbook · Engineering", excerpt: "Relevance is cosine similarity with a recency decay of 0.02 per hour.", locator: "§4.1", year: 2026 },
  { id: "c3", title: "Incident 0420 postmortem", source: "Ops archive", excerpt: "Archive mirroring lagged for 40 minutes behind the console during the outage.", year: 2025 },
]

export function CitationListExample() {
  const [focused, setFocused] = React.useState<string | null>(null)
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() =>
    setStage((value) => (value + 1) % (CITATIONS.length + 1)),
  )
  const stageRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const root = stageRef.current
    if (!root) return
    if (stage === 0) {
      const active = document.activeElement
      if (active instanceof HTMLElement && root.contains(active)) active.blur()
      return
    }
    const toggles = root.querySelectorAll('[data-slot="citation-list-item"] button')
    const target = toggles[stage - 1]
    if (target instanceof HTMLElement) target.focus()
  }, [stage])

  return (
    <div
      {...loop.loopProps}
      ref={stageRef}
      className="flex w-full min-w-0 max-w-lg flex-col gap-3"
    >
      <CitationList
        claim="Heartbeats run every 30 seconds, and relevance decays hourly — hover, tap, or tab to a source to focus the claim it supports."
        citations={CITATIONS}
        onCitationFocus={(citation) => setFocused(citation.title)}
      />
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
        {focused ? `FOCUSED · ${focused.toUpperCase()}` : "HOVER, TAP, OR TAB TO A CITATION TO FOCUS IT"}
      </p>
    </div>
  )
}

export default CitationListExample
