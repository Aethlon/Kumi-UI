import * as React from "react"

import { SunburstDiagram, type SunburstNode } from "@kumi/ui/sunburst-diagram"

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

const root: SunburstNode = {
  id: "revenue",
  label: "Revenue",
  value: 0,
  children: [
    {
      id: "product",
      label: "Product",
      value: 0,
      tone: "sky",
      children: [
        { id: "platform", label: "Platform", value: 420, tone: "sky" },
        { id: "api", label: "API plans", value: 260, tone: "cyan" },
        { id: "marketplace", label: "Marketplace", value: 140, tone: "emerald" },
      ],
    },
    {
      id: "services",
      label: "Services",
      value: 0,
      tone: "amber",
      children: [
        { id: "support", label: "Support", value: 180, tone: "amber" },
        { id: "onboarding", label: "Onboarding", value: 90, tone: "orange" },
      ],
    },
    { id: "licensing", label: "Licensing", value: 210, tone: "violet" },
  ],
}

const STAGES = ["product", "services", "licensing"] as const

export default function SunburstDiagramDemo() {
  const [activeId, setActiveId] = React.useState<string>("product")
  const loop = useLivingLoop(() => {
    setActiveId((current) => STAGES[(STAGES.indexOf(current as (typeof STAGES)[number]) + 1) % STAGES.length])
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <SunburstDiagram
        root={root}
        activeId={activeId}
        onActiveChange={(id) => {
          loop.handOver()
          setActiveId(id)
        }}
      />
    </div>
  )
}
