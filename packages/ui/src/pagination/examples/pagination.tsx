import * as React from "react"

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@kumi/ui/pagination"

const TOTAL = 5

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

export default function PaginationDemo() {
  const [page, setPage] = React.useState(2)
  const loop = useLivingLoop(() => {
    setPage((value) => (value % TOTAL) + 1)
  })

  return (
    <div {...loop.loopProps} className="flex w-full flex-col items-center gap-3">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              disabled={page <= 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
            />
          </PaginationItem>
          {[1, 2, 3].map((entry) => (
            <PaginationItem key={entry}>
              <PaginationLink isActive={entry === page} onClick={() => setPage(entry)}>
                {entry}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink isActive={page === TOTAL} onClick={() => setPage(TOTAL)}>
              {TOTAL}
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              disabled={page >= TOTAL}
              onClick={() => setPage((value) => Math.min(TOTAL, value + 1))}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        PAGE / {String(page).padStart(2, "0")} OF {String(TOTAL).padStart(2, "0")}
      </p>
    </div>
  )
}
