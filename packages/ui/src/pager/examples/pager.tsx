import * as React from "react"

import { Pager } from "@kumi/ui/pager"

const rows = Array.from({ length: 24 }, (_, i) => "Relay " + String(i + 1).padStart(2, "0"))
const perPage = 4
const TOTAL = Math.ceil(rows.length / perPage)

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

export default function PagerExample() {
  const [page, setPage] = React.useState(1)
  const loop = useLivingLoop(() => {
    setPage((value) => (value % TOTAL) + 1)
  })
  const visible = rows.slice((page - 1) * perPage, page * perPage)

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-4">
      <ul className="flex flex-col divide-y divide-border/35 rounded-lg border border-border/35 bg-card">
        {visible.map((row) => (
          <li
            key={row}
            className="flex items-center justify-between px-3.5 py-2.5 text-sm font-normal text-foreground"
          >
            {row}
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              PAGE {String(page).padStart(2, "0")}
            </span>
          </li>
        ))}
      </ul>
      <Pager page={page} totalPages={TOTAL} onPageChange={setPage} showInfo />
    </div>
  )
}

export { PagerExample }
