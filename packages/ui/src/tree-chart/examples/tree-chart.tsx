import * as React from "react"

import { TreeChart, type TreeChartNode } from "@kumi/ui/tree-chart"

const data: TreeChartNode[] = [
  {
    id: "total",
    label: "Total traffic",
    sublabel: "last 30 days",
    value: 48210,
    children: [
      {
        id: "organic",
        label: "Organic search",
        value: 21480,
        children: [
          { id: "google", label: "Google", value: 18220 },
          { id: "bing", label: "Bing", value: 2360 },
          { id: "duck", label: "DuckDuckGo", value: 900 },
        ],
      },
      {
        id: "referral",
        label: "Referral",
        value: 9610,
        children: [
          { id: "github", label: "GitHub", value: 5210 },
          { id: "news", label: "News sites", value: 4400 },
        ],
      },
      { id: "direct", label: "Direct", value: 17120 },
    ],
  },
]

const STAGES: { expanded: string[]; selected: string }[] = [
  { expanded: ["total", "organic"], selected: "google" },
  { expanded: ["total", "organic", "referral"], selected: "github" },
  { expanded: ["total", "referral"], selected: "direct" },
  { expanded: ["total"], selected: "total" },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living preview: a calm autoplay opens and closes branches and moves the
   selection. It pauses on hover/focus, hands over permanently on the first
   toggle or selection (click or keyboard), and stays static under
   prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (paused || handedOver || prefersReducedMotion()) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, intervalMs])

  const loopProps = {
    "data-autoplay": handedOver ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
  }
  return { loopProps, handOver: () => setHandedOver(true) }
}

export default function TreeChartDemo() {
  const [index, setIndex] = React.useState(0)
  const [expanded, setExpanded] = React.useState<string[]>(STAGES[0].expanded)
  const [selected, setSelected] = React.useState(STAGES[0].selected)
  const { loopProps, handOver } = useLivingLoop(() => {
    const nextIndex = (index + 1) % STAGES.length
    setIndex(nextIndex)
    setExpanded(STAGES[nextIndex].expanded)
    setSelected(STAGES[nextIndex].selected)
  })

  return (
    <div {...loopProps} className="w-full max-w-md">
      <TreeChart
        data={data}
        expandedIds={expanded}
        selectedId={selected}
        onExpandedChange={(ids) => {
          handOver()
          setExpanded(ids)
        }}
        onSelectionChange={(id) => {
          handOver()
          setSelected(id)
        }}
      />
    </div>
  )
}
