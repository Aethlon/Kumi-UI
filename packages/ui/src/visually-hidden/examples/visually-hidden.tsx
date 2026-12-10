import * as React from "react"

import { VisuallyHidden } from "@kumi/ui/visually-hidden"
import { Button } from "@kumi/ui/button"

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

export default function VisuallyHiddenExample() {
  const [count, setCount] = React.useState(0)
  const loop = useLivingLoop(() => setCount((value) => value + 1))

  return (
    <div {...loop} className="grid w-full max-w-xl gap-4 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          className="max-sm:min-h-11"
          onClick={() => setCount((value) => value + 1)}
        >
          Refresh data
        </Button>
      </div>
      <p className="text-sm font-normal text-foreground">
        Dataset refreshed <VisuallyHidden>, attempt number {count},</VisuallyHidden> just now.
      </p>
      <div className="rounded-lg border border-border/35 bg-muted/50 p-3">
        <p className="text-sm font-normal text-muted-foreground">
          Tab to the hidden link below - its label becomes a visible pill on focus.
        </p>
        <a
          href="#visually-hidden-demo"
          className="text-sm font-normal text-brand underline-offset-4 hover:underline"
        >
          <VisuallyHidden variant="focusable" tabIndex={0}>
            Reveal previous dashboard section
          </VisuallyHidden>
          Visible link text
        </a>
      </div>
      <p
        id="visually-hidden-demo"
        aria-live="polite"
        className="font-dotmatrix text-xs text-muted-foreground"
      >
        SCREEN-READER TEXT UPDATES WITH REFRESH COUNT: {count}
      </p>
    </div>
  )
}
