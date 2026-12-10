import * as React from "react"

import { PageFooter } from "@kumi/ui/page-footer"
import { Button } from "@kumi/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"

const TOTAL = 4

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function PageFooterExample() {
  const [page, setPage] = React.useState(1)
  const [surface, setSurface] = React.useState<"default" | "muted">("default")
  const loop = useLivingLoop(() => setPage((value) => (value >= TOTAL ? 1 : value + 1)))

  return (
    <div {...loop} className="grid w-full gap-3">
      <div className="flex flex-wrap items-center gap-2 px-1">
        <Button
          size="sm"
          variant={surface === "default" ? "default" : "outline"}
          aria-pressed={surface === "default"}
          onClick={() => setSurface("default")}
          className="min-h-11 sm:min-h-7"
        >
          Default
        </Button>
        <Button
          size="sm"
          variant={surface === "muted" ? "default" : "outline"}
          aria-pressed={surface === "muted"}
          onClick={() => setSurface("muted")}
          className="min-h-11 sm:min-h-7"
        >
          Muted
        </Button>
      </div>
      <PageFooter
        surface={surface}
        summary={
          <span key={page} className="s02-pop-in inline-block">
            {(page - 1) * 12 + 1}-{Math.min(page * 12, 48)} of 48 runs
          </span>
        }
        meta={`PAGE ${page} / ${TOTAL} - UPDATED 08:42`}
        actions={
          <>
            <Button variant="outline" size="sm" className="min-h-11 sm:min-h-7">
              Export page
            </Button>
            <Button size="sm" className="min-h-11 sm:min-h-7">
              Save view
            </Button>
          </>
        }
      >
        <span className="text-sm font-normal text-muted-foreground">
          Sorted by started, newest first
        </span>
        <nav aria-label="Pagination" className="flex items-center gap-1">
          <Button
            size="icon-sm"
            variant="outline"
            aria-label="Previous page"
            disabled={page === 1}
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            className="size-11 sm:size-7"
          >
            <ChevronLeftIcon aria-hidden />
          </Button>
          {Array.from({ length: TOTAL }, (_, index) => index + 1).map((value) => (
            <Button
              key={value}
              size="icon-sm"
              variant={value === page ? "default" : "ghost"}
              aria-current={value === page ? "page" : undefined}
              onClick={() => setPage(value)}
              className="size-11 sm:size-7"
            >
              {value}
            </Button>
          ))}
          <Button
            size="icon-sm"
            variant="outline"
            aria-label="Next page"
            disabled={page === TOTAL}
            onClick={() => setPage((value) => Math.min(TOTAL, value + 1))}
            className="size-11 sm:size-7"
          >
            <ChevronRightIcon aria-hidden />
          </Button>
        </nav>
      </PageFooter>
    </div>
  )
}
