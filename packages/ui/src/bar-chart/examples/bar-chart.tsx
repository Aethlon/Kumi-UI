import * as React from "react"

import { BarChart } from "@kumi/ui/bar-chart"

const WEEK = [
  { label: "Mon", value: 42 },
  { label: "Tue", value: 68 },
  { label: "Wed", value: 31 },
  { label: "Thu", value: 84 },
  { label: "Fri", value: 57 },
]

const MONTH = [
  { label: "Week 1", value: 210 },
  { label: "Week 2", value: 186 },
  { label: "Week 3", value: 264 },
  { label: "Week 4", value: 229 },
]

export default function BarChartDemo() {
  const [range, setRange] = React.useState<"week" | "month">("week")
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => setRange((value) => (value === "week" ? "month" : "week")), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  const data = range === "week" ? WEEK : MONTH

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Dataset">
        {(["week", "month"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={range === key}
            onClick={() => setRange(key)}
            className="inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "week" ? "This week" : "This month"}
          </button>
        ))}
      </div>
      <BarChart data={data} title="Agent runs" />
    </div>
  )
}
