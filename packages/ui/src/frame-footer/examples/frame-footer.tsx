import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FrameFooter } from "@kumi/ui/frame-footer"
import { Plus } from "@phosphor-icons/react"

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
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function FrameFooterExample() {
  const [count, setCount] = React.useState(2)
  const loop = useLivingLoop(() => setCount((value) => (value >= 4 ? 2 : value + 1)))

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)]">
        <p className="px-4 py-3 text-sm font-normal text-muted-foreground">
          Panel body above the strip. The footer action updates the meta count.
        </p>
        <FrameFooter
          meta={`${count} items · saved`}
          actions={
            <Button
              type="button"
              size="sm"
              aria-label="Add item"
              onClick={() => setCount((value) => value + 1)}
              className="min-h-11 sm:min-h-7"
            >
              <Plus data-icon="inline-start" weight="light" />
              Add
            </Button>
          }
        >
          <span className="text-sm font-normal">3 runs queued</span>
        </FrameFooter>
      </div>
      <div className="overflow-hidden rounded-lg border border-border/35 bg-background">
        <FrameFooter variant="quiet" size="sm" meta="quiet strip">
          <span className="text-xs font-normal text-muted-foreground">No rule · no fill</span>
        </FrameFooter>
      </div>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Count {count}
      </p>
    </div>
  )
}
