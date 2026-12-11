import * as React from "react"

import { MatrixTable } from "@kumi/ui/matrix-table"

const ROWS = ["Search", "Exports", "Dashboards", "Alerts", "API keys"]
const COLUMNS = ["Free", "Starter", "Pro", "Enterprise"]
const VALUES: (number | null)[][] = [
  [92, 96, 99, 100],
  [18, 44, 71, 88],
  [6, 29, 63, 84],
  [2, 15, 47, 79],
  [0, 8, 31, 76],
]

/* Living preview: alternates the shading scale every 2.6s. Pauses on
   hover/focus, hands over permanently on the first cell interaction, and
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

function MatrixTableExample() {
  const [normalize, setNormalize] = React.useState<"global" | "row">("global")
  const loop = useLivingLoop(() =>
    setNormalize((current) => (current === "global" ? "row" : "global")),
  )

  return (
    <div {...loop.loopProps} className="grid w-full max-w-2xl gap-4">
      <MatrixTable
        label="Weekly active usage by feature and plan (%)"
        cornerLabel="Feature"
        rowLabels={ROWS}
        columnLabels={COLUMNS}
        values={VALUES}
        normalize={normalize}
        formatValue={(v) => `${v}%`}
        onCellSelect={() => loop.handOver()}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {normalize === "global" ? "SCALE: WHOLE GRID" : "SCALE: PER ROW"} · SELECT A CELL FOR DETAIL
      </p>
    </div>
  )
}

export { MatrixTableExample }
export default MatrixTableExample
