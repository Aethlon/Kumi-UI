import * as React from "react"

import { TreeInspector } from "@kumi/ui/tree-inspector"

const NODES = [
  {
    id: "root",
    label: "RootLayout",
    kind: "server",
    children: [
      {
        id: "providers",
        label: "Providers",
        kind: "provider",
        children: [
          { id: "theme", label: "ThemeProvider", kind: "client" },
          { id: "query", label: "QueryClient", kind: "client" },
        ],
      },
      {
        id: "page",
        label: "DashboardPage",
        kind: "server",
        meta: "3.2ms",
        children: [{ id: "chart", label: "RevenueChart", kind: "client", meta: "12 renders" }],
      },
    ],
  },
]

/* Expansion stages, widest first so the initial paint matches the static demo;
   the loop then collapses and re-expands the tree one level at a time. */
const STAGES: string[][] = [
  ["root", "providers", "page"],
  [],
  ["root"],
  ["root", "providers"],
  ["root", "providers", "page"],
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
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
    if (paused || handedOver || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduced, intervalMs])

  const handOver = () => setHandedOver(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": handedOver ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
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

export default function TreeInspectorDemo() {
  const [stage, setStage] = React.useState(0)
  const [last, setLast] = React.useState("—")
  const loop = useLivingLoop(() => setStage((current) => (current + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-2">
      <TreeInspector
        key={stage}
        title="Render Tree"
        defaultExpandedIds={STAGES[stage]}
        onSelectNode={(node) => {
          loop.handOver()
          setLast(`${node.label}${node.meta ? ` (${node.meta})` : ""}`)
        }}
        nodes={NODES}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
