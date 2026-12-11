import * as React from "react"

import { AreaChart } from "@kumi/ui/area-chart"

const MONTHS = [
  { label: "Jan", value: 12 },
  { label: "Feb", value: 19 },
  { label: "Mar", value: 15 },
  { label: "Apr", value: 26 },
  { label: "May", value: 22 },
  { label: "Jun", value: 31 },
]

const WEEKS = [
  { label: "W1", value: 44 },
  { label: "W2", value: 38 },
  { label: "W3", value: 51 },
  { label: "W4", value: 47 },
]

export default function AreaChartDemo() {
  const [view, setView] = React.useState<"months" | "weeks">("months")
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
    const id = window.setInterval(() => setView((value) => (value === "months" ? "weeks" : "months")), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  const data = view === "months" ? MONTHS : WEEKS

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
        {(["months", "weeks"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className="inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "months" ? "Monthly" : "Weekly"}
          </button>
        ))}
      </div>
      <AreaChart data={data} title="Agent runs" />
    </div>
  )
}
