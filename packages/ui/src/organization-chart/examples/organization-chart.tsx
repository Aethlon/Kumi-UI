import * as React from "react"

import { OrganizationChart, type OrgChartNode } from "@kumi/ui/organization-chart"

const productOrg: OrgChartNode = {
  id: "head-product",
  name: "Maya Chen",
  role: "Head of Product",
  tone: "brand",
  children: [
    {
      id: "design",
      name: "Jonas Berg",
      role: "Design Lead",
      meta: "4 designers",
      tone: "violet",
      children: [
        { id: "illustration", name: "Priya Nair", role: "Illustrator", tone: "rose" },
        { id: "motion", name: "Tom Alvarez", role: "Motion Designer", tone: "cyan" },
      ],
    },
    {
      id: "research",
      name: "Elena Ruiz",
      role: "Research Lead",
      meta: "2 researchers",
      tone: "sky",
    },
    {
      id: "pm",
      name: "David Kim",
      role: "Product Manager",
      meta: "3 squads",
      tone: "emerald",
    },
  ],
}

/* Depth-first node order the living loop visits. */
const NODE_IDS = [
  "head-product",
  "design",
  "illustration",
  "motion",
  "research",
  "pm",
] as const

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

export default function OrganizationChartDemo() {
  const [selectedId, setSelectedId] = React.useState<string>(NODE_IDS[0])
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % NODE_IDS.length
    setSelectedId(NODE_IDS[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-2xl flex-col gap-3">
      <OrganizationChart
        root={productOrg}
        selectedId={selectedId}
        onSelectionChange={(id) => {
          loop.handOver()
          setSelectedId(id)
        }}
      />
    </div>
  )
}
