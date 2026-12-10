import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ButtonGroup } from "@kumi/ui/button-group"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"

const PAGES = ["1", "2", "3"] as const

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

export default function ButtonGroupDemo() {
  const [page, setPage] = React.useState(0)
  const loop = useLivingLoop(() => setPage((value) => (value + 1) % PAGES.length))

  return (
    <div {...loop.loopProps} className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <ButtonGroup aria-label="Pagination">
          <Button
            variant="outline"
            onClick={() => setPage((value) => Math.max(0, value - 1))}
          >
            <ChevronLeftIcon />Prev
          </Button>
          {PAGES.map((label, index) => (
            <Button
              key={label}
              variant={index === page ? "default" : "outline"}
              aria-pressed={index === page}
              onClick={() => setPage(index)}
              className="min-w-9 tabular-nums"
            >
              {label}
            </Button>
          ))}
          <Button
            variant="outline"
            onClick={() => setPage((value) => Math.min(PAGES.length - 1, value + 1))}
          >
            Next<ChevronRightIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup orientation="vertical">
          <Button variant="secondary" size="sm">Outer</Button>
          <Button variant="secondary" size="sm">Inner</Button>
        </ButtonGroup>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Page {page + 1} / {PAGES.length}
      </p>
    </div>
  )
}
