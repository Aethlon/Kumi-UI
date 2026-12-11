import * as React from "react"

import { CohortTable } from "@kumi/ui/cohort-table"
import type { CohortRow } from "@kumi/ui/cohort-table"

const ROWS: CohortRow[] = [
  { id: "jan", label: "Jan 2026", size: 1840, values: [100, 62, 48, 41, 37, 35] },
  { id: "feb", label: "Feb 2026", size: 2015, values: [100, 66, 52, 45, 40, null] },
  { id: "mar", label: "Mar 2026", size: 2230, values: [100, 70, 57, 49, null, null] },
  { id: "apr", label: "Apr 2026", size: 1980, values: [100, 74, 61, null, null, null] },
  { id: "may", label: "May 2026", size: 2410, values: [100, 78, null, null, null, null] },
  { id: "jun", label: "Jun 2026", size: 2265, values: [100, null, null, null, null, null] },
]

const PERIODS = ["Week 0", "Week 1", "Week 2", "Week 3", "Week 4", "Week 5"]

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

function CohortTableExample() {
  const [mode, setMode] = React.useState<"percent" | "users">("percent")
  const loop = useLivingLoop(() => setMode((current) => (current === "percent" ? "users" : "percent")))
  const rows =
    mode === "percent"
      ? ROWS
      : ROWS.map((row) => ({
          ...row,
          values: row.values.map((value) =>
            value === null ? null : Math.round((row.size * value) / 100),
          ),
        }))

  return (
    <div {...loop.loopProps} className="grid w-full max-w-2xl gap-4">
      <CohortTable
        label="Weekly retention by signup cohort"
        rows={rows}
        periods={PERIODS}
        formatValue={mode === "percent" ? (v) => `${v}%` : (v) => v.toLocaleString("en-US")}
      />
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "percent", label: "Percent retained" },
            { id: "users", label: "Users retained" },
          ] as const
        ).map((option) => {
          const active = mode === option.id
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                loop.handOver()
                setMode(option.id)
              }}
              className={
                active
                  ? "inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-foreground px-3 text-xs font-normal text-background transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
                  : "inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-muted/50 px-3 text-xs font-normal text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
              }
            >
              {option.label}
            </button>
          )
        })}
        <span
          key={mode}
          className="s02-pop-in ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
        >
          Newer cohorts retain better
        </span>
      </div>
    </div>
  )
}

export { CohortTableExample }
export default CohortTableExample
