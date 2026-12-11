import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { InspectorPanelDev } from "@kumi/ui/inspector-panel-dev"

const SECTION_IDS = ["props", "state", "perf"] as const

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

export default function InspectorPanelDevDemo() {
  const [selected, setSelected] = React.useState<string>("props")
  const [closed, setClosed] = React.useState(false)
  const selectedRef = React.useRef<string>("props")

  const loop = useLivingLoop(() => {
    const index = SECTION_IDS.indexOf(selectedRef.current as (typeof SECTION_IDS)[number])
    const next = SECTION_IDS[(index + 1) % SECTION_IDS.length] as string
    selectedRef.current = next
    setSelected(next)
  })

  if (closed) {
    return (
      <button type="button" onClick={() => setClosed(false)} className="inline-flex min-h-11 w-fit items-center rounded-lg px-2 py-1 text-sm font-normal text-brand outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none">
        Reopen inspector
      </button>
    )
  }
  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm flex-col gap-2">
      <InspectorPanelDev
        title="App Shell"
        subtitle="INSPECT / DEV"
        footerNote="UPDATED 08:42 UTC"
        selectedSectionId={selected}
        onSelectSection={(id) => {
          loop.handOver()
          selectedRef.current = id
          setSelected(id)
        }}
        onClose={() => {
          loop.handOver()
          setClosed(true)
        }}
        sections={[
          { id: "props", title: "Props", meta: "4", rows: [
            { id: "theme", label: "theme", value: '"dark"', meta: "string" },
            { id: "density", label: "density", value: '"comfortable"', meta: "string" },
          ]},
          { id: "state", title: "State", meta: "12 KEYS", content: (
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="outline">user: signed-in</Badge>
              <Badge variant="outline">cart: 3 items</Badge>
              <Badge variant="outline">route: /dev</Badge>
            </div>
          )},
          { id: "perf", title: "Performance", meta: "P95", defaultOpen: false, rows: [
            { id: "fps", label: "fps", value: "60", meta: "median" },
            { id: "long", label: "long tasks", value: "2 / 5s" },
          ]},
        ]}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">SELECTED SECTION: {selected.toUpperCase()}</p>
    </div>
  )
}
